import { NextResponse } from 'next/server'
import { prisma } from '@/lib/kids/db'
import { KID_COOKIE, kidCookieOptions, signKidSession } from './session'

/** After a good PIN or a one-time link: reset the wrong-PIN count and hand out the cookie. */
export async function startKidSession(kidId: string) {
  const kid = await prisma.kidAccount.update({
    where: { id: kidId },
    data: { failedPinCount: 0, lockedUntil: null, lastActiveAt: new Date() },
    select: { id: true, familyId: true, sessionVersion: true, nickname: true, avatar: true, gradeBand: true },
  })
  const token = await signKidSession({
    kid: kid.id, fam: kid.familyId, v: kid.sessionVersion, nick: kid.nickname, av: kid.avatar, lvl: kid.gradeBand,
  })
  const res = NextResponse.json(
    { success: true, kid: { nickname: kid.nickname, avatar: kid.avatar, level: kid.gradeBand } },
    { headers: { 'Cache-Control': 'no-store' } },
  )
  res.cookies.set(KID_COOKIE, token, kidCookieOptions())
  return res
}

export function clearKidCookie(res: NextResponse) {
  res.cookies.set(KID_COOKIE, '', kidCookieOptions(0))
  return res
}

// Wrong PINs: 5 in a row lock the profile for 15 minutes; 10 since the last good sign-in lock it
// until the grown-up unlocks it on their Kids page. With 10,000 PINs, a guesser gets 10 tries.
export const SOFT_LOCK_AFTER = 5
export const SOFT_LOCK_MINUTES = 15
export const HARD_LOCK_AFTER = 10
