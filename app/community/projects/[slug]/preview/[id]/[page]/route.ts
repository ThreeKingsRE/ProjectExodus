import { NextRequest, NextResponse } from 'next/server'
import { getPreviewItem, isPublicSlug, readPreviewPage, readPublicPreviewWorkbook } from '@/lib/projects/public-previews'

// Preview images and explicitly published workbooks require a public initiative.

export const runtime = 'nodejs'

const notFound = () => new NextResponse('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } })

export async function GET(_request: NextRequest, { params }: { params: Promise<{ slug: string; id: string; page: string }> }) {
  const { slug, id, page } = await params
  const match = /^(\d{1,3})\.jpg$/.exec(page)
  if ((!match && page !== 'download') || !(await isPublicSlug(slug))) return notFound()
  const item = await getPreviewItem(slug, id)
  if (!item) return notFound()
  if (page === 'download') {
    const workbook = await readPublicPreviewWorkbook(slug, item)
    if (!workbook) return notFound()
    return new NextResponse(new Uint8Array(workbook), {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': `attachment; filename="${item.id}.xlsx"`,
        'Cache-Control': 'no-store',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  }
  if (!match) return notFound()
  const body = await readPreviewPage(slug, item, Number(match[1]))
  if (!body) return notFound()
  return new NextResponse(new Uint8Array(body), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Content-Disposition': 'inline',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',   // a new deploy clears Vercel's cache, so a day is safe
      'X-Content-Type-Options': 'nosniff',
    },
  })
}
