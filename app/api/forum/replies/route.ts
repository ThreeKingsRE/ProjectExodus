import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { auth } from '@/auth'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { refreshForum } from '@/lib/forum/data'

const MAX_CONTENT = 10_000

// POST /api/forum/replies - Create new forum reply
export async function POST(request: NextRequest) {
  try {
    const rateLimitResult = await rateLimit(request, {
      id: 'forum-replies',
      limit: 20,
      windowSeconds: 60,
    })
    if (!rateLimitResult.success) {
      return rateLimitResponse(rateLimitResult.reset)
    }

    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized - Please sign in to reply' },
        { status: 401 }
      )
    }

    const body = await request.json().catch(() => null)
    const content = typeof body?.content === 'string' ? body.content.trim() : ''
    const postId = typeof body?.postId === 'string' ? body.postId : ''
    const parentId = typeof body?.parentId === 'string' ? body.parentId : null

    if (!content || !postId) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: content, postId' },
        { status: 400 }
      )
    }
    if (content.length > MAX_CONTENT) {
      return NextResponse.json(
        { success: false, error: `Replies must be under ${MAX_CONTENT} characters` },
        { status: 400 }
      )
    }

    const post = await prisma.forumPost.findUnique({
      where: { id: postId },
      select: { id: true, locked: true },
    })
    if (!post) {
      return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 })
    }
    if (post.locked) {
      return NextResponse.json({ success: false, error: 'This round table is closed to replies' }, { status: 403 })
    }
    if (parentId) {
      const parent = await prisma.forumReply.findUnique({ where: { id: parentId }, select: { postId: true } })
      if (!parent || parent.postId !== postId) {
        return NextResponse.json({ success: false, error: 'Reply not found' }, { status: 404 })
      }
    }

    const reply = await prisma.forumReply.create({
      data: { content, postId, userId: session.user.id, parentId },
      select: { id: true },
    })

    refreshForum(postId)

    return NextResponse.json({ success: true, data: reply })
  } catch (error) {
    console.error('Error creating forum reply:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create forum reply' },
      { status: 500 }
    )
  }
}
