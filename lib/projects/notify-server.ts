import { createHmac, timingSafeEqual } from 'crypto'
import { after } from 'next/server'
import { prisma } from '@/lib/db'
import { sendEmail, siteUrl } from '@/lib/email/send'
import { buildNotifyEmail, cleanLine, inAudience, type Audience, type NotifyKind } from './notify-email'
import { wantsEmail } from './email-prefs'

const MAX_RECIPIENTS = 200
/** In-app notes start with this, so frequent kinds can be told apart (and the email limited to one a day). */
const KIND_PREFIX: Partial<Record<NotifyKind, string>> = { CHANGE: 'Plan update: ', DECISION: 'Decision: ', COMMENT: 'New comment: ', REPLY: 'Reply: ' }

function secret() {
  return process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || ''
}

/** One-click "stop these emails" token. Tied to one person and one initiative. */
export function unsubscribeToken(projectId: string, userId: string): string {
  return createHmac('sha256', secret()).update(`unsub:${projectId}:${userId}`).digest('hex').slice(0, 32)
}

export function validUnsubscribeToken(projectId: string, userId: string, token: string): boolean {
  if (!secret() || !token) return false
  const expected = Buffer.from(unsubscribeToken(projectId, userId))
  const given = Buffer.from(token)
  return expected.length === given.length && timingSafeEqual(expected, given)
}

interface NotifyInput {
  projectId: string
  /** The person who did it. They are never told about their own action. */
  actorId: string
  kind: NotifyKind
  title: string
  detail?: string | null
  audience: Audience
  /** Page to open, such as "#polls". */
  anchor?: string
  /** For frequent kinds: skip the email for anyone already told about this kind of thing within this many hours. */
  emailOncePerHours?: number
  /** Tell only these people (who must be members), instead of everyone in the audience. */
  onlyUserIds?: string[]
}

/**
 * Tell the right people about something new: an in-app note plus an email unless they muted
 * this initiative. Runs after the response so it never slows or breaks the action itself.
 */
export function notifyInitiative(input: NotifyInput): void {
  after(async () => {
    try {
      const project = await prisma.project.findUnique({ where: { id: input.projectId }, select: { id: true, name: true, slug: true } })
      if (!project) return
      const members: { userId: string; role: string; emailMuted: boolean; emailPrefs: unknown; user: { email: string | null; notificationPreferences: unknown } | null }[] = await prisma.projectMember.findMany({
        where: { projectId: input.projectId, userId: { not: input.actorId } },
        select: { userId: true, role: true, emailMuted: true, emailPrefs: true, user: { select: { email: true, notificationPreferences: true } } },
        take: 1000,
      })
      const people = members.filter(m => (input.onlyUserIds ? input.onlyUserIds.includes(m.userId) : inAudience(input.audience, m.role))).slice(0, MAX_RECIPIENTS)
      if (people.length === 0) return
      const title = cleanLine(input.title, 160)
      // Frequent kinds email once per window: anyone already given a note of this kind recently gets the in-app note only.
      let quiet = new Set<string>()
      if (input.emailOncePerHours) {
        const earlier: { userId: string }[] = await prisma.projectNotification.findMany({
          where: { projectId: input.projectId, userId: { in: people.map(m => m.userId) }, title: { startsWith: KIND_PREFIX[input.kind] ?? '\u0000' }, createdAt: { gte: new Date(Date.now() - input.emailOncePerHours * 3600000) } },
          select: { userId: true }, take: 1000,
        })
        quiet = new Set(earlier.map(r => r.userId))
      }
      await prisma.projectNotification.createMany({
        data: people.map(m => ({ projectId: input.projectId, userId: m.userId, type: 'PROJECT_ANNOUNCEMENT' as const, title: `${KIND_PREFIX[input.kind] ?? ''}${title}`.slice(0, 120), content: input.detail?.slice(0, 300) ?? null })),
      })
      const base = siteUrl()
      const link = `${base}/community/projects/${encodeURIComponent(project.slug)}${input.anchor ?? ''}`
      const emailable = people.filter(m => m.user?.email && !quiet.has(m.userId) && wantsEmail(input.kind, m, m.user.notificationPreferences))
      // A few at a time, so a big initiative does not open hundreds of connections at once.
      for (let i = 0; i < emailable.length; i += 10) {
        await Promise.allSettled(emailable.slice(i, i + 10).map(m => {
          const unsubscribeUrl = `${base}/api/projects/${project.id}/unsubscribe?u=${encodeURIComponent(m.userId)}&t=${unsubscribeToken(project.id, m.userId)}`
          const mail = buildNotifyEmail({ kind: input.kind, projectName: project.name, title, detail: input.detail, link, unsubscribeUrl })
          return sendEmail({ to: m.user!.email as string, ...mail })
        }))
      }
    } catch (error) {
      console.error('Could not send initiative notifications:', error)
    }
  })
}
