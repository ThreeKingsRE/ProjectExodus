import { NextRequest } from 'next/server'
import { prisma } from '@/lib/kids/db'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { deny, sameOrigin } from '@/lib/kids/http'
import { hashToken } from '@/lib/kids/session'
import { startKidSession } from '@/lib/kids/signin'

// A one-time link a grown-up made on their Kids page. The token rides in the link's #fragment,
// so it never reaches server logs or other sites; this page posts it here once.
export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  const rl = await rateLimit(request, { id: 'kids-link', limit: 20, windowSeconds: 600 })
  if (!rl.success) return rateLimitResponse(rl.reset)
  const body = await request.json().catch(() => null)
  const token = typeof body?.token === 'string' && body.token.length <= 100 ? body.token : ''
  if (!token) return deny('That link is missing a piece.')
  const hash = hashToken(token)
  // Single use: delete it as we read it. Expired links are deleted too.
  const row = await prisma.kidSignInToken.findUnique({ where: { tokenHash: hash }, select: { id: true, kidId: true, expiresAt: true, kid: { select: { needsGrownUp: true, family: { select: { status: true } } } } } })
  if (!row) return deny('That link was already used or has run out. Ask your grown-up for a new one!', 410)
  await prisma.kidSignInToken.deleteMany({ where: { id: row.id } })
  if (row.expiresAt < new Date() || row.kid.family.status !== 'ACTIVE') return deny('That link has run out. Ask your grown-up for a new one!', 410)
  if (row.kid.needsGrownUp) {
    // The grown-up made this link, so it also wakes a napping sign-in.
    await prisma.kidAccount.update({ where: { id: row.kidId }, data: { needsGrownUp: false } })
  }
  return startKidSession(row.kidId)
}
