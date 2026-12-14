// Initiative meetings: a timeline event with a join link, optionally open to the public.
// Pure helpers: link checks, provider names, calendar links and files.

import { buildIcs } from '@/lib/calendar/ics'

const PROVIDERS: [RegExp, string][] = [
  [/(^|\.)zoom\.us$/, 'Zoom'],
  [/^meet\.google\.com$/, 'Google Meet'],
  [/(^|\.)teams\.(microsoft|live)\.com$/, 'Microsoft Teams'],
  [/(^|\.)discord\.(gg|com)$/, 'Discord'],
  [/(^|\.)slack\.com$/, 'Slack'],
]

/** Join links are https only, with no embedded credentials. Any host is fine; we label the ones we know. */
export function normalizeJoinUrl(raw: unknown): { ok: true; url: string | null } | { ok: false; error: string } {
  if (raw === null || raw === undefined) return { ok: true, url: null }
  if (typeof raw !== 'string') return { ok: false, error: 'That does not look like a link.' }
  let value = raw.trim()
  if (!value) return { ok: true, url: null }
  if (!/^[a-z][a-z0-9+.-]*:/i.test(value)) value = `https://${value}`
  let url: URL
  try { url = new URL(value) } catch { return { ok: false, error: 'That does not look like a link.' } }
  if (url.protocol !== 'https:' || url.username || url.password) return { ok: false, error: 'Use an https:// link, for example a Zoom or Google Meet link.' }
  if (!url.hostname.includes('.')) return { ok: false, error: 'That does not look like a link.' }
  if (value.length > 500) return { ok: false, error: 'That link is too long.' }
  return { ok: true, url: url.toString() }
}

export function joinProvider(url: string | null | undefined): string | null {
  if (!url) return null
  try {
    const host = new URL(url).hostname.toLowerCase()
    return PROVIDERS.find(([re]) => re.test(host))?.[1] ?? 'Meeting link'
  } catch { return null }
}

export interface MeetingLike {
  id: string
  title: string
  description?: string | null
  location?: string | null
  joinUrl?: string | null
  startAt: Date
  endAt?: Date | null
  allDay: boolean
  updatedAt?: Date
}

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
const day = (d: Date) => d.toISOString().slice(0, 10).replace(/-/g, '')

function details(m: MeetingLike) {
  return [m.description, m.joinUrl ? `Join: ${m.joinUrl}` : null].filter(Boolean).join('\n\n')
}

/** One-click "add to calendar" links plus an .ics path that works for Apple and Outlook desktop. */
export function calendarLinks(m: MeetingLike, icsPath: string) {
  const end = m.endAt && m.endAt > m.startAt ? m.endAt : new Date(m.startAt.getTime() + (m.allDay ? 0 : 3600000))
  const where = m.joinUrl || m.location || ''
  const dates = m.allDay ? `${day(m.startAt)}/${day(new Date(end.getTime() + 86400000))}` : `${stamp(m.startAt)}/${stamp(end)}`
  const google = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(m.title)}&dates=${dates}&details=${encodeURIComponent(details(m))}&location=${encodeURIComponent(where)}`
  const outlook = `https://outlook.live.com/calendar/0/deeplink/compose?path=%2Fcalendar%2Faction%2Fcompose&rru=addevent&subject=${encodeURIComponent(m.title)}&startdt=${encodeURIComponent(m.startAt.toISOString())}&enddt=${encodeURIComponent(end.toISOString())}&body=${encodeURIComponent(details(m))}&location=${encodeURIComponent(where)}`
  return { google, outlook, ics: icsPath }
}

/** A single-event calendar file for Apple Calendar, Outlook and anything else. */
export function meetingIcs(projectName: string, m: MeetingLike, pageUrl: string): string {
  return buildIcs(projectName, [{
    uid: `meeting-${m.id}@projxodus.com`,
    title: m.title,
    description: details(m) || undefined,
    location: m.location || m.joinUrl || undefined,
    start: m.startAt,
    end: m.endAt ?? null,
    allDay: m.allDay,
    updatedAt: m.updatedAt ?? new Date(),
    url: pageUrl,
  }])
}

/** Meetings still ahead (all-day ones count until the day ends). */
export const isUpcoming = (m: { startAt: Date; endAt?: Date | null; allDay: boolean }, now = new Date()) => {
  const end = m.endAt ?? (m.allDay ? new Date(m.startAt.getTime() + 86400000) : m.startAt)
  return end.getTime() >= now.getTime()
}

/** A person can RSVP to a meeting that is open to the public, or one they can already see as a team member. */
export function canRsvp(item: { kind: string; isOpen: boolean }, viewer: { isTeam: boolean }): boolean {
  return item.kind === 'EVENT' && (item.isOpen || viewer.isTeam)
}
