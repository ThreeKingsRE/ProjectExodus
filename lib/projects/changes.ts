// The change log, decisions and the review gate. Pure rules; the routes do the storage.

type Result<T> = { ok: true; data: T } | { ok: false; error: string }

export const DECISION_STATUSES = ['PROPOSED', 'DECIDED', 'REVERSED'] as const
export type DecisionStatus = (typeof DECISION_STATUSES)[number]
export const DECISION_LABEL: Record<DecisionStatus, string> = { PROPOSED: 'Proposed', DECIDED: 'Decided', REVERSED: 'Reversed' }

export interface DecisionInput { title: string; outcome: string; rationale: string | null; status: DecisionStatus; isPublic: boolean }

export function parseDecisionInput(body: unknown, partial = false): Result<Partial<DecisionInput>> {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Invalid request.' }
  const b = body as Record<string, unknown>
  const data: Partial<DecisionInput> = {}
  if (b.title !== undefined || !partial) {
    const title = typeof b.title === 'string' ? b.title.trim() : ''
    if (!title || title.length > 160) return { ok: false, error: 'Name the decision (up to 160 characters).' }
    data.title = title
  }
  if (b.outcome !== undefined || !partial) {
    const outcome = typeof b.outcome === 'string' ? b.outcome.trim() : ''
    if (!outcome || outcome.length > 4000) return { ok: false, error: 'Say what was decided (up to 4000 characters).' }
    data.outcome = outcome
  }
  if (b.rationale !== undefined) {
    const r = typeof b.rationale === 'string' ? b.rationale.trim() : ''
    if (r.length > 4000) return { ok: false, error: 'The reasoning is too long.' }
    data.rationale = r || null
  }
  if (b.status !== undefined) {
    if (!DECISION_STATUSES.includes(b.status as DecisionStatus)) return { ok: false, error: 'Choose proposed, decided or reversed.' }
    data.status = b.status as DecisionStatus
  }
  if (b.isPublic !== undefined) data.isPublic = b.isPublic === true
  return { ok: true, data }
}

/** Visitors see only decisions the owner chose to share, and never a bare proposal. */
export const decisionVisibleToPublic = (d: { isPublic: boolean }) => d.isPublic

export interface FileState { title: string; viewUrl: string; editUrl: string | null; viewAccess: string; editAccess: string }

const ACCESS_LABEL: Record<string, string> = { DRAFT: 'Draft', TEAM: 'Team', MEMBERS: 'Followers', PUBLIC: 'Public' }
export const accessLabel = (v: string) => ACCESS_LABEL[v] ?? v

/** What changed between two versions of a file, in words. Empty if nothing worth logging changed. */
export function describeFileChange(before: FileState, after: FileState): { summary: string; before: string; after: string } | null {
  const parts: string[] = []
  if (before.title !== after.title) parts.push(`renamed "${before.title}" to "${after.title}"`)
  if (before.viewUrl !== after.viewUrl) parts.push('replaced the file it opens')
  if (before.viewAccess !== after.viewAccess) parts.push(`moved from ${accessLabel(before.viewAccess)} to ${accessLabel(after.viewAccess)}`)
  if (before.editAccess !== after.editAccess || before.editUrl !== after.editUrl) parts.push('changed who can edit it')
  if (!parts.length) return null
  const fmt = (f: FileState) => `Title: ${f.title}\nOpens: ${f.viewUrl}\nWho sees it: ${accessLabel(f.viewAccess)}\nWho edits: ${f.editAccess}${f.editUrl ? ' (has an edit link)' : ''}`
  return { summary: `${after.title}: ${parts.join(', ')}`, before: fmt(before), after: fmt(after) }
}

/** Publishing a file, or changing what a Public file opens, needs a reason that goes in the public log. */
export function needsReason(before: Pick<FileState, 'viewAccess' | 'viewUrl'> | null, after: Pick<FileState, 'viewAccess' | 'viewUrl'>): boolean {
  if (after.viewAccess !== 'PUBLIC') return false
  if (!before) return true
  return before.viewAccess !== 'PUBLIC' || before.viewUrl !== after.viewUrl
}

export function cleanReason(raw: unknown): string | null {
  const r = typeof raw === 'string' ? raw.trim() : ''
  return r ? r.slice(0, 500) : null
}

export interface ReviewRow { userId: string; verdict: string }

/**
 * May this file go Public? The owner sets how many approvals are needed. Only teammates other than the
 * file's creator count, and any open "request changes" blocks it until that person approves.
 */
export function publishGate(needed: number, reviews: ReviewRow[], eligible: (userId: string) => boolean): { ok: true } | { ok: false; reason: string; approvals: number; needed: number } {
  const counted = reviews.filter(r => eligible(r.userId))
  const approvals = counted.filter(r => r.verdict === 'APPROVE').length
  const open = counted.filter(r => r.verdict === 'CHANGES').length
  if (needed <= 0) return { ok: true }
  if (open > 0) return { ok: false, reason: `${open === 1 ? 'A teammate has' : `${open} teammates have`} asked for changes first.`, approvals, needed }
  if (approvals < needed) return { ok: false, reason: `It needs ${needed} ${needed === 1 ? 'approval' : 'approvals'} before it goes Public. It has ${approvals}.`, approvals, needed }
  return { ok: true }
}

export function parseApprovalsNeeded(raw: unknown): number | null {
  if (raw === undefined) return null
  const n = Number(raw)
  return Number.isInteger(n) && n >= 0 && n <= 10 ? n : NaN
}

export const REVIEW_VERDICTS = ['APPROVE', 'CHANGES', 'COMMENT'] as const
export type ReviewVerdict = (typeof REVIEW_VERDICTS)[number]

export function parseReview(body: unknown): Result<{ verdict: ReviewVerdict; comment: string | null }> {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Invalid request.' }
  const b = body as Record<string, unknown>
  if (!REVIEW_VERDICTS.includes(b.verdict as ReviewVerdict)) return { ok: false, error: 'Choose approve, request changes or comment.' }
  const comment = typeof b.comment === 'string' ? b.comment.trim().slice(0, 1000) : ''
  if (b.verdict !== 'APPROVE' && !comment) return { ok: false, error: 'Add a note so they know what you mean.' }
  return { ok: true, data: { verdict: b.verdict as ReviewVerdict, comment: comment || null } }
}
