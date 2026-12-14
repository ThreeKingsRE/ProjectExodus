import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { CONTENT_LIMITS } from '@/lib/article/contentSecurity'

// Large PDF / Word files arrive in pieces of ~3.5MB, because Vercel caps
// a request body at 4.5MB. Pieces are kept in the database (functions
// don't share a disk) until /api/articles/finalize-upload reads them.
export const runtime = 'nodejs'
export const maxDuration = 60

// A piece plus form overhead must stay under Vercel's 4.5MB request cap
const MAX_CHUNK_SIZE = 4 * 1024 * 1024
const ALLOWED_EXTENSIONS = ['.pdf', '.docx']

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }
    const userId = session.user.id

    const formData = await request.formData()
    const chunk = formData.get('chunk') as File | null
    const uploadId = formData.get('uploadId') as string
    const chunkIndexStr = formData.get('chunkIndex') as string
    const totalChunksStr = formData.get('totalChunks') as string
    const fileName = formData.get('fileName') as string

    if (!chunk || !uploadId || !chunkIndexStr || !totalChunksStr || !fileName) {
      return NextResponse.json({ success: false, error: 'Missing required fields' }, { status: 400 })
    }

    const chunkIndex = parseInt(chunkIndexStr, 10)
    const totalChunks = parseInt(totalChunksStr, 10)
    const maxChunks = Math.ceil(
      Math.max(CONTENT_LIMITS.MAX_PDF_FILE_SIZE, CONTENT_LIMITS.MAX_DOCX_FILE_SIZE) / CONTENT_LIMITS.UPLOAD_CHUNK_SIZE
    )
    if (
      isNaN(chunkIndex) || isNaN(totalChunks) || chunkIndex < 0 || totalChunks < 1 ||
      chunkIndex >= totalChunks || totalChunks > maxChunks
    ) {
      return NextResponse.json({ success: false, error: 'Invalid chunk parameters' }, { status: 400 })
    }

    if (!/^\d+-[a-z0-9]+$/.test(uploadId)) {
      return NextResponse.json({ success: false, error: 'Invalid upload ID' }, { status: 400 })
    }

    const lowerName = fileName.toLowerCase()
    if (!ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext))) {
      const friendly =
        lowerName.endsWith('.doc') ? 'Older .doc files aren\'t supported. Re-save as .docx, or paste the contents directly.' :
        lowerName.endsWith('.odt') ? 'OpenDocument (.odt) files aren\'t supported. Save as .docx or .pdf, or paste the contents directly.' :
        'Large uploads are supported for PDF and Word (.docx) files.'
      return NextResponse.json({ success: false, error: friendly }, { status: 400 })
    }

    if (chunk.size > MAX_CHUNK_SIZE) {
      return NextResponse.json({ success: false, error: 'Chunk too large' }, { status: 400 })
    }

    // Another user can't add to (or overwrite) someone else's upload
    const foreign = await prisma.articleUploadChunk.findFirst({
      where: { uploadId, NOT: { userId } },
      select: { id: true },
    })
    if (foreign) {
      return NextResponse.json({ success: false, error: 'Invalid upload ID' }, { status: 400 })
    }

    const data = Buffer.from(await chunk.arrayBuffer())
    await prisma.articleUploadChunk.upsert({
      where: { uploadId_index: { uploadId, index: chunkIndex } },
      create: { uploadId, userId, index: chunkIndex, total: totalChunks, fileName: fileName.slice(0, 255), data },
      update: { data, total: totalChunks },
    })

    // Housekeeping: pieces of uploads abandoned over a day ago
    if (chunkIndex === 0) {
      prisma.articleUploadChunk
        .deleteMany({ where: { createdAt: { lt: new Date(Date.now() - 24 * 60 * 60 * 1000) } } })
        .catch(() => {})
    }

    return NextResponse.json({ success: true, chunkIndex, received: true })
  } catch (error) {
    console.error('Chunk upload error:', error)
    return NextResponse.json({ success: false, error: 'Failed to upload chunk' }, { status: 500 })
  }
}
