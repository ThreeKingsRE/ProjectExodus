import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// POST /api/products/[slug]/view - Count one view of a product.
// Sent by the product page from the browser after it loads (components/analytics/CountView),
// so the cached product page and GET /api/products/[slug] never write.
export async function POST(_request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params
    const { count } = await prisma.product.updateMany({
      where: { slug, status: 'PUBLISHED' },
      data: { viewCount: { increment: 1 } },
    })
    return count ? new NextResponse(null, { status: 204 }) : NextResponse.json({ success: false }, { status: 404 })
  } catch (error) {
    console.error('Error counting product view:', error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
