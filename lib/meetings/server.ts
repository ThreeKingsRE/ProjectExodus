// Server side of Meetings: searching the directory of places, and shaping the
// meetings members add for the pages. Meetings come only from members: nothing
// here reads other websites or government calendars.

import { prisma } from '@/lib/db'
import { federalRow, parseSearch, placeLabel, placeSubtitle, type JurisdictionRow } from './directory'

// ── Directory ───────────────────────────────────────────────────────────────

let federalId: string | null = null
/** Make sure the federal row exists: a read once per server instance, a write only when missing. */
export async function ensureFederal(): Promise<void> {
  if (federalId) return
  const f = federalRow()
  const row = await prisma.jurisdiction.findUnique({ where: { key: f.key }, select: { id: true } })
    ?? await prisma.jurisdiction.upsert({ where: { key: f.key }, create: f, update: {}, select: { id: true } })
  federalId = row.id
}

const brief = (j: JurisdictionRow & { id: string }) => ({ id: j.id, slug: j.slug, kind: j.kind, label: placeLabel(j), subtitle: placeSubtitle(j), state: j.state })
export type PlaceBrief = ReturnType<typeof brief>
export { brief as placeBrief }

const KIND_ORDER: Record<string, number> = { TOWNSHIP: 0, PLACE: 0, COUNTY: 1, STATE: 2, FEDERAL: 3 }

let stateList: { abbr: string; name: string }[] | null = null
export async function searchPlaces(q: string, limit = 30): Promise<PlaceBrief[]> {
  // The ~57 states and territories don't change, so read them once per server instance
  const states = stateList?.length ? stateList
    : (stateList = (await prisma.jurisdiction.findMany({ where: { kind: 'STATE' }, select: { state: true, name: true } })).map((s: { state: string; name: string }) => ({ abbr: s.state, name: s.name })))
  const { text, state } = parseSearch(q, states)
  if (!text && !state) return []
  const where: Record<string, unknown> = {}
  if (state) where.state = state
  if (text) where.OR = [{ name: { contains: text, mode: 'insensitive' } }, { fullName: { contains: text, mode: 'insensitive' } }, { countyName: { contains: text, mode: 'insensitive' } }]
  const rows: (JurisdictionRow & { id: string })[] = await prisma.jurisdiction.findMany({ where, take: 200 })
  const t = text.toLowerCase()
  const score = (r: JurisdictionRow) => (r.name.toLowerCase() === t ? 0 : r.name.toLowerCase().startsWith(t) ? 1 : r.fullName.toLowerCase().includes(t) ? 2 : 3) * 10 + (KIND_ORDER[r.kind] ?? 4)
  return rows.sort((a, b) => score(a) - score(b) || a.fullName.localeCompare(b.fullName)).slice(0, limit).map(brief)
}

// ── Shaping ─────────────────────────────────────────────────────────────────

export const MEETING_SELECT = {
  id: true, title: true, body: true, startsAt: true, endsAt: true, timezone: true, timeKnown: true, location: true,
  joinUrl: true, agendaUrl: true, minutesUrl: true, recordingUrl: true, sourceUrl: true, status: true, statusNote: true, sourceId: true,
  jurisdiction: { select: { id: true, slug: true, kind: true, name: true, govType: true, fullName: true, countyName: true, stateName: true, state: true } },
  _count: { select: { notes: true } },
}

type MeetingRow = {
  id: string; title: string; body: string | null; startsAt: Date; endsAt: Date | null; timezone: string | null; timeKnown: boolean; location: string | null
  joinUrl: string | null; agendaUrl: string | null; minutesUrl: string | null; recordingUrl: string | null; sourceUrl: string | null
  status: string; statusNote: string | null; sourceId: string | null
  jurisdiction: JurisdictionRow & { id: string }; _count: { notes: number }
}
export function shapeMeeting(m: MeetingRow, signedIn: boolean) {
  return {
    id: m.id, title: m.title, body: m.body, startsAt: m.startsAt.toISOString(), endsAt: m.endsAt?.toISOString() ?? null, timezone: m.timezone, timeKnown: m.timeKnown,
    location: m.location, joinUrl: signedIn ? m.joinUrl : null, agendaUrl: m.agendaUrl, minutesUrl: m.minutesUrl, recordingUrl: m.recordingUrl, sourceUrl: m.sourceUrl,
    status: m.status, statusNote: m.statusNote, official: !!m.sourceId, notes: m._count.notes,
    place: brief(m.jurisdiction),
  }
}
export type MeetingView = ReturnType<typeof shapeMeeting>

