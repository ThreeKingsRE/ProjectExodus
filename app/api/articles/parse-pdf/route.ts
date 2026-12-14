import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { CONTENT_LIMITS } from '@/lib/article/contentSecurity'
import { extractPdf } from '@/lib/article/pdfToText'

export const runtime = 'nodejs'
export const maxDuration = 120 // 2 minutes for large PDFs

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const formData = await request.formData()
    const file = formData.get('pdf') as File | null

    if (!file) {
      return NextResponse.json(
        { success: false, error: 'No PDF file provided' },
        { status: 400 }
      )
    }

    // Validate file type
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      return NextResponse.json(
        { success: false, error: 'File must be a PDF' },
        { status: 400 }
      )
    }

    // Validate file size
    if (file.size > CONTENT_LIMITS.MAX_PDF_FILE_SIZE) {
      return NextResponse.json(
        { success: false, error: `PDF is too large (max ${CONTENT_LIMITS.MAX_PDF_FILE_SIZE / (1024 * 1024)}MB)` },
        { status: 400 }
      )
    }

    // Read file into buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Validate PDF magic bytes (%PDF-)
    if (buffer.length < 5 || buffer.subarray(0, 5).toString('ascii') !== '%PDF-') {
      return NextResponse.json(
        { success: false, error: 'File does not appear to be a valid PDF' },
        { status: 400 }
      )
    }

    // Text plus the pictures in their places (lib/article/pdfToText.ts)
    const { text, numPages, info, warnings, extractionMode, footnoteCount, picturesPlaced } = await extractPdf(buffer)

    if (!text.trim()) {
      return NextResponse.json(
        { success: false, error: 'Could not extract text from this PDF. It looks like an image-only / scanned PDF — try copying the text you want to use and pasting it directly instead.' },
        { status: 400 }
      )
    }

    // Log fallbacks so Vercel logs show which PDFs hit the other paths
    if (extractionMode !== 'lineEnforce') {
      console.log(`[parse-pdf] Used fallback extraction (${extractionMode}) for ${file.name}`)
    }
    if (footnoteCount > 0 || picturesPlaced > 0) {
      console.log(`[parse-pdf] ${file.name}: ${footnoteCount} trailing footnotes, ${picturesPlaced} pictures`)
    }

    return NextResponse.json({
      success: true,
      data: {
        text,
        numPages,
        info,
        warnings,
      },
    })
  } catch (error) {
    console.error('PDF parse error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to parse PDF. Please try copying and pasting your content instead.' },
      { status: 500 }
    )
  }
}
