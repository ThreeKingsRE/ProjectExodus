import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db/prisma'
import { careerChanged } from '@/lib/career/server'

// DELETE /api/career/posts/[id]/reviews/[reviewId] - the post's owner removes a review
export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string; reviewId: string }> }) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const { id, reviewId } = await params
  const res = await prisma.careerReview.deleteMany({ where: { id: reviewId, postId: id, post: { userId: session.user.id } } })
  if (!res.count) return NextResponse.json({ success: false, error: 'Not found.' }, { status: 404 })
  careerChanged()
  return NextResponse.json({ success: true })
}
