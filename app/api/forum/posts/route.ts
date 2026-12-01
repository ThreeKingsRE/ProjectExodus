import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { auth } from '@/auth'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { incrementStockScore, STOCK_POINTS } from '@/lib/stockScore'
import { refreshForum } from '@/lib/forum/data'

const MAX_TITLE = 200
const MAX_CONTENT = 20_000

// POST /api/forum/posts - Create new forum post
export async function POST(request: NextRequest) {
  try {
    // Rate limiting: 10 posts per minute
    const rateLimitResult = await rateLimit(request, {
      id: 'forum-posts',
      limit: 10,
      windowSeconds: 60,
    })

    if (!rateLimitResult.success) {
      return rateLimitResponse(rateLimitResult.reset)
    }

    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized - Please sign in to create posts' },
        { status: 401 }
      )
    }

    const body = await request.json().catch(() => null)
    const title = typeof body?.title === 'string' ? body.title.trim() : ''
    const content = typeof body?.content === 'string' ? body.content.trim() : ''
    const categoryId = typeof body?.categoryId === 'string' ? body.categoryId : ''

    if (!title || !content || !categoryId) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: title, content, categoryId' },
        { status: 400 }
      )
    }
    if (title.length > MAX_TITLE || content.length > MAX_CONTENT) {
      return NextResponse.json(
        { success: false, error: `Title must be under ${MAX_TITLE} characters and the post under ${MAX_CONTENT}` },
        { status: 400 }
      )
    }

    const category = await prisma.forumCategory.findUnique({
      where: { id: categoryId },
      select: { id: true, slug: true },
    })
    if (!category) {
      return NextResponse.json(
        { success: false, error: 'Category not found' },
        { status: 404 }
      )
    }

    const baseSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .substring(0, 60)
    const slug = `${baseSlug || 'post'}-${Date.now()}`

    const post = await prisma.forumPost.create({
      data: {
        title,
        slug,
        content,
        categoryId: category.id,
        userId: session.user.id,
      },
      select: { id: true, categoryId: true },
    })

    incrementStockScore(session.user.id, STOCK_POINTS.FORUM_POST).catch(() => {})
    refreshForum()

    return NextResponse.json({ success: true, data: { ...post, categorySlug: category.slug } })
  } catch (error) {
    console.error('Error creating forum post:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create forum post' },
      { status: 500 }
    )
  }
}
