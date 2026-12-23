import { NextRequest, NextResponse } from 'next/server'
import { purgeScheduledDeletions } from '@/lib/privacy/purge'
import { isCronAuthorized } from '@/lib/http/cron-auth'

export async function POST(request: NextRequest) {
  try {
    const secret = process.env.CRON_SECRET
    if (!secret) {
      return NextResponse.json(
        { success: false, error: 'CRON secret not configured' },
        { status: 500 }
      )
    }

    // Authorization: Bearer <CRON_SECRET> only (never ?token=, which ends up in logs), compared in constant time
    if (!isCronAuthorized(request.headers.get('authorization'), secret)) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const result = await purgeScheduledDeletions()

    return NextResponse.json({
      success: true,
      deleted: result.deleted,
    })
  } catch (error) {
    console.error('Purge deletions error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to purge deletions' },
      { status: 500 }
    )
  }
}
