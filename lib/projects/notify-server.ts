import { createHmac, timingSafeEqual } from 'crypto'
import { after } from 'next/server'
import { prisma } from '@/lib/db'
import { sendEmail, siteUrl } from '@/lib/email/send'
import { createNotification } from '@/lib/notifications'
import { buildNotifyEmail, cleanLine, pickRecipients, type Audience, type NotifyKind } from './notify-email'
import { wantsEmail } from './email-prefs'

const MAX_RECIPIENTS = 200
/** Up to this many people get the note in their bell at once, without reloading. Bigger groups see it on their next page. */
const MAX_LIVE = 20
/** Bell notes start with this, so each says what it is and frequent kinds can be told apart (and the email limited to one a day). */
const KIND_PREFIX: Record<NotifyKind, string> = { MEETING: 'New meeting: ', MEETING_REMINDER: 'Coming up: ', POLL: 'New poll: ', HELP_WANTED: 'Help wanted: ', VOLUNTEER_SIGNUP: 'Volunteer: ', CHANGE: 'Plan update: ', DECISION: 'Decision: ', COMMENT: 'New comment: ', REPLY: 'Reply: ', JOIN_REQUEST: 'Asked to join: ', JOIN_ANSWER: 'Your request: ' }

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
  /** What to open on the initiative's page, such as "#polls" or "?tab=shared". */
  anchor?: string
  /** For frequent kinds: skip the email for anyone already told about this kind of thing within this many hours. */
  emailOncePerHours?: number
  /** Tell only these people (who must be members), instead of everyone in the audience. */
  onlyUserIds?: string[]
  /** Also tell these teammates, even if they are outside the audience. */
  alsoUserIds?: string[]
}

/**
 * Tell the right people about something new: a note in their bell plus an email unless they muted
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
      const people = pickRecipients(members, { audience: input.audience, only: input.onlyUserIds, also: input.alsoUserIds }).slice(0, MAX_RECIPIENTS)
      if (people.length === 0) return
      const title = cleanLine(input.title, 160)
      const path = `/initiatives/${encodeURIComponent(project.slug)}`
      // Frequent kinds email once per window: anyone already given a note of this kind recently gets the in-app note only.
      let quiet = new Set<string>()
      if (input.emailOncePerHours) {
        const earlier: { userId: string }[] = await prisma.notification.findMany({
          where: { userId: { in: people.map(m => m.userId) }, title: { startsWith: KIND_PREFIX[input.kind] }, link: { startsWith: path }, createdAt: { gte: new Date(Date.now() - input.emailOncePerHours * 3600000) } },
          select: { userId: true }, take: 1000,
        })
        quiet = new Set(earlier.map(r => r.userId))
      }
      const note = {
        type: input.kind === 'COMMENT' || input.kind === 'REPLY' ? 'COMMENT_REPLY' as const : 'SYSTEM' as const,
        title: `${KIND_PREFIX[input.kind]}${title}`.slice(0, 160),
        message: [cleanLine(input.detail ?? '', 200), cleanLine(project.name, 80)].filter(Boolean).join(' · '),
        link: `${path}${input.anchor ?? ''}`,
      }
      if (people.length <= MAX_LIVE) await Promise.all(people.map(m => createNotification({ userId: m.userId, ...note })))
      else await prisma.notification.createMany({ data: people.map(m => ({ userId: m.userId, ...note })) })
      const base = siteUrl()
      const link = `${base}${note.link}`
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