export async function listMeetings(jurisdictionIds: string[], from: Date, to: Date, signedIn: boolean, opts: { order?: 'asc' | 'desc'; take?: number } = {}): Promise<MeetingView[]> {
  if (!jurisdictionIds.length) return []
  const rows: MeetingRow[] = await prisma.meeting.findMany({
    where: { jurisdictionId: { in: jurisdictionIds }, startsAt: { gte: from, lt: to } },
    select: MEETING_SELECT, orderBy: { startsAt: opts.order ?? 'asc' }, take: opts.take ?? 1500,
  })
  return rows.map((m) => shapeMeeting(m, signedIn))
}


/** What members have built so far: real counts, shown on the Meetings page. */
export async function contributionStats() {
  const [upcoming, added, places] = await Promise.all([
    prisma.meeting.count({ where: { startsAt: { gte: new Date() } } }),
    prisma.meeting.count({ where: { addedById: { not: null } } }),
    // Count in the database rather than returning one row per place
    prisma.$queryRaw<{ n: bigint }[]>`SELECT COUNT(DISTINCT "jurisdictionId") AS n FROM "Meeting"`,
  ])
  return { upcoming, added, places: Number(places[0]?.n ?? 0) }
}

// ── Phone calendar feed ─────────────────────────────────────────────────────

const esc = (t: string) => t.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n')
const fold = (line: string) => { const out: string[] = []; let l = line; while (l.length > 74) { out.push(l.slice(0, 74)); l = ' ' + l.slice(74) } out.push(l); return out.join('\r\n') }
const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

export interface FeedPrefs { week: boolean; day: boolean; today: boolean }

