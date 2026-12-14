import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { CONTENT_LIMITS } from '@/lib/article/contentSecurity'
import { convertDocx, looksLikeDocx } from '@/lib/article/docxToHtml'
import { googleDocId } from '@/lib/article/googleDocs'

export const runtime = 'nodejs'
export const maxDuration = 120

const NOT_SHARED =
  'We couldn\'t open that Google Doc. In the doc, click Share and set General access to "Anyone with the link", then try again. Or use File → Download → Microsoft Word (.docx) and upload that file.'

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }

    const limited = await rateLimit(request, { id: `google-doc-import-${session.user.id}`, limit: 20, windowSeconds: 3600 })
    if (!limited.success) return rateLimitResponse(limited.reset)

    const body = await request.json().catch(() => ({}))
    const id = typeof body?.url === 'string' ? googleDocId(body.url) : null
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Paste the link to a Google Doc (it starts with https://docs.google.com/document/d/...).' },
        { status: 400 }
      )
    }

    // Only ever this fixed Google address, with the id checked above
    const exportUrl = `https://docs.google.com/document/d/${id}/export?format=docx`
    let res: Response
    try {
      res = await fetch(exportUrl, { redirect: 'follow', signal: AbortSignal.timeout(60_000) })
    } catch {
      return NextResponse.json(
        { success: false, error: 'We couldn\'t reach Google Docs just now. Please try again, or use File → Download → Microsoft Word (.docx) and upload that file.' },
        { status: 502 }
      )
    }
    if (!res.ok || !res.body) {
      return NextResponse.json({ success: false, error: NOT_SHARED }, { status: 400 })
    }

    const max = CONTENT_LIMITS.MAX_DOCX_FILE_SIZE
    const declared = Number(res.headers.get('content-length') || 0)
    if (declared > max) {
      return NextResponse.json(
        { success: false, error: `That Google Doc is too large to import (over ${max / (1024 * 1024)}MB as a Word file). Try removing some pictures.` },
        { status: 400 }
      )
    }

    // Read with a hard cap in case no length was declared
    const parts: Buffer[] = []
    let total = 0
    const reader = res.body.getReader()
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      total += value.byteLength
      if (total > max) {
        await reader.cancel().catch(() => {})
        return NextResponse.json(
          { success: false, error: `That Google Doc is too large to import (over ${max / (1024 * 1024)}MB as a Word file). Try removing some pictures.` },
          { status: 400 }
        )
      }
      parts.push(Buffer.from(value))
    }
    const buffer = Buffer.concat(parts)

    // A private doc comes back as Google's sign-in page, not a Word file
    if (!looksLikeDocx(buffer)) {
      return NextResponse.json({ success: false, error: NOT_SHARED }, { status: 400 })
    }

    const { text, html, warnings } = await convertDocx(buffer)
    if (!text.trim()) {
      return NextResponse.json({ success: false, error: 'That Google Doc looks empty.' }, { status: 400 })
    }

    return NextResponse.json({ success: true, data: { text, html, warnings } })
  } catch (error) {
    console.error('Google Doc import error:', error)
    return NextResponse.json(
      { success: false, error: 'Something went wrong importing that Google Doc. Try File → Download → Microsoft Word (.docx) and upload that file instead.' },
      { status: 500 }
    )
  }
}
