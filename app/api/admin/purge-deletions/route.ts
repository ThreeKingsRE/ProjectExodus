import { NextRequest, NextResponse } from 'next/server'
import { createHash, timingSafeEqual } from 'crypto'
import { purgeScheduledDeletions } from '@/lib/privacy/purge'
import { purgeKidsData } from '@/lib/kids/retention'

export const maxDuration = 60

// Compare the bearer token with CRON_SECRET in constant time. Hashing both sides first
// gives equal-length buffers, so the length of the secret doesn't leak either.
function isCronRequest(request: NextRequest): boolean {
  const secret = process.env.CRON_SECRET
  if (!secret) return false
  const header = request.headers.get('authorization') || ''
  if (!header.startsWith('Bearer ')) return false
  const given = createHash('sha256').update(header.slice(7)).digest()
  const expected = createHash('sha256').update(secret).digest()
  return timingSafeEqual(given, expected)
}

// Daily Vercel cron (vercel.json): deletes the accounts whose deletion grace period has ended,
// and applies the Projxodus Kids retention policy.
// Vercel crons send GET with "Authorization: Bearer <CRON_SECRET>". There is no query-string
// secret any more, because query strings end up in logs.
export async function GET(request: NextRequest) {
  if (!isCronRequest(request)) {
    return NextResponse.json({ success: false, error: 'Not allowed.' }, { status: 401 })
  }
  try {
    const result = await purgeScheduledDeletions()
    // Projxodus Kids retention policy (lib/kids/retention.ts); a failure here doesn't undo the above
    const kids = await purgeKidsData().catch(error => {
      console.error('Kids retention purge error:', error)
      return null
    })
    return NextResponse.json({ success: true, deleted: result.deleted, failed: result.failed, kids })
  } catch (error) {
    console.error('Purge deletions error:', error)
    return NextResponse.json({ success: false, error: 'Failed to purge deletions' }, { status: 500 })
  }
}
