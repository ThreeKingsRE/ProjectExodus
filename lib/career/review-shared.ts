// Customer reviews on a work post, left from the post's QR code with no account.
// Shared by the server and the browser: the shape of a review and the form's rules.

export interface ReviewView {
  id: string
  /** null = anonymous */
  name: string | null
  /** 1 to 5 */
  rating: number
  /** what they wrote, if anything */
  body: string | null
  createdAt: string
}

export const REVIEW_MAX = 1000
export const REVIEW_NAME_MAX = 60

/** Web links are refused: reviews come from people with no account, and links are what spam needs. */
const LINKISH = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|co|ru|xyz|info|biz|top|link|click|shop)\b)/i

export function parseReview(body: unknown): { ok: true; data: { name: string | null; rating: number; body: string | null } } | { ok: false; error: string } {
  const b = (body ?? {}) as Record<string, unknown>
  const r = Number(b.rating)
  if (!(Number.isInteger(r) && r >= 1 && r <= 5)) return { ok: false, error: 'Tap the stars first.' }
  const text = typeof b.body === 'string' ? b.body.replace(/\s+\n/g, '\n').trim() : ''
  if (text.length > REVIEW_MAX) return { ok: false, error: `Keep it under ${REVIEW_MAX} characters.` }
  const rawName = typeof b.name === 'string' ? b.name.replace(/\s+/g, ' ').trim() : ''
  if (rawName.length > REVIEW_NAME_MAX) return { ok: false, error: 'That name is too long.' }
  if (LINKISH.test(text) || LINKISH.test(rawName)) return { ok: false, error: 'Please leave out web links.' }
  return { ok: true, data: { name: rawName || null, rating: r, body: text || null } }
}

/** "4.7" from the reviews that gave stars, or null */
export function averageStars(reviews: ReviewView[]): string | null {
  if (!reviews.length) return null
  return (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
}
