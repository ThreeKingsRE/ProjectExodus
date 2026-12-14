import { prisma } from '@/lib/db'
import { sendEmail, siteUrl } from '@/lib/email/send'
import { buildNotifyEmail, formatMeetingTime, REMINDER_WINDOW_HOURS } from './notify-email'
import { wantsEmail } from './email-prefs'
import { unsubscribeToken } from './notify-server'

// Stored in MeetingReminder (its meetingId is a plain string, so it also holds initiative meeting ids).
const LEAD = 'INIT_DAY'

/**
 * One email the day before an initiative meeting, to each person who RSVPed. Run by the daily
 * reminder job. Respects the account-wide email switch, the initiative mute and the reminders
 * switch, and never sends the same reminder twice.
 */
export async function sendInitiativeMeetingReminders(now = new Date()): Promise<{ meetings: number; sent: number }> {
  const until = new Date(now.getTime() + REMINDER_WINDOW_HOURS * 3600000)
  const meetings = await prisma.projectTimelineItem.findMany({
    where: { kind: 'EVENT', startAt: { gt: now, lte: until }, rsvps: { some: {} } },
    select: {
      id: true, title: true, startAt: true, allDay: true, joinUrl: true, isOpen: true, projectId: true,
      project: { select: { name: true, slug: true } },
      rsvps: { select: { userId: true, user: { select: { email: true, notificationPreferences: true } } } },
    },
    take: 200,
  })
  const base = siteUrl()
  let sent = 0
  for (const m of meetings) {
    const userIds: string[] = m.rsvps.map((r: { userId: string }) => r.userId)
    const [done, members] = await Promise.all([
      prisma.meetingReminder.findMany({ where: { meetingId: m.id, lead: LEAD, userId: { in: userIds } }, select: { userId: true } }),
      prisma.projectMember.findMany({ where: { projectId: m.projectId, userId: { in: userIds } }, select: { userId: true, emailMuted: true, emailPrefs: true } }),
    ])
    const already = new Set<string>(done.map((d: { userId: string }) => d.userId))
    const memberOf = new Map<string, { emailMuted: boolean; emailPrefs: unknown }>(members.map((x: { userId: string; emailMuted: boolean; emailPrefs: unknown }) => [x.userId, x]))
    const fresh = m.rsvps.filter((r: { userId: string }) => !already.has(r.userId))
    const delivered: string[] = []
    for (const r of fresh as { userId: string; user: { email: string | null; notificationPreferences: unknown } | null }[]) {
      if (!r.user?.email) continue
      // Someone who is not a member has no per-initiative switches, only the account-wide one.
      const prefs = memberOf.get(r.userId) ?? { emailMuted: false, emailPrefs: null }
      if (!wantsEmail('MEETING_REMINDER', prefs, r.user.notificationPreferences)) { delivered.push(r.userId); continue }
      const mail = buildNotifyEmail({
        kind: 'MEETING_REMINDER', projectName: m.project.name, title: m.title,
        detail: formatMeetingTime(new Date(m.startAt), m.allDay),
        joinUrl: m.joinUrl,
        link: `${base}/community/projects/${encodeURIComponent(m.project.slug)}#meetings`,
        unsubscribeUrl: `${base}/api/projects/${m.projectId}/unsubscribe?u=${encodeURIComponent(r.userId)}&t=${unsubscribeToken(m.projectId, r.userId)}`,
      })
      const result = await sendEmail({ to: r.user.email, ...mail })
      // Remember it only when the email actually went out (or was skipped by their choice), so a failed send retries tomorrow.
      if (result.sent) { delivered.push(r.userId); sent++ }
    }
    if (delivered.length) await prisma.meetingReminder.createMany({ data: delivered.map(userId => ({ userId, meetingId: m.id, lead: LEAD })), skipDuplicates: true })
  }
  return { meetings: meetings.length, sent }
}
