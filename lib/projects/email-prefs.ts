// Which initiative emails a person wants. Pure rules; the routes handle storage.

import type { NotifyKind } from './notify-email'

export const EMAIL_TYPES = ['meetings', 'reminders', 'polls', 'helpWanted', 'volunteers', 'decisions', 'changes', 'comments', 'replies'] as const
export type EmailType = (typeof EMAIL_TYPES)[number]
export type EmailPrefs = Record<EmailType, boolean>

/** How the news from an initiative arrives: an email for each thing, or one summary on Monday. */
export type Delivery = 'each' | 'weekly'
/** What waits for the weekly summary. Replies, meeting reminders and manager notes still come right away. */
export const SUMMARY_TYPES: readonly EmailType[] = ['meetings', 'polls', 'helpWanted', 'decisions', 'changes']

export const EMAIL_TYPE_INFO: Record<EmailType, { label: string; blurb: string; managersOnly?: boolean; teamOnly?: boolean }> = {
  meetings: { label: 'New public meetings', blurb: 'When a meeting is added or opened to the public.' },
  reminders: { label: 'Reminders for meetings I RSVPed to', blurb: 'One email the day before a meeting you said you would attend.' },
  polls: { label: 'New polls', blurb: 'When there is something to vote on.' },
  helpWanted: { label: 'Help wanted', blurb: 'When the team asks for volunteers.' },
  volunteers: { label: 'Offers to help', blurb: 'When someone signs up to help or asks to join the team. Owners and managers only.', managersOnly: true },
  decisions: { label: 'Decisions', blurb: 'When the team makes or reverses a public decision.' },
  changes: { label: 'Plan updates', blurb: 'When the public plan changes. At most one email a day per initiative.' },
  comments: { label: 'New feedback', blurb: 'When someone comments on the plan, or on a file or date you added or work on. At most one email a day.', teamOnly: true },
  replies: { label: 'Replies to my comments', blurb: 'When someone replies in a conversation you are part of.' },
}

const KIND_TO_TYPE: Record<NotifyKind, EmailType | null> = {
  MEETING: 'meetings',
  MEETING_REMINDER: 'reminders',
  POLL: 'polls',
  HELP_WANTED: 'helpWanted',
  VOLUNTEER_SIGNUP: 'volunteers',
  DECISION: 'decisions',
  CHANGE: 'changes',
  COMMENT: 'comments',
  REPLY: 'replies',
  JOIN_REQUEST: 'volunteers',
  JOIN_ANSWER: null, // an answer they are waiting for, so only the wider switches can stop it
}

export const emailTypeFor = (kind: NotifyKind): EmailType | null => KIND_TO_TYPE[kind]

/** Saved preferences with the defaults filled in: everything on unless switched off. */
export function readPrefs(stored: unknown): EmailPrefs {
  const raw = (stored && typeof stored === 'object' ? stored : {}) as Record<string, unknown>
  return Object.fromEntries(EMAIL_TYPES.map(t => [t, raw[t] !== false])) as EmailPrefs
}

/** Saved in the same place as the switches. An email for each thing unless they chose the summary. */
export const readDelivery = (stored: unknown): Delivery =>
  stored && typeof stored === 'object' && (stored as Record<string, unknown>).delivery === 'weekly' ? 'weekly' : 'each'

/** Accepts a partial update from a request and returns only the known switches. */
export function parsePrefsUpdate(body: unknown): (Partial<EmailPrefs> & { delivery?: Delivery }) | null {
  if (!body || typeof body !== 'object') return null
  const out: Partial<EmailPrefs> & { delivery?: Delivery } = {}
  const delivery = (body as Record<string, unknown>).delivery
  if (delivery !== undefined) {
    if (delivery !== 'each' && delivery !== 'weekly') return null
    out.delivery = delivery
  }
  for (const t of EMAIL_TYPES) {
    const v = (body as Record<string, unknown>)[t]
    if (v === undefined) continue
    if (typeof v !== 'boolean') return null
    out[t] = v
  }
  return out
}

/** The account-wide "Email notifications" switch in Settings. Only an explicit off counts. */
export const accountEmailOn = (accountPrefs: unknown): boolean =>
  !(accountPrefs && typeof accountPrefs === 'object' && (accountPrefs as Record<string, unknown>).email === false)

/** Whether this person should get an email of this kind, given every switch that applies. */
export function wantsEmail(kind: NotifyKind, member: { emailMuted: boolean; emailPrefs: unknown }, accountPrefs: unknown): boolean {
  if (!accountEmailOn(accountPrefs)) return false
  if (member.emailMuted) return false
  const type = emailTypeFor(kind)
  if (!type) return true
  if (readDelivery(member.emailPrefs) === 'weekly' && SUMMARY_TYPES.includes(type)) return false // it goes in Monday's summary
  return readPrefs(member.emailPrefs)[type]
}