/** The member's subscribed calendar. Alarms ride inside it, so their phone's own calendar app does the reminding. */
export function buildMeetingFeed(name: string, meetings: MeetingView[], prefs: FeedPrefs, siteUrl: string): string {
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Project Exodus//Meetings//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', `X-WR-CALNAME:${esc(name)}`, 'REFRESH-INTERVAL;VALUE=DURATION:PT6H', 'X-PUBLISHED-TTL:PT6H']
  const alarms: [string, string][] = [...(prefs.week ? [['-P7D', 'in 1 week']] : []), ...(prefs.day ? [['-P1D', 'tomorrow']] : []), ...(prefs.today ? [['-PT1H', 'in 1 hour']] : [])] as [string, string][]
  for (const m of meetings) {
    const start = new Date(m.startsAt), end = m.endsAt ? new Date(m.endsAt) : new Date(+start + 2 * 3600000)
    const desc = [m.body && m.body !== m.title ? m.body : null, m.joinUrl && `Join: ${m.joinUrl}`, m.agendaUrl && `Agenda: ${m.agendaUrl}`, m.minutesUrl && `Minutes: ${m.minutesUrl}`, m.recordingUrl && `Recording: ${m.recordingUrl}`, `Details: ${siteUrl}/meetings/${m.place.slug}`].filter(Boolean).join('\n')
    L.push('BEGIN:VEVENT', `UID:meeting-${m.id}@projxodus.com`, `DTSTAMP:${stamp(new Date())}`)
    if (m.timeKnown) L.push(`DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`)
    else { const d = new Date(m.startsAt).toLocaleDateString('en-CA', { timeZone: m.timezone || 'UTC' }).replace(/-/g, ''); L.push(`DTSTART;VALUE=DATE:${d}`) }
    L.push(`SUMMARY:${esc(`${m.title} (${m.place.label})`)}`, `DESCRIPTION:${esc(desc)}`)
    if (m.location) L.push(`LOCATION:${esc(m.location)}`)
    if (m.status === 'CANCELED') L.push('STATUS:CANCELLED')
    if (m.timeKnown && m.status !== 'CANCELED') for (const [trigger, when] of alarms) L.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(`${m.title} ${when}`)}`, `TRIGGER:${trigger}`, 'END:VALARM')
    L.push('END:VEVENT')
  }
  L.push('END:VCALENDAR')
  return L.map(fold).join('\r\n') + '\r\n'
}

// ── Reminders ───────────────────────────────────────────────────────────────

const WINDOWS: { lead: 'TODAY' | 'DAY' | 'WEEK'; from: number; to: number; label: string }[] = [
  { lead: 'TODAY', from: 0, to: 24 * 3600000, label: 'Today' },
  { lead: 'DAY', from: 24 * 3600000, to: 48 * 3600000, label: 'Tomorrow' },
  { lead: 'WEEK', from: 7 * 86400000, to: 8 * 86400000, label: 'Next week' },
]

/** Daily sweep: tell each member about meetings coming up in the places they asked to be reminded about. */
export async function sendReminders(now = new Date()): Promise<{ users: number; sent: number }> {
  const follows: { userId: string; jurisdictionId: string; user: { id: string; email: string; meetingRemindToday: boolean; meetingRemindDay: boolean; meetingRemindWeek: boolean; meetingEmail: boolean } }[] = await prisma.meetingCalendarFollow.findMany({
    where: { remind: true },
    select: { userId: true, jurisdictionId: true, user: { select: { id: true, email: true, meetingRemindToday: true, meetingRemindDay: true, meetingRemindWeek: true, meetingEmail: true } } },
    take: 5000,
  })
  if (!follows.length) return { users: 0, sent: 0 }
  const places = [...new Set(follows.map((f) => f.jurisdictionId))]
  const meetings: { id: string; title: string; startsAt: Date; timeKnown: boolean; timezone: string | null; status: string; jurisdictionId: string; jurisdiction: { slug: string; name: string; govType: string | null; kind: string; fullName: string } }[] = await prisma.meeting.findMany({
    where: { jurisdictionId: { in: places }, status: 'SCHEDULED', startsAt: { gte: now, lt: new Date(+now + 8 * 86400000) } },
    select: { id: true, title: true, startsAt: true, timeKnown: true, timezone: true, status: true, jurisdictionId: true, jurisdiction: { select: { slug: true, name: true, govType: true, kind: true, fullName: true } } },
  })
  const byUser = new Map<string, typeof follows>()
  for (const f of follows) byUser.set(f.userId, [...(byUser.get(f.userId) ?? []), f])
  const { createNotification } = await import('@/lib/notifications')
  const { sendEmail, siteUrl } = await import('@/lib/email/send')
  const { placeLabel } = await import('./directory')
  let sent = 0
  for (const [userId, fs] of byUser) {
    const u = fs[0].user
    const mine = new Set(fs.map((f) => f.jurisdictionId))
    for (const w of WINDOWS) {
      if (!(w.lead === 'TODAY' ? u.meetingRemindToday : w.lead === 'DAY' ? u.meetingRemindDay : u.meetingRemindWeek)) continue
      const due = meetings.filter((m) => mine.has(m.jurisdictionId) && +m.startsAt >= +now + w.from && +m.startsAt < +now + w.to)
      if (!due.length) continue
      const done = new Set((await prisma.meetingReminder.findMany({ where: { userId, lead: w.lead, meetingId: { in: due.map((m) => m.id) } }, select: { meetingId: true } })).map((r: { meetingId: string }) => r.meetingId))
      const fresh = due.filter((m) => !done.has(m.id))
      if (!fresh.length) continue
      const line = (m: (typeof fresh)[number]) => {
        const t = m.timeKnown ? new Date(m.startsAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone: m.timezone || undefined, timeZoneName: 'short' }) : 'time not posted'
        const d = new Date(m.startsAt).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: m.timezone || undefined })
        return `${m.title} (${placeLabel(m.jurisdiction)}), ${d} ${t}`
      }
      const message = fresh.slice(0, 4).map(line).join('\n') + (fresh.length > 4 ? `\n+${fresh.length - 4} more` : '')
      const title = `${w.label}: ${fresh.length} ${fresh.length === 1 ? 'meeting' : 'meetings'} on your calendar`
      await createNotification({ userId, type: 'SYSTEM', title, message, link: '/meetings' }).catch(() => null)
      if (u.meetingEmail && u.email) {
        const link = `${siteUrl()}/meetings`
        await sendEmail({ to: u.email, subject: title, text: `${message}\n\nSee your calendar: ${link}\n\nChange these reminders on the Meetings page.`, html: `<div style="font-family:Arial,sans-serif;line-height:1.5"><h3>${title}</h3><p style="white-space:pre-line">${message.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]!)}</p><p><a href="${link}">Open your calendar</a></p></div>` }).catch(() => null)
      }
      await prisma.meetingReminder.createMany({ data: fresh.map((m) => ({ userId, meetingId: m.id, lead: w.lead })), skipDuplicates: true })
      sent++
    }
  }
  return { users: byUser.size, sent }
}
