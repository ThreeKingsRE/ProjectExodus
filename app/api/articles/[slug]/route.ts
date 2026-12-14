import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { revalidateArticle } from '@/lib/articles/revalidate'
import { auth } from '@/auth'
import { loadArticle, shapeArticle } from '@/lib/articles/load-article'
import { sanitizeHtml, isValidUrl, CONTENT_LIMITS } from '@/lib/article/contentSecurity'
import { deleteArticleContent } from '@/lib/article/contentStorage'

/** Strip HTML tags from plain-text fields */
function stripHtml(text: string): string {
  // Only real tags, so prose like "<5%" survives
  return text.replace(/<\/?[a-zA-Z!][^>]*>/g, '').trim()
}

// Type for peer review with like count
interface PeerReviewWithCount {
  id: string
  _count: { likes: number }
  [key: string]: any
}

type Params = {
  params: Promise<{
    slug: string
  }>
}

// GET /api/articles/[slug] - Get single article
export async function GET(
  request: NextRequest,
  { params }: Params
) {
  try {
    const { slug } = await params
    // Get the session up front — we need to know who's asking so we can
    // serve drafts to their author. The previous version hard-filtered on
    // status: PUBLISHED which 404'd a user trying to see their own draft.
    const session = await auth()

    const article = await loadArticle(slug)

    if (!article) {
      return NextResponse.json(
        { success: false, error: 'Article not found' },
        { status: 404 }
      )
    }

    // Access control: published articles are public. Anything else (DRAFT,
    // ARCHIVED, etc.) is only visible to the author.
    const isPublished = article.status === 'PUBLISHED'
    const isAuthor = session?.user?.id && session.user.id === article.authorId
    if (!isPublished && !isAuthor) {
      return NextResponse.json(
        { success: false, error: 'Article not found' },
        { status: 404 }
      )
    }

    // Views are counted by POST /api/articles/[slug]/view, which the page sends from the
    // browser, so this read never writes.

    // Get user's liked review IDs if logged in
    let userLikedReviewIds: Set<string> = new Set()
    if (session?.user?.id && article.peerReviews.length > 0) {
      const userLikes = await prisma.reviewLike.findMany({
        where: {
          reviewId: { in: article.peerReviews.map((r: PeerReviewWithCount) => r.id) },
          userId: session.user.id
        },
        select: { reviewId: true }
      })
      userLikedReviewIds = new Set(userLikes.map((l: { reviewId: string }) => l.reviewId))
    }

    const filteredArticle = await shapeArticle(article, userLikedReviewIds)

    return NextResponse.json({
      success: true,
      data: filteredArticle,
    })
  } catch (error) {
    console.error('Error fetching article:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch article' },
      { status: 500 }
    )
  }
}

// PUT /api/articles/[slug] - Update an article
export async function PUT(
  request: NextRequest,
  { params }: Params
) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { slug } = await params
    const body = await request.json()

    // Find article by slug or ID
    let article = await prisma.article.findUnique({
      where: { id: slug },
      select: { id: true, slug: true, authorId: true, contentPublicId: true }
    }).catch(() => null)

    if (!article) {
      article = await prisma.article.findUnique({
        where: { slug: slug },
        select: { id: true, slug: true, authorId: true, contentPublicId: true }
      })
    }

    if (!article) {
      return NextResponse.json(
        { success: false, error: 'Article not found' },
        { status: 404 }
      )
    }

    // Check ownership
    if (article.authorId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized - You can only edit your own articles' },
        { status: 403 }
      )
    }

    // Calculate read time if content changed
    let readTime = body.readTime
    if (body.content && !body.readTime) {
      const wordCount = body.content.split(/\s+/).length
      readTime = Math.max(1, Math.ceil(wordCount / 200))
    }

    // The full article always lives in the database. A saved edit used to
    // keep only its first 500 characters here and the rest in Cloudinary.
    let dbContent: string | undefined
    let dropCloudCopy = false

    if (body.content) {
      if (typeof body.content !== 'string' || body.content.length > CONTENT_LIMITS.MAX_CONTENT_LENGTH) {
        return NextResponse.json(
          { success: false, error: 'This article is too long to save. Try removing images or splitting it into parts.' },
          { status: 413 }
        )
      }
      dbContent = sanitizeHtml(body.content)
      dropCloudCopy = !!article.contentPublicId
    }

    const updatedArticle = await prisma.article.update({
      where: { id: article.id },
      data: {
        title: body.title ? stripHtml(body.title) : undefined,
        excerpt: body.excerpt ? stripHtml(body.excerpt) : undefined,
        content: dbContent,
        // An old cloud copy would now be out of date, so stop pointing at it
        ...(dbContent !== undefined ? { contentUrl: null, contentPublicId: null } : {}),
        coverImage: body.coverImage ? (isValidUrl(body.coverImage) ? body.coverImage : null) : undefined,
        readTime,
        status: body.status,
        publishedAt: body.status === 'PUBLISHED' && !body.publishedAt ? new Date() : undefined,
        seoTitle: body.seoTitle ? stripHtml(body.seoTitle) : undefined,
        seoDescription: body.seoDescription ? stripHtml(body.seoDescription) : undefined,
        // Editorial correction / editor's note. Always strip HTML —
        // this surfaces as a banner, not free-form rich text. Empty
        // string clears the note. The timestamp is set whenever the
        // note text changes (including being cleared).
        ...(body.correctionsNote !== undefined
          ? {
              correctionsNote: stripHtml(String(body.correctionsNote)).slice(0, 1500) || null,
              correctionsNoteAt: new Date(),
            }
          : {}),
      },
      include: {
        category: true,
        author: {
          select: {
            id: true,
            name: true,
            image: true,
            guardianArchetype: true,
          },
        },
      },
    })
    revalidateArticle(article.slug)

    if (dropCloudCopy && article.contentPublicId) {
      deleteArticleContent(article.contentPublicId).catch((err) => {
        console.warn('Failed to delete old cloud content:', err?.message)
      })
    }

    return NextResponse.json({
      success: true,
      data: updatedArticle,
    })
  } catch (error) {
    console.error('Error updating article:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update article' },
      { status: 500 }
    )
  }
}

// DELETE /api/articles/[slug] - Delete an article (accepts slug or ID)
export async function DELETE(
  request: NextRequest,
  { params }: Params
) {
  try {
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { slug } = await params

    // Try to find by ID first, then by slug
    let article = await prisma.article.findUnique({
      where: { id: slug },
      select: { id: true, authorId: true, contentPublicId: true }
    }).catch(() => null)

    if (!article) {
      article = await prisma.article.findUnique({
        where: { slug: slug },
        select: { id: true, authorId: true, contentPublicId: true }
      })
    }

    if (!article) {
      return NextResponse.json(
        { success: false, error: 'Article not found' },
        { status: 404 }
      )
    }

    if (article.authorId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized - You can only delete your own articles' },
        { status: 403 }
      )
    }

    // Delete cloud content if it exists
    if (article.contentPublicId) {
      deleteArticleContent(article.contentPublicId).catch((err) => {
        console.warn('Failed to delete cloud content:', err.message)
      })
    }

    // Delete the article
    await prisma.article.delete({
      where: { id: article.id }
    })
    revalidateArticle(article.slug)

    return NextResponse.json({
      success: true,
      message: 'Article deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting article:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete article' },
      { status: 500 }
    )
  }
}
