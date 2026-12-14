/**
 * PDF → article text, shared by the direct upload route (parse-pdf) and
 * the chunked upload finalize route.
 *
 * Pictures in the PDF are uploaded to Cloudinary and kept in place as
 * [[Picture: url]] lines between paragraphs (see lib/article/pdfFigures.ts).
 */
import { reflowExtractedText, extractTrailingPdfFootnotes } from '@/lib/article/reflowText'
import { attachPdfFigures, type FigureUploader } from '@/lib/article/pdfFigures'
import { cloudinaryConfigured, uploadFigure } from '@/lib/article/docxToHtml'

export function looksLikePdf(buffer: Buffer): boolean {
  return buffer.length >= 5 && buffer.subarray(0, 5).toString('ascii') === '%PDF-'
}

export interface PdfExtraction {
  text: string
  numPages: number
  info: Record<string, string>
  warnings: string[]
  picturesPlaced: number
  extractionMode: 'lineEnforce' | 'default' | 'raw'
  footnoteCount: number
}

export interface ExtractPdfOptions {
  /** Defaults to Cloudinary when it is configured; null skips pictures. */
  uploadPicture?: FigureUploader | null
}

const MODES = [
  { name: 'lineEnforce' as const, params: { lineEnforce: true, lineThreshold: 4.6, pageJoiner: '\n\n' } },
  { name: 'default' as const, params: { pageJoiner: '\n\n' } },
  { name: 'raw' as const, params: {} },
]

export async function extractPdf(buffer: Buffer, options: ExtractPdfOptions = {}): Promise<PdfExtraction> {
  const { PDFParse } = await import('pdf-parse')
  const parser = new PDFParse({ data: buffer })
  try {
    // Aggressive line detection suits Word/LaTeX PDFs; the defaults
    // suit Chrome "Save as PDF" output.
    let mode = MODES[0]
    let textResult = await parser.getText(mode.params)
    for (const next of MODES.slice(1)) {
      if ((textResult.text || '').trim()) break
      mode = next
      textResult = await parser.getText(mode.params)
    }
    let extracted = textResult.text || ''
    const numPages = textResult.total || 0
    const warnings: string[] = []
    let picturesPlaced = 0

    // An image-only (scanned) PDF has no text to parse; the caller says so.
    if (extracted.trim()) {
      const upload =
        options.uploadPicture !== undefined ? options.uploadPicture : cloudinaryConfigured() ? uploadFigure : null
      try {
        const pageTextLength = new Map<number, number>()
        for (const page of textResult.pages || []) pageTextLength.set(page.num, (page.text || '').trim().length)
        // load() is private in the typings but returns the cached pdf.js document
        const doc = await (parser as unknown as { load(): Promise<unknown> }).load()
        const figures = await attachPdfFigures(doc, upload, pageTextLength)
        warnings.push(...figures.warnings)
        picturesPlaced = figures.placed
        if (figures.placed > 0) {
          // Same settings again; the pages now carry picture markers
          extracted = (await parser.getText(mode.params)).text || extracted
        }
      } catch (err) {
        console.warn('[pdf] pictures skipped:', (err as Error)?.message)
      }
    }

    if (picturesPlaced > 0) {
      // A caption line right under a picture ("Figure 2: ...") stays its
      // own paragraph instead of running into the text below it.
      extracted = extracted.replace(
        /(\[\[Picture: [^\]\s]+\]\]\n+)((?:Figure|Fig\.|Image|Photo|Photograph|Picture|Chart|Graph|Map|Diagram|Exhibit|Plate|Illustration|Source)\b[^\n]{0,200})\n(?!\n)/gi,
        '$1$2\n\n'
      )
    }

    const { body, footnotes } = extractTrailingPdfFootnotes(extracted)
    let text = reflowExtractedText(body)
    if (footnotes.length > 0) {
      text += '\n\n## Footnotes\n\n' + footnotes.join('\n\n')
    }

    const info: Record<string, string> = {}
    try {
      const rawInfo = (await parser.getInfo()).info || {}
      for (const field of ['Title', 'Author', 'Subject', 'Creator', 'Producer']) {
        if (rawInfo[field] && typeof rawInfo[field] === 'string') {
          info[field] = rawInfo[field].replace(/<[^>]*>/g, '').slice(0, 500)
        }
      }
    } catch {
      // Info is optional
    }

    return {
      text,
      numPages,
      info,
      warnings,
      picturesPlaced,
      extractionMode: mode.name,
      footnoteCount: footnotes.length,
    }
  } finally {
    try {
      await parser.destroy()
    } catch {
      // ignore
    }
  }
}
