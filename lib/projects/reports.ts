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
