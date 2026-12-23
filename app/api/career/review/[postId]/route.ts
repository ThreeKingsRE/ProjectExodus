import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db/prisma'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { reviewKeyOk } from '@/lib/career/reviews'
import { parseReview } from '@/lib/career/review-shared'
import { careerChanged } from '@/lib/career/server'
import { surveyPreviewOpen } from '@/lib/survey-preview'
import { SAMPLE_POSTS } from '@/lib/career/sample-posts'

// POST /api/career/review/[postId] { k, name?, rating?, body } - a customer reviews a
// post from its QR code. No account: the key in the link is the permission, and each
// phone can leave a few reviews an hour.
export async function POST(request: NextRequest, { params }: { params: Promise<{ postId: string }> }) {
  const { postId } = await params
  const body = await request.json().catch(() => null) as Record<string, unknown> | null
  if (!body || !reviewKeyOk(postId, body.k)) return NextResponse.json({ success: false, error: 'This review link isn’t valid. Ask for the QR code again.' }, { status: 403 })
  // a field people never see: bots fill it in
  if (typeof body.website === 'string' && body.website.trim()) return NextResponse.json({ success: true, data: { saved: true } })
  const rl = await rateLimit(request, { id: 'career-review', limit: 6, windowSeconds: 3600 })
  if (!rl.success) return rateLimitResponse(rl.reset)
  const parsed = parseReview(body)
  if (!parsed.ok) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 })

  // test links: the sample posts take the review but keep nothing
  if (surveyPreviewOpen() && SAMPLE_POSTS.some((p) => p.id === postId)) {
    return NextResponse.json({ success: true, data: { saved: false } })
  }
  const post = await prisma.careerPost.findUnique({ where: { id: postId }, select: { id: true } })
  if (!post) return NextResponse.json({ success: false, error: 'This post was taken down.' }, { status: 404 })
  if ((await prisma.careerReview.count({ where: { postId } })) >= 200) {
    return NextResponse.json({ success: false, error: 'This post can’t take more reviews.' }, { status: 400 })
  }
  await prisma.careerReview.create({ data: { postId, ...parsed.data } })
  careerChanged()
  return NextResponse.json({ success: true, data: { saved: true } }, { status: 201 })
}
