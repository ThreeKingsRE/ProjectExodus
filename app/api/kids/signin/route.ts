import { NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/kids/db'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { deny, sameOrigin } from '@/lib/kids/http'
import { normalizeFamilyCode } from '@/lib/kids/session'
import { HARD_LOCK_AFTER, SOFT_LOCK_AFTER, SOFT_LOCK_MINUTES, startKidSession } from '@/lib/kids/signin'

// Step 2: the kid taps their picture and types their PIN.
export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  const rl = await rateLimit(request, { id: 'kids-pin', limit: 20, windowSeconds: 600 })
  if (!rl.success) return rateLimitResponse(rl.reset)
  const body = await request.json().catch(() => null)
  const code = normalizeFamilyCode(body?.familyCode)
  const kidId = typeof body?.kidId === 'string' ? body.kidId.slice(0, 40) : ''
  const pin = typeof body?.pin === 'string' ? body.pin : ''
  if (!code || !kidId || !/^\d{4}$/.test(pin)) return deny('Type your 4 numbers.')

  const kid = await prisma.kidAccount.findUnique({
    where: { id: kidId },
    select: { id: true, pinHash: true, failedPinCount: true, lockedUntil: true, needsGrownUp: true, family: { select: { familyCode: true, status: true } } },
  })
  if (!kid || kid.family.familyCode !== code || kid.family.status !== 'ACTIVE') return deny('Let\u2019s try that again from the start.', 404)
  if (kid.needsGrownUp) return deny('Your sign-in is taking a nap. Ask your grown-up to wake it up on their Kids page.', 423)
  if (kid.lockedUntil && kid.lockedUntil > new Date()) {
    return deny('Too many tries! Take a little break and try again soon.', 423)
  }

  const ok = await bcrypt.compare(pin, kid.pinHash)
  if (!ok) {
    const failed = kid.failedPinCount + 1
    await prisma.kidAccount.update({
      where: { id: kid.id },
      data: {
        failedPinCount: failed,
        needsGrownUp: failed >= HARD_LOCK_AFTER,
        lockedUntil: failed % SOFT_LOCK_AFTER === 0 ? new Date(Date.now() + SOFT_LOCK_MINUTES * 60_000) : kid.lockedUntil,
      },
    })
    return deny(failed >= HARD_LOCK_AFTER ? 'Your sign-in is taking a nap. Ask your grown-up to wake it up.' : 'Oops, those numbers don\u2019t match. Try again!', 401)
  }
  return startKidSession(kid.id)
}
