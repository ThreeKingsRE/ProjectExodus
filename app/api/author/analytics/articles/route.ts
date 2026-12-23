import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { auth } from '@/auth'

type ArticleWithRelations = {
  id: string
  title: string
  slug: string
  status: string
  publishedAt: Date | null
  coverImage: string | null
  views: number
  readTime: number | null
  category: { id: string; name: string; slug: string } | null
  _count: {
    comments: number
    peerReviews: number
    readingProgress: number
  }
}

type ReadingStatsGroup = {
  articleId: string
  _count: { id: number }
  _sum: { timeSpent: number | null }
  _avg: { scrollProgress: number | null }
}

type CompletedReadsGroup = {
  articleId: string
  _count: { id: number }
}

type ReviewRatingsGroup = {
  articleId: string
  _avg: {
    rating: number | null
    clarity: number | null
    accuracy: number | null
    relevance: number | null
  }
}

// GET /api/author/analytics/articles - Get detailed analytics for all author's articles
export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { searchParams } = new URL(request.url)
    const sortBy = searchParams.get('sortBy') || 'views' // views, reads, reviews, date
    const sortOrder = searchParams.get('sortOrder') === 'asc' ? 'asc' : 'desc'
    const status = searchParams.get('status') // PUBLISHED, DRAFT, all
    const limit = Math.min(Math.max(parseInt(searchParams.get('limit') || '20') || 20, 1), 50)
    const offset = Math.max(parseInt(searchParams.get('offset') || '0') || 0, 0)

    // Build where clause
    const whereClause: any = { authorId: session.user.id }
    if (status && status !== 'all') {
      // Unknown values would make Prisma throw; ignore them instead
      if (['DRAFT', 'PUBLISHED', 'ARCHIVED'].includes(status)) whereClause.status = status
    }

    // Build order by
    let orderBy: any = {}
    switch (sortBy) {
      case 'reads':
        // Can't directly sort by read count, will sort after fetch
        orderBy = { views: 'desc' }
        break
      case 'reviews':
        orderBy = { peerReviews: { _count: sortOrder } }
        break
      case 'date':
        orderBy = { publishedAt: sortOrder }
        break
      default:
        orderBy = { views: sortOrder }
    }

    const articles = await prisma.article.findMany({
      where: whereClause,
      orderBy,
      take: limit,
      skip: offset,
      // Only the columns used below (not the article body)
      select: {
        id: true,
        title: true,
        slug: true,
        status: true,
        publishedAt: true,
        coverImage: true,
        views: true,
        readTime: true,
        category: { select: { id: true, name: true, slug: true } },
        _count: {
          select: {
            comments: true,
            peerReviews: true,
            readingProgress: true
          }
        }
      }
    })

    // Get reading progress stats for each article
    const articleIds = articles.map((a: ArticleWithRelations) => a.id)
    const readingStats = await prisma.articleReadingProgress.groupBy({
      by: ['articleId'],
      where: { articleId: { in: articleIds } },
      _count: { id: true },
      _sum: { timeSpent: true },
      _avg: { scrollProgress: true }
    })

    const completedReads = await prisma.articleReadingProgress.groupBy({
      by: ['articleId'],
      where: {
        articleId: { in: articleIds },
        completed: true
      },
      _count: { id: true }
    })

    // Get peer review ratings
    // Peer review ratings (top-level reviews only; replies carry no rating)
    const reviewRatings = await prisma.articlePeerReview.groupBy({
      by: ['articleId'],
      where: { articleId: { in: articleIds }, parentId: null },
      _avg: {
        rating: true,
        clarity: true,
        accuracy: true,
        relevance: true
      }
    })

    // Map stats to articles
    const statsMap = new Map<string, ReadingStatsGroup>(readingStats.map((s: ReadingStatsGroup) => [s.articleId, s]))
    const completedMap = new Map<string, number>(completedReads.map((s: CompletedReadsGroup) => [s.articleId, s._count.id]))
    const ratingsMap = new Map<string, { clarity: number | null; accuracy: number | null; relevance: number | null; overall: number | null }>(reviewRatings.map((r: ReviewRatingsGroup) => [r.articleId, {
      clarity: r._avg.clarity,
      accuracy: r._avg.accuracy,
      relevance: r._avg.relevance,
      overall: r._avg.rating
    }]))

    const articlesWithStats = articles.map((article: ArticleWithRelations) => {
      const stats = statsMap.get(article.id)
      const completed = completedMap.get(article.id) || 0
      const ratings = ratingsMap.get(article.id)

      return {
        id: article.id,
        title: article.title,
        slug: article.slug,
        status: article.status,
        publishedAt: article.publishedAt,
        coverImage: article.coverImage,
        category: article.category ? {
          id: article.category.id,
          name: article.category.name
        } : null,
        readTime: article.readTime,
        stats: {
          views: article.views,
          uniqueReaders: stats?._count?.id || 0,
          completedReads: completed,
          avgScrollProgress: stats?._avg?.scrollProgress || 0,
          totalTimeSpent: stats?._sum?.timeSpent || 0,
          avgTimeSpent: stats?._count?.id
            ? Math.round((stats._sum?.timeSpent || 0) / stats._count.id)
            : 0,
          comments: article._count.comments,
          reviews: article._count.peerReviews
        },
        ratings: ratings || null
      }
    })

    // Get total count
    const total = await prisma.article.count({ where: whereClause })

    return NextResponse.json({
      success: true,
      data: {
        articles: articlesWithStats,
        pagination: {
          total,
          limit,
          offset,
          hasMore: offset + limit < total
        }
      }
    })
  } catch (error) {
    console.error('Error fetching article analytics:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch article analytics' },
      { status: 500 }
    )
  }
}
