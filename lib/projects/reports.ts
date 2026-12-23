// Reporting rules for initiatives and their comments. Pure; the route handles storage.
//
// Free speech principle: the report reasons below are the ONLY grounds for acting on content. They are about
// unlawful or abusive conduct, never about disagreement. Harsh criticism of an initiative, its organizers or
// its ideas is allowed and is not a reason to report. The list is viewpoint-neutral on purpose.

export const REPORT_REASONS = [
  { key: 'THREATS', label: 'Threats or incitement to violence', priority: 'CRITICAL' },
  { key: 'ILLEGAL', label: 'Clearly illegal content', priority: 'HIGH' },
  { key: 'HARASSMENT', label: 'Targeted harassment or sharing private information', priority: 'HIGH' },
  { key: 'SCAM', label: 'Scam, fraud or impersonation', priority: 'HIGH' },
  { key: 'COPYRIGHT', label: 'Copyright infringement', priority: 'MEDIUM' },
  { key: 'SPAM', label: 'Spam or advertising unrelated to the initiative', priority: 'LOW' },
  { key: 'OTHER', label: 'Something else that breaks the Terms', priority: 'MEDIUM' },
] as const

export type ReportReasonKey = (typeof REPORT_REASONS)[number]['key']
export type ReportTarget = 'initiative' | 'initiative_comment'
export type ReportPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

export const REPORT_DETAILS_MAX = 1000
export const REPORTS_PER_HOUR = 10

type Result<T> = { ok: true; data: T } | { ok: false; error: string }

export function parseReportInput(body: unknown): Result<{ target: ReportTarget; contentId: string; reason: ReportReasonKey; details: string }> {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>
  const target = b.target === 'initiative' || b.target === 'initiative_comment' ? b.target : null
  if (!target) return { ok: false, error: 'Unknown thing to report.' }
  const contentId = typeof b.contentId === 'string' ? b.contentId.trim() : ''
  if (!contentId || contentId.length > 60) return { ok: false, error: 'Unknown thing to report.' }
  const reason = REPORT_REASONS.find(r => r.key === b.reason)
  if (!reason) return { ok: false, error: 'Choose a reason.' }
  const details = typeof b.details === 'string' ? b.details.replace(/\s+/g, ' ').trim() : ''
  if (details.length > REPORT_DETAILS_MAX) return { ok: false, error: `Keep the details under ${REPORT_DETAILS_MAX} characters.` }
  return { ok: true, data: { target, contentId, reason: reason.key, details } }
}

export const priorityFor = (reason: ReportReasonKey): ReportPriority => REPORT_REASONS.find(r => r.key === reason)!.priority

/** The text stored with the report, so reviewers see the reason, the words reported and where to find them. */
export function buildReportReason(input: { reason: ReportReasonKey; details: string; excerpt?: string; path: string }): string {
  const label = REPORT_REASONS.find(r => r.key === input.reason)!.label
  const lines = [`[${input.reason}] ${label}`]
  if (input.details) lines.push(`Reporter says: ${input.details}`)
  if (input.excerpt) lines.push(`Reported text: "${input.excerpt.replace(/\s+/g, ' ').slice(0, 300)}"`)
  lines.push(`Where: ${input.path}`)
  return lines.join('\n')
}

export const OPEN_REPORT = ['PENDING', 'REVIEWING'] as const
export const REPORT_NOTE_MAX = 2000

/** What came of a report. The same few answers for everyone, so nobody's opinion changes what they are told. */
export type ReportOutcome = 'REMOVED' | 'ACTED' | 'STAYS' | 'GONE'

export function reportOutcome(input: { decision: 'RESOLVED' | 'DISMISSED'; removed: boolean; stillThere: boolean }): ReportOutcome {
  if (input.removed) return 'REMOVED'
  if (!input.stillThere) return 'GONE'
  return input.decision === 'RESOLVED' ? 'ACTED' : 'STAYS'
}

/** "the comment on Fourth Street Garden". The name is left out when the reader can no longer see the initiative. */
export function reportedThing(contentType: string, initiative?: string | null): string {
  const name = initiative ? initiative.replace(/\s+/g, ' ').trim().slice(0, 80) : ''
  if (contentType === 'initiative_comment') return name ? `the comment on ${name}` : 'the comment'
  if (contentType === 'initiative') return name || 'the initiative'
  return 'what you reported'
}

/**
 * What the person who reported something is told. Fixed wording on purpose: a moderator's own note stays
 * private, and nobody learns more about another person than what they can already see on the page.
 */
export function reporterNotice(outcome: ReportOutcome, thing: string): { title: string; message: string } {
  const start = thing.charAt(0).toUpperCase() + thing.slice(1)
  switch (outcome) {
    case 'REMOVED': return { title: 'Your report: removed', message: `A moderator found that ${thing} broke the rules and removed it. Thank you for telling us.` }
    case 'ACTED': return { title: 'Your report: action taken', message: `A moderator reviewed your report about ${thing} and acted on it. To respect people's privacy, we don't share the details.` }
    case 'STAYS': return { title: 'Your report: no rules broken', message: `A moderator reviewed ${thing} and found it doesn't break the rules, so it stays up. We judge conduct, never opinions.` }
    case 'GONE': return { title: 'Your report: already gone', message: `${start} was already gone when a moderator looked, so nothing more was needed.` }
  }
}

const escape = (value: string) => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string))

export function reporterEmail(notice: { title: string; message: string }, base: string): { subject: string; html: string; text: string } {
  const why = 'You get this because you sent a report on Project Exodus. You can turn off emails in your settings.'
  return {
    subject: notice.title,
    text: [notice.message, '', `The rules: ${base}/terms`, '', `${why} ${base}/settings`].join('\n'),
    html: `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; max-width: 520px;">
      <h2 style="margin:0 0 8px;">${escape(notice.title)}</h2>
      <p style="margin:0 0 12px;">${escape(notice.message)}</p>
      <p><a href="${escape(base)}/terms" style="color:#2f6b3c;">Read the rules</a></p>
      <p style="font-size:12px;color:#555;">You get this because you sent a report on Project Exodus. You can <a href="${escape(base)}/settings">turn off emails in your settings</a>.</p>
    </div>
  `,
  }
}

/** The heading of a report in the moderation queue. */
export function reportTitle(contentType: string, initiative?: string | null): string {
  if (contentType === 'initiative_comment') return initiative ? `Comment on ${initiative}` : 'Comment on an initiative'
  if (contentType === 'initiative') return initiative ? `Initiative: ${initiative}` : 'Initiative'
  return `${contentType.charAt(0).toUpperCase()}${contentType.slice(1)} report`
}

/** What moderators see in their bell when a report comes in. */
export function moderatorNotice(reason: ReportReasonKey, thing: string): { title: string; message: string } {
  const r = REPORT_REASONS.find(x => x.key === reason)!
  return { title: `${r.priority === 'CRITICAL' ? 'Urgent report' : 'New report'}: ${r.label}`, message: `Someone reported ${thing}. It is waiting in the moderation queue.` }
}
