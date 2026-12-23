import { NextRequest } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db/prisma'
import { reviewPath, reviewQrSvg } from '@/lib/career/reviews'
import { surveyPreviewOpen } from '@/lib/survey-preview'
import { SAMPLE_POSTS } from '@/lib/career/sample-posts'

// GET /api/career/review-qr/[postId] - the QR code a customer scans to review a post.
// Only the post's owner gets it, because the code carries the post's review key.
export async function GET(request: NextRequest, { params }: { params: Promise<{ postId: string }> }) {
  const { postId } = await params
  const sample = surveyPreviewOpen() && SAMPLE_POSTS.some((p) => p.id === postId)
  if (!sample) {
    const session = await auth()
    if (!session?.user?.id) return new Response('Sign in first', { status: 401, headers: { 'Cache-Control': 'no-store' } })
    const own = await prisma.careerPost.findFirst({ where: { id: postId, userId: session.user.id }, select: { id: true } })
    if (!own) return new Response('Post not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })
  }
  // ?as=link: the same review link as text, to send to a customer who isn't there
  if (request.nextUrl.searchParams.get('as') === 'link') {
    return Response.json({ success: true, data: { url: `${request.nextUrl.origin}${reviewPath(postId)}` } }, { headers: { 'Cache-Control': 'private, no-store' } })
  }
  return new Response(reviewQrSvg(request.nextUrl.origin, postId), {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Content-Disposition': 'inline; filename="review-qr.svg"',
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    },
  })
}
