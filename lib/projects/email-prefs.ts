// Which initiative emails a person wants. Pure rules; the routes handle storage.

import type { NotifyKind } from './notify-email'

export const EMAIL_TYPES = ['meetings', 'reminders', 'polls', 'helpWanted', 'volunteers', 'decisions', 'changes', 'comments', 'replies'] as const
export type EmailType = (typeof EMAIL_TYPES)[number]
export type EmailPrefs = Record<EmailType, boolean>

export const EMAIL_TYPE_INFO: Record<EmailType, { label: string; blurb: string; managersOnly?: boolean }> = {
  meetings: { label: 'New public meetings', blurb: 'When a meeting is added or opened to the public.' },
  reminders: { label: 'Reminders for meetings I RSVPed to', blurb: 'One email the day before a meeting you said you would attend.' },
  polls: { label: 'New polls', blurb: 'When there is something to vote on.' },
  helpWanted: { label: 'Help wanted', blurb: 'When the team asks for volunteers.' },
  volunteers: { label: 'Offers to help', blurb: 'When someone signs up to help. Owners and managers only.', managersOnly: true },
  decisions: { label: 'Decisions', blurb: 'When the team makes or reverses a public decision.' },
  changes: { label: 'Plan updates', blurb: 'When the public plan changes. At most one email a day per initiative.' },
  comments: { label: 'New feedback', blurb: 'When someone comments on the plan. At most one email a day. Owners and managers only.', managersOnly: true },
  replies: { label: 'Replies to my comments', blurb: 'When someone replies to a comment you wrote.' },
}

const KIND_TO_TYPE: Record<NotifyKind, EmailType> = {
  MEETING: 'meetings',
  MEETING_REMINDER: 'reminders',
  POLL: 'polls',
  HELP_WANTED: 'helpWanted',
  VOLUNTEER_SIGNUP: 'volunteers',
  DECISION: 'decisions',
  CHANGE: 'changes',
  COMMENT: 'comments',
  REPLY: 'replies',
}

export const emailTypeFor = (kind: NotifyKind): EmailType => KIND_TO_TYPE[kind]

/** Saved preferences with the defaults filled in: everything on unless switched off. */
export function readPrefs(stored: unknown): EmailPrefs {
  const raw = (stored && typeof stored === 'object' ? stored : {}) as Record<string, unknown>
  return Object.fromEntries(EMAIL_TYPES.map(t => [t, raw[t] !== false])) as EmailPrefs
}

/** Accepts a partial update from a request and returns only the known switches. */
export function parsePrefsUpdate(body: unknown): Partial<EmailPrefs> | null {
  if (!body || typeof body !== 'object') return null
  const out: Partial<EmailPrefs> = {}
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
  return readPrefs(member.emailPrefs)[emailTypeFor(kind)]
}
