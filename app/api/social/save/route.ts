import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { findVisiblePost } from '@/lib/social/postAccess-server'

// POST /api/social/save { postId } toggles a private star on a discussion
export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const { postId } = await request.json().catch(() => ({}))
  if (typeof postId !== 'string' || !(await findVisiblePost(postId, session.user.id))) {
    return NextResponse.json({ success: false, error: 'Discussion not found' }, { status: 404 })
  }
  const key = { postId_userId: { postId, userId: session.user.id } }
  const existing = await prisma.discussionSave.findUnique({ where: key, select: { id: true } })
  // deleteMany / skipDuplicates: a parallel second tap that got there first is not an error
  if (existing) await prisma.discussionSave.deleteMany({ where: { postId, userId: session.user.id } })
  else await prisma.discussionSave.createMany({ data: [{ postId, userId: session.user.id }], skipDuplicates: true })
  return NextResponse.json({ success: true, saved: !existing })
}
