import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { CONTENT_LIMITS } from '@/lib/article/contentSecurity'
import { convertDocx, looksLikeDocx } from '@/lib/article/docxToHtml'
import { extractPdf, looksLikePdf } from '@/lib/article/pdfToText'

export const runtime = 'nodejs'
export const maxDuration = 300 // 5 minutes for processing large files

interface FinalizeRequest {
  uploadId: string
  fileName: string
  totalChunks: number
}

export async function POST(request: NextRequest) {
  let uploadId = ''
  let userId = ''

  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }
    userId = session.user.id

    const body: FinalizeRequest = await request.json()
    const { fileName, totalChunks } = body
    uploadId = body.uploadId

    if (!uploadId || !fileName || !totalChunks) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 })
    }
    if (!/^\d+-[a-z0-9]+$/.test(uploadId)) {
      uploadId = ''
      return NextResponse.json({ success: false, error: 'Invalid upload ID' }, { status: 400 })
    }

    const chunks: { index: number; data: Uint8Array }[] = await prisma.articleUploadChunk.findMany({
      where: { uploadId, userId },
      orderBy: { index: 'asc' },
      select: { index: true, data: true },
    })

    if (chunks.length === 0) {
      return NextResponse.json({ success: false, error: 'Upload not found or expired. Please try again.' }, { status: 404 })
    }
    if (chunks.length !== totalChunks || chunks.some((c, i) => c.index !== i)) {
      return NextResponse.json(
        { success: false, error: `Part of the file didn't arrive (got ${chunks.length} of ${totalChunks} pieces). Please try again.` },
        { status: 400 }
      )
    }

    const buffer = Buffer.concat(chunks.map((c) => Buffer.from(c.data)))
    const lowerName = fileName.toLowerCase()

    if (lowerName.endsWith('.pdf')) {
      if (buffer.length > CONTENT_LIMITS.MAX_PDF_FILE_SIZE) {
        return NextResponse.json({ success: false, error: `PDF is too large (max ${CONTENT_LIMITS.MAX_PDF_FILE_SIZE / (1024 * 1024)}MB)` }, { status: 400 })
      }
      if (!looksLikePdf(buffer)) {
        return NextResponse.json({ success: false, error: 'File does not appear to be a valid PDF' }, { status: 400 })
      }
      const { text, numPages, info, warnings } = await extractPdf(buffer)
      if (!text.trim()) {
        return NextResponse.json(
          { success: false, error: 'Could not extract text from this PDF. It looks like a scanned or image-only PDF. Try copying the text and pasting it instead.' },
          { status: 400 }
        )
      }
      return NextResponse.json({ success: true, data: { text, numPages, info, warnings } })
    }

    if (lowerName.endsWith('.docx')) {
      if (buffer.length > CONTENT_LIMITS.MAX_DOCX_FILE_SIZE) {
        return NextResponse.json({ success: false, error: `File is too large (max ${CONTENT_LIMITS.MAX_DOCX_FILE_SIZE / (1024 * 1024)}MB)` }, { status: 400 })
      }
      if (!looksLikeDocx(buffer)) {
        return NextResponse.json({ success: false, error: 'File does not appear to be a valid .docx document' }, { status: 400 })
      }
      const { text, html, warnings } = await convertDocx(buffer)
      if (!text.trim()) {
        return NextResponse.json(
          { success: false, error: 'Could not extract text from document. The file may be empty or corrupted. Try pasting content directly.' },
          { status: 400 }
        )
      }
      return NextResponse.json({ success: true, data: { text, html, warnings } })
    }

    return NextResponse.json(
      { success: false, error: 'Large uploads are supported for PDF and Word (.docx) files.' },
      { status: 400 }
    )
  } catch (error) {
    console.error('Finalize upload error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process the file. Please try again, or paste the text instead.' },
      { status: 500 }
    )
  } finally {
    if (uploadId && userId) {
      await prisma.articleUploadChunk.deleteMany({ where: { uploadId, userId } }).catch(() => {})
    }
  }
}
