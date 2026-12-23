import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { auth } from '@/auth'
import { incrementStockScore, STOCK_POINTS } from '@/lib/stockScore'

// POST /api/articles/[slug]/view - Count one view of an article.
// Sent by the article page from the browser after it loads (components/analytics/CountView),
// so reading an article (GET /api/articles/[slug]) never writes.
export async function POST(_request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    const session = await auth()
    const article = await prisma.article.findUnique({
      where: { slug },
      select: { id: true, status: true, authorId: true },
    })
    const userId = session?.user?.id
    if (!article || (article.status !== 'PUBLISHED' && userId !== article.authorId)) {
      return NextResponse.json({ success: false }, { status: 404 })
    }

    if (userId) {
      // Signed-in readers count once per article, and every fifth article read earns stock points
      const existingRead = await prisma.articleRead.findUnique({
        where: { userId_articleId: { userId, articleId: article.id } },
        select: { id: true },
      })
      if (!existingRead) {
        // skipDuplicates: a parallel second request (two tabs, a reload) that recorded the read
        // first is not an error, and the view is only counted by the request that inserted it
        const inserted = await prisma.articleRead.createMany({ data: [{ userId, articleId: article.id }], skipDuplicates: true })
        if (inserted.count === 0) return new NextResponse(null, { status: 204 })
        await prisma.article.update({ where: { id: article.id }, data: { views: { increment: 1 } } })
        const totalReads = await prisma.articleRead.count({ where: { userId } })
        if (totalReads % 5 === 0) {
          incrementStockScore(userId, STOCK_POINTS.ARTICLE_READS_PER_5).catch(() => {})
        }
      }
    } else {
      await prisma.article.update({ where: { id: article.id }, data: { views: { increment: 1 } } })
    }

    return new NextResponse(null, { status: 204 })
  } catch (error) {
    console.error('Error counting article view:', error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
