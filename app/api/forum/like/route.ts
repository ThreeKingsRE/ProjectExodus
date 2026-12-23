import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { auth } from '@/auth'
import { refreshForum } from '@/lib/forum/data'

// POST /api/forum/like - Toggle like on post or reply
export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized - Please sign in to like' },
        { status: 401 }
      )
    }

    const body = await request.json().catch(() => null)
    const type = body?.type
    const id = typeof body?.id === 'string' ? body.id : '' // type: 'post' or 'reply', id: postId or replyId

    if (!type || !id) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: type, id' },
        { status: 400 }
      )
    }

    let postIdForRefresh: string | undefined
    if (type === 'post') {
      postIdForRefresh = id
      // Check if already liked
      const existing = await prisma.postLike.findUnique({
        where: {
          userId_postId: {
            userId: session.user.id,
            postId: id,
          },
        },
      })

      if (existing) {
        // Unlike
        // deleteMany: a parallel second tap that removed it first is fine
        await prisma.postLike.deleteMany({
          where: {
            userId: session.user.id,
            postId: id,
          },
        })

        refreshForum(postIdForRefresh)
        return NextResponse.json({
          success: true,
          action: 'unliked',
        })
      } else {
        // Like
        // skipDuplicates: a parallel second tap that liked it first is fine
        await prisma.postLike.createMany({
          data: [{
            userId: session.user.id,
            postId: id,
          }],
          skipDuplicates: true,
        })

        refreshForum(postIdForRefresh)
        return NextResponse.json({
          success: true,
          action: 'liked',
        })
      }
    } else if (type === 'reply') {
      const reply = await prisma.forumReply.findUnique({ where: { id }, select: { postId: true } })
      if (!reply) {
        return NextResponse.json({ success: false, error: 'Reply not found' }, { status: 404 })
      }
      postIdForRefresh = reply.postId
      // Check if already liked
      const existing = await prisma.replyLike.findUnique({
        where: {
          userId_replyId: {
            userId: session.user.id,
            replyId: id,
          },
        },
      })

      if (existing) {
        // Unlike
        // deleteMany: a parallel second tap that removed it first is fine
        await prisma.replyLike.deleteMany({
          where: {
            userId: session.user.id,
            replyId: id,
          },
        })

        refreshForum(postIdForRefresh)
        return NextResponse.json({
          success: true,
          action: 'unliked',
        })
      } else {
        // Like
        // skipDuplicates: a parallel second tap that liked it first is fine
        await prisma.replyLike.createMany({
          data: [{
            userId: session.user.id,
            replyId: id,
          }],
          skipDuplicates: true,
        })

        refreshForum(postIdForRefresh)
        return NextResponse.json({
          success: true,
          action: 'liked',
        })
      }
    } else {
      return NextResponse.json(
        { success: false, error: 'Invalid type - must be "post" or "reply"' },
        { status: 400 }
      )
    }
  } catch (error) {
    console.error('Error toggling like:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to toggle like' },
      { status: 500 }
    )
  }
}
