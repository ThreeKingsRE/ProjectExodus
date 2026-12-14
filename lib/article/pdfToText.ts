/**
 * PDF → article text, shared by the chunked upload finalize route and
 * the Google Docs import. Mirrors /api/articles/parse-pdf.
 */
import { reflowExtractedText, extractTrailingPdfFootnotes } from '@/lib/article/reflowText'

export function looksLikePdf(buffer: Buffer): boolean {
  return buffer.length >= 5 && buffer.subarray(0, 5).toString('ascii') === '%PDF-'
}

export async function extractPdf(buffer: Buffer): Promise<{
  text: string
  numPages: number
  info: Record<string, string>
}> {
  const { PDFParse } = await import('pdf-parse')
  const parser = new PDFParse({ data: buffer })
  try {
    // Aggressive line detection suits Word/LaTeX PDFs; the defaults
    // suit Chrome "Save as PDF" output.
    let textResult = await parser.getText({ lineEnforce: true, lineThreshold: 4.6, pageJoiner: '\n\n' })
    let extracted = textResult.text || ''
    if (!extracted.trim()) {
      textResult = await parser.getText({ pageJoiner: '\n\n' })
      extracted = textResult.text || ''
    }
    if (!extracted.trim()) {
      textResult = await parser.getText()
      extracted = textResult.text || ''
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

    return { text, numPages: textResult.total || 0, info }
  } finally {
    try {
      await parser.destroy()
    } catch {
      // ignore
    }
  }
}
