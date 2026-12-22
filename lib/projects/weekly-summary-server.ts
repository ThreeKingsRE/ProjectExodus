import { createHmac, timingSafeEqual } from 'crypto'
import { prisma } from '@/lib/db'
import { sendEmail, siteUrl } from '@/lib/email/send'
import { formatMeetingTime, inAudience } from './notify-email'
import { accountEmailOn, readDelivery, readPrefs } from './email-prefs'
import { buildWeeklyEmail, hasNews, summaryWindow, type SummaryInitiative } from './weekly-summary'

// Remembered in MeetingReminder (its meetingId is a plain string), so nobody gets the same week twice.
const LEAD = 'INIT_WEEK'
const MAX_PEOPLE = 500

function secret() {
  return process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET || ''
}

/** Signed "stop the weekly summary" link. Tied to one person, and to this email only. */
export const weeklyStopToken = (userId: string): string => createHmac('sha256', secret()).update(`unsub-weekly:${userId}`).digest('hex').slice(0, 32)

export function validWeeklyStopToken(userId: string, token: string): boolean {
  if (!secret() || !userId || !token) return false
  const expected = Buffer.from(weeklyStopToken(userId))
  const given = Buffer.from(token)
  return expected.length === given.length && timingSafeEqual(expected, given)
}

type Member = { userId: string; projectId: string; role: string; emailPrefs: unknown; user: { email: string | null; notificationPreferences: unknown } | null; project: { name: string; slug: string } | null }

/**
 * One email per person with the week's news from each initiative they get weekly. Run by the daily
 * job; it only does anything on Monday, with Tuesday to retry failed sends.
 */
export async function sendWeeklySummaries(now = new Date()): Promise<{ people: number; sent: number }> {
  const week = summaryWindow(now)
  if (!week) return { people: 0, sent: 0 }
  const members: Member[] = (await prisma.projectMember.findMany({
    where: { emailMuted: false, emailPrefs: { path: ['delivery'], equals: 'weekly' } },
    select: { userId: true, projectId: true, role: true, emailPrefs: true, user: { select: { email: true, notificationPreferences: true } }, project: { select: { name: true, slug: true } } },
    take: 5000,
  })).filter((m: Member) => m.project && m.user?.email && readDelivery(m.emailPrefs) === 'weekly' && accountEmailOn(m.user.notificationPreferences))
  if (members.length === 0) return { people: 0, sent: 0 }

  const meetingId = `weekly:${week.key}`
  const done: { userId: string }[] = await prisma.meetingReminder.findMany({ where: { meetingId, lead: LEAD }, select: { userId: true } })
  const already = new Set(done.map(d => d.userId))
  const byPerson = new Map<string, Member[]>()
  for (const m of members) if (!already.has(m.userId)) byPerson.set(m.userId, [...(byPerson.get(m.userId) ?? []), m])
  const people = [...byPerson.entries()].slice(0, MAX_PEOPLE)
  if (people.length === 0) return { people: 0, sent: 0 }

  const projectId = { in: [...new Set(people.flatMap(([, rows]) => rows.map(r => r.projectId)))] }
  const thisWeek = { gte: week.from, lt: week.to }
  const soon = new Date(now.getTime() + 7 * 24 * 3600000)
  const [changes, polls, needs, meetings] = await Promise.all([
    prisma.projectChange.findMany({ where: { projectId, isPublic: true, createdAt: thisWeek }, orderBy: { createdAt: 'desc' }, take: 2000, select: { projectId: true, userId: true, kind: true, summary: true, reason: true } }),
    prisma.projectPoll.findMany({ where: { projectId, closed: false, createdAt: thisWeek }, orderBy: { createdAt: 'desc' }, take: 1000, select: { projectId: true, createdById: true, question: true, audience: true } }),
    prisma.projectVolunteerNeed.findMany({ where: { projectId, closed: false, createdAt: thisWeek }, orderBy: { createdAt: 'desc' }, take: 1000, select: { projectId: true, createdById: true, title: true, description: true } }),
    // Public meetings in the next seven days, plus anything added this week for later.
    prisma.projectTimelineItem.findMany({
      where: { projectId, kind: 'EVENT', isOpen: true, isPublic: true, startAt: { gt: now }, OR: [{ startAt: { lte: soon } }, { createdAt: thisWeek }] },
      orderBy: { startAt: 'asc' }, take: 1000, select: { projectId: true, title: true, startAt: true, allDay: true, location: true },
    }),
  ])

  const base = siteUrl()
  const newsFor = (m: Member): SummaryInitiative => {
    const prefs = readPrefs(m.emailPrefs)
    // Nobody is told about their own work.
    const mine = <T extends { projectId: string }>(rows: T[], by: (row: T) => string) => rows.filter(row => row.projectId === m.projectId && by(row) !== m.userId)
    const changed = mine(changes as { projectId: string; userId: string; kind: string; summary: string; reason: string | null }[], c => c.userId)
    const asLines = (rows: typeof changed) => rows.map(c => ({ title: c.summary, detail: c.reason }))
    const votes = mine(polls as { projectId: string; createdById: string; question: string; audience: string }[], p => p.createdById).filter(p => p.audience !== 'TEAM' || inAudience('team', m.role))
    const help = mine(needs as { projectId: string; createdById: string; title: string; description: string | null }[], n => n.createdById)
    const upcoming = (meetings as { projectId: string; title: string; startAt: Date; allDay: boolean; location: string | null }[]).filter(e => e.projectId === m.projectId)
    return {
      name: m.project!.name,
      url: `${base}/initiatives/${encodeURIComponent(m.project!.slug)}`,
      sections: [
        { heading: 'Decisions', action: 'Read the decisions', anchor: '#decisions', lines: prefs.decisions ? asLines(changed.filter(c => c.kind === 'DECISION')) : [] },
        { heading: 'Changes to the plan', action: 'See what changed', anchor: '#change-log', lines: prefs.changes ? asLines(changed.filter(c => c.kind !== 'DECISION')) : [] },
        { heading: 'Meetings coming up', action: 'See the meetings and RSVP', anchor: '#meetings', lines: prefs.meetings ? upcoming.map(e => ({ title: e.title, detail: [formatMeetingTime(new Date(e.startAt), e.allDay), e.location].filter(Boolean).join(' · ') })) : [] },
        { heading: 'New polls', action: 'Vote', anchor: '#get-involved', lines: prefs.polls ? votes.map(p => ({ title: p.question })) : [] },
        { heading: 'Help wanted', action: 'See what is needed', anchor: '#get-involved', lines: prefs.helpWanted ? help.map(n => ({ title: n.title, detail: n.description })) : [] },
      ],
    }
  }

  let sent = 0
  for (let i = 0; i < people.length; i += 10) {
    const finished = await Promise.all(people.slice(i, i + 10).map(async ([userId, rows]) => {
      const mail = buildWeeklyEmail({
        initiatives: rows.map(newsFor).filter(hasNews),
        settingsUrl: `${base}/settings`,
        stopUrl: `${base}/api/me/weekly-summary/stop?u=${encodeURIComponent(userId)}&t=${weeklyStopToken(userId)}`,
      })
      if (!mail) return userId // A quiet week sends nothing.
      const result = await sendEmail({ to: rows[0].user!.email as string, ...mail })
      if (result.sent) sent++
      return result.sent ? userId : null // A failed send is tried again on Tuesday.
    }))
    const data = finished.filter((id): id is string => id !== null).map(userId => ({ userId, meetingId, lead: LEAD }))
    if (data.length) await prisma.meetingReminder.createMany({ data, skipDuplicates: true })
  }
  return { people: people.length, sent }
}
