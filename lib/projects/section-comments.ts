// Comments on one section of an initiative's story. Pure rules; the route handles storage.

export const COMMENT_MAX = 2000
export const COMMENTS_PER_HOUR = 10
/** Feedback counts toward someone's level, a point each, up to this many points per initiative. */
export const COMMENT_POINT_CAP = 5

/** A section's stable key: its title as a short slug, so reordering the story does not lose its comments. */
export function sectionKeyFor(headingMarkdown: string): string {
  const plain = headingMarkdown.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim()
  return plain.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)
}

type Result<T> = { ok: true; data: T } | { ok: false; error: string }

export function parseCommentInput(body: unknown): Result<{ sectionKey: string; sectionTitle: string; body: string; parentId: string | null }> {
  const b = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>
  const text = typeof b.body === 'string' ? b.body.replace(/\r\n/g, '\n').trim() : ''
  if (!text) return { ok: false, error: 'Write something first.' }
  if (text.length > COMMENT_MAX) return { ok: false, error: `Keep it under ${COMMENT_MAX} characters.` }
  const key = typeof b.sectionKey === 'string' ? b.sectionKey : ''
  if (!/^[a-z0-9][a-z0-9-]{0,39}$/.test(key)) return { ok: false, error: 'Unknown section.' }
  const title = typeof b.sectionTitle === 'string' ? b.sectionTitle.replace(/\s+/g, ' ').trim().slice(0, 120) : ''
  const parentId = typeof b.parentId === 'string' && b.parentId.trim() ? b.parentId.trim().slice(0, 60) : null
  return { ok: true, data: { sectionKey: key, sectionTitle: title || key, body: text, parentId } }
}

/** Authors remove their own comments; owners and managers can remove any. */
export const canDeleteComment = (comment: { userId: string }, viewer: { userId: string | null; isManager: boolean }): boolean =>
  viewer.isManager || (!!viewer.userId && comment.userId === viewer.userId)

/** A reply goes under a top-level comment from the same section. Replies to replies are not allowed. */
export function replyTargetError(parent: { projectId: string; sectionKey: string; parentId: string | null } | null, projectId: string, sectionKey: string): string | null {
  if (!parent || parent.projectId !== projectId) return 'That comment is gone.'
  if (parent.parentId) return 'Reply to the original comment instead.'
  if (parent.sectionKey !== sectionKey) return 'That comment is in another section.'
  return null
}

/** Everyone already in a conversation, except the person writing now. They hear about a new reply. */
export const conversationWith = (parent: { userId: string }, replies: { userId: string }[], writerId: string): string[] =>
  [...new Set([parent.userId, ...replies.map(r => r.userId)])].filter(id => id !== writerId).slice(0, 20)

/** A short quote for notifications and emails. */
export const excerpt = (body: string, max = 140): string => { const t = body.replace(/\s+/g, ' ').trim(); return t.length > max ? t.slice(0, max - 1) + '…' : t }

/** How long the same text in the same place counts as a double submit rather than a new comment. */
export const DUPLICATE_WINDOW_MS = 60_000

/**
 * The comment a new submission duplicates, if any: same section, same reply target and same text,
 * posted by the same person within DUPLICATE_WINDOW_MS. `recent` is that person's recent comments.
 */
export function findDuplicateComment<T extends { sectionKey: string; parentId: string | null; body: string; createdAt: Date }>(
  recent: T[],
  input: { sectionKey: string; parentId: string | null; body: string },
  now: number = Date.now(),
): T | null {
  return recent.find(c =>
    c.sectionKey === input.sectionKey &&
    (c.parentId ?? null) === (input.parentId ?? null) &&
    c.body === input.body &&
    now - new Date(c.createdAt).getTime() <= DUPLICATE_WINDOW_MS,
  ) ?? null
}
