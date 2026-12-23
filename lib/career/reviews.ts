import { createHmac, timingSafeEqual } from 'crypto'
import qrcode from 'qrcode-generator'
import { prisma } from '@/lib/db/prisma'
import type { ReviewView } from './review-shared'

// Each post's review link carries a key made from the post's id and the site's
// secret, so only someone handed the QR code (or the link) can review that post,
// and no key has to be stored. Nobody can work out another post's key.

function secret() {
  const s = process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET
  if (!s) throw new Error('AUTH_SECRET is not set')
  return s
}

export function reviewKey(postId: string): string {
  return createHmac('sha256', secret()).update(`career-review:${postId}`).digest('base64url').slice(0, 22)
}

export function reviewKeyOk(postId: string, key: unknown): boolean {
  if (typeof key !== 'string' || key.length !== 22) return false
  const want = Buffer.from(reviewKey(postId))
  const got = Buffer.from(key)
  return got.length === want.length && timingSafeEqual(got, want)
}

export function reviewPath(postId: string) {
  return `/career/review/${encodeURIComponent(postId)}?k=${reviewKey(postId)}`
}

/** QR code (SVG) that opens the post's review page on this site */
export function reviewQrSvg(origin: string, postId: string) {
  const qr = qrcode(0, 'M')
  qr.addData(`${origin}${reviewPath(postId)}`, 'Byte')
  qr.make()
  return qr.createSvgTag({ cellSize: 8, margin: 32 })
}

const view = (r: { id: string; name: string | null; rating: number; body: string | null; createdAt: Date }): ReviewView => ({
  id: r.id, name: r.name, rating: r.rating, body: r.body, createdAt: r.createdAt.toISOString(),
})

/**
 * Reviews for a set of posts, newest first, in one query. Returns nothing (rather
 * than failing the page) if the reviews table isn't there yet: test links read the
 * live database, which only gets the table when this goes live.
 */
export async function loadReviews(postIds: string[]): Promise<Record<string, ReviewView[]>> {
  const ids = postIds.filter((id) => !id.startsWith('sample-'))
  if (!ids.length) return {}
  try {
    const rows = await prisma.careerReview.findMany({
      where: { postId: { in: ids } }, orderBy: { createdAt: 'desc' }, take: 500,
      select: { id: true, postId: true, name: true, rating: true, body: true, createdAt: true },
    })
    const out: Record<string, ReviewView[]> = {}
    for (const r of rows) (out[r.postId] ??= []).push(view(r))
    return out
  } catch {
    return {}
  }
}

/** Put each post's reviews on it */
export async function withReviews<T extends { id: string }>(posts: T[]): Promise<(T & { reviews: ReviewView[] })[]> {
  const map = await loadReviews(posts.map((p) => p.id))
  return posts.map((p) => ({ ...p, reviews: map[p.id] ?? [] }))
}
