import { prisma } from '@/lib/kids/db'
import { INACTIVE_KID_MONTHS } from './notice'

/**
 * The kids' data retention policy (docs/kids-safety-program.md), run by the daily purge cron:
 * - consent requests nobody confirmed in time
 * - one-time sign-in links that ran out
 * - kid profiles with no sign-in for INACTIVE_KID_MONTHS (their progress goes with them)
 */
export async function purgeKidsData() {
  const now = new Date()
  const inactiveBefore = new Date(now)
  inactiveBefore.setMonth(inactiveBefore.getMonth() - INACTIVE_KID_MONTHS)
  const [pending, links, kids] = await prisma.$transaction([
    prisma.kidsFamily.deleteMany({ where: { status: 'PENDING_CONSENT', consentExpiresAt: { lt: now } } }),
    prisma.kidSignInToken.deleteMany({ where: { expiresAt: { lt: now } } }),
    prisma.kidAccount.deleteMany({
      where: { OR: [{ lastActiveAt: { lt: inactiveBefore } }, { lastActiveAt: null, createdAt: { lt: inactiveBefore } }] },
    }),
  ])
  return { pendingFamilies: pending.count, expiredLinks: links.count, inactiveKids: kids.count }
}
