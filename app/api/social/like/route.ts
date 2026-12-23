import { NextResponse } from 'next/server'
import { findVisiblePost } from '@/lib/social/postAccess-server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { handlePrismaError } from '@/lib/utils/prisma-errors'
import { publicPostChanged } from '@/lib/projects/public-cache'

export async function POST(request: Request) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await request.json().catch(() => null)
    const postId = body?.postId

    if (typeof postId !== 'string' || !postId) {
      return NextResponse.json(
        { success: false, error: 'Post ID is required' },
        { status: 400 }
      )
    }

    // Only people who can see a post can like it
    if (!(await findVisiblePost(postId, session.user.id))) {
      return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 })
    }

    // Check if already liked
    const existingLike = await prisma.socialLike.findUnique({
      where: {
        postId_userId: {
          postId,
          userId: session.user.id
        }
      }
    })

    if (existingLike) {
      // Unlike (deleteMany: a parallel tap that removed it first is fine)
      await prisma.socialLike.deleteMany({
        where: { id: existingLike.id }
      })
      await publicPostChanged(postId)

      return NextResponse.json({
        success: true,
        liked: false,
        message: 'Post unliked'
      })
    } else {
      // Like (skipDuplicates: a parallel tap that liked it first is fine)
      await prisma.socialLike.createMany({
        data: [{
          postId,
          userId: session.user.id
        }],
        skipDuplicates: true
      })
      await publicPostChanged(postId)

      return NextResponse.json({
        success: true,
        liked: true,
        message: 'Post liked'
      })
    }
  } catch (error) {
    return handlePrismaError(error, 'toggle like')
  }
}
