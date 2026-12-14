/**
 * Pictures inside a PDF → pictures in the article, in the same place.
 *
 * The essay text is still parsed (not stored as page images). Each
 * picture in the PDF is pulled out at its original resolution (shrunk
 * only past 1600px wide), uploaded to Cloudinary, and a marker line
 *
 *     [[Picture: https://res.cloudinary.com/...]]
 *
 * is put into the extracted text where the picture sat on the page:
 * after the text above it and before the text below it. The parser
 * (lib/article/contentParser.ts) turns each marker into a centered
 * <figure>, so the article reads like a news story: text, picture, text.
 *
 * Pictures that are decoration are skipped: tiny icons and bullets, a
 * logo repeated on every page, and a full-page background behind text.
 */
import { createHash } from 'crypto'

export const PICTURE_MARKER_PREFIX = '[[Picture: '
export const MAX_PDF_PICTURES = 60

const MIN_PIXELS = 64 // smaller than this (either side) is an icon or bullet
const MIN_POINTS = 40 // drawn smaller than this on the page (either side) too
const MAX_SOURCE_PIXELS = 40_000_000 // skip absurdly large images rather than run out of memory
const MAX_WIDTH = 1600
const REPEAT_LIMIT = 3 // the same picture on this many pages is a logo or header
const UPLOAD_CONCURRENCY = 4

type Matrix = [number, number, number, number, number, number]

interface PdfImage {
  width: number
  height: number
  kind: number
  data: Uint8Array
}

interface Candidate {
  pageNumber: number
  hash: string
  image: PdfImage
  /** Picture box on the page, top-down page coordinates */
  top: number
  bottom: number
  centerY: number
  coverage: number
  url?: string
}

export interface PdfFigureResult {
  /** Pictures put into the text */
  placed: number
  /** Real pictures that could not be included */
  dropped: number
  warnings: string[]
}

export type FigureUploader = (dataUri: string) => Promise<string>

function multiply(m1: Matrix, m2: Matrix): Matrix {
  return [
    m1[0] * m2[0] + m1[2] * m2[1],
    m1[1] * m2[0] + m1[3] * m2[1],
    m1[0] * m2[2] + m1[2] * m2[3],
    m1[1] * m2[2] + m1[3] * m2[3],
    m1[0] * m2[4] + m1[2] * m2[5] + m1[4],
    m1[1] * m2[4] + m1[3] * m2[5] + m1[5],
  ]
}

function apply(m: Matrix, x: number, y: number): [number, number] {
  return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]
}

function resolveObject(objs: any, name: string): Promise<any> {
  return new Promise((resolve) => {
    // Never wait forever on an object pdf.js doesn't deliver
    const timer = setTimeout(() => resolve(null), 10_000)
    try {
      objs.get(name, (data: any) => {
        clearTimeout(timer)
        resolve(data ?? null)
      })
    } catch {
      clearTimeout(timer)
      resolve(null)
    }
  })
}

function toBytes(raw: any): Uint8Array | null {
  if (!raw) return null
  if (raw instanceof Uint8Array) return raw
  if (raw instanceof Uint8ClampedArray) return new Uint8Array(raw.buffer, raw.byteOffset, raw.byteLength)
  if (ArrayBuffer.isView(raw)) return new Uint8Array(raw.buffer, raw.byteOffset, raw.byteLength)
  return null
}

function toPdfImage(obj: any): PdfImage | null {
  if (!obj || !obj.width || !obj.height) return null
  const data = toBytes(obj.data)
  if (!data || data.length === 0) return null
  return { width: obj.width, height: obj.height, kind: obj.kind, data }
}

function hashImage(img: PdfImage): string {
  const h = createHash('sha1')
  h.update(`${img.width}x${img.height}:${img.kind}:${img.data.length}:`)
  h.update(img.data.subarray(0, 65536))
  h.update(img.data.subarray(Math.max(0, img.data.length - 65536)))
  return h.digest('hex')
}

/** RGBA pixels for a pdf.js image (kinds: 1 = 1-bit gray, 2 = RGB, 3 = RGBA). */
function toRgba(img: PdfImage): Uint8ClampedArray {
  const { width, height, kind, data } = img
  const out = new Uint8ClampedArray(width * height * 4)
  if (kind === 3) {
    out.set(data.subarray(0, out.length))
  } else if (kind === 2) {
    for (let i = 0, j = 0; j < out.length && i + 2 < data.length; i += 3, j += 4) {
      out[j] = data[i]
      out[j + 1] = data[i + 1]
      out[j + 2] = data[i + 2]
      out[j + 3] = 255
    }
  } else {
    // 1 bit per pixel, rows padded to whole bytes
    const rowBytes = (width + 7) >> 3
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const bit = (data[y * rowBytes + (x >> 3)] >> (7 - (x & 7))) & 1
        const v = bit ? 255 : 0
        const j = (y * width + x) * 4
        out[j] = v
        out[j + 1] = v
        out[j + 2] = v
        out[j + 3] = 255
      }
    }
  }
  return out
}

/**
 * Encode as an image file on a white background (so transparent
 * diagrams stay readable in dark mode), shrunk to 1600px wide at most.
 */
function encode(canvasFactory: any, img: PdfImage): string {
  const src = canvasFactory.create(img.width, img.height)
  const imageData = src.context.createImageData(img.width, img.height)
  imageData.data.set(toRgba(img))
  src.context.putImageData(imageData, 0, 0)

  const scale = Math.min(1, MAX_WIDTH / img.width)
  const w = Math.max(1, Math.round(img.width * scale))
  const h = Math.max(1, Math.round(img.height * scale))
  const dst = canvasFactory.create(w, h)
  dst.context.fillStyle = '#ffffff'
  dst.context.fillRect(0, 0, w, h)
  dst.context.drawImage(src.canvas, 0, 0, w, h)

  // Small pictures (charts, diagrams) as PNG to keep lines sharp,
  // larger ones (photos) as JPEG to keep the upload small.
  const usePng = w * h <= 600_000
  const buffer: Buffer = usePng ? dst.canvas.toBuffer('image/png') : dst.canvas.toBuffer('image/jpeg', 90)
  try {
    canvasFactory.destroy?.(src)
    canvasFactory.destroy?.(dst)
  } catch {
    // ignore
  }
  return `data:image/${usePng ? 'png' : 'jpeg'};base64,${buffer.toString('base64')}`
}

async function collectPageImages(page: any, OPS: any, pageNumber: number): Promise<Candidate[]> {
  const viewport = page.getViewport({ scale: 1 })
  const pageArea = Math.abs(viewport.width * viewport.height) || 1
  const ops = await page.getOperatorList()
  const found: Candidate[] = []
  let ctm: Matrix = [1, 0, 0, 1, 0, 0]
  const stack: Matrix[] = []

  for (let i = 0; i < ops.fnArray.length; i++) {
    const fn = ops.fnArray[i]
    const args = ops.argsArray[i]
    if (fn === OPS.save) {
      stack.push(ctm)
    } else if (fn === OPS.restore) {
      ctm = stack.pop() ?? ctm
    } else if (fn === OPS.transform) {
      ctm = multiply(ctm, args as Matrix)
    } else if (fn === OPS.paintFormXObjectBegin) {
      stack.push(ctm)
      const matrix = args?.[0]
      if (Array.isArray(matrix) && matrix.length === 6) ctm = multiply(ctm, matrix as Matrix)
      else if (matrix && typeof matrix === 'object' && 'length' in matrix && matrix.length === 6) {
        ctm = multiply(ctm, Array.from(matrix as ArrayLike<number>) as Matrix)
      }
    } else if (fn === OPS.paintFormXObjectEnd) {
      ctm = stack.pop() ?? ctm
    } else if (fn === OPS.paintImageXObject || fn === OPS.paintInlineImageXObject) {
      let image: PdfImage | null = null
      const ref = args?.[0]
      if (typeof ref === 'string') {
        // Pictures used on several pages ("g_" ids) live in commonObjs
        const objs = ref.startsWith('g_') || page.commonObjs.has(ref) ? page.commonObjs : page.objs
        image = toPdfImage(await resolveObject(objs, ref))
      } else {
        image = toPdfImage(ref)
      }
      if (!image) continue

      // The image fills the unit square under the current transform
      const corners = [apply(ctm, 0, 0), apply(ctm, 1, 0), apply(ctm, 0, 1), apply(ctm, 1, 1)].map(([x, y]) =>
        viewport.convertToViewportPoint(x, y)
      )
      const xs = corners.map((c: number[]) => c[0])
      const ys = corners.map((c: number[]) => c[1])
      const left = Math.min(...xs)
      const right = Math.max(...xs)
      const top = Math.min(...ys)
      const bottom = Math.max(...ys)
      if (right - left < MIN_POINTS || bottom - top < MIN_POINTS) continue
      if (image.width < MIN_PIXELS || image.height < MIN_PIXELS) continue

      found.push({
        pageNumber,
        hash: hashImage(image),
        image,
        top,
        bottom,
        centerY: (top + bottom) / 2,
        coverage: ((right - left) * (bottom - top)) / pageArea,
      })
    }
  }
  return found
}

async function mapLimit<T>(items: T[], limit: number, fn: (item: T) => Promise<void>): Promise<void> {
  let next = 0
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const item = items[next++]
      await fn(item)
    }
  })
  await Promise.all(workers)
}

/**
 * Find the pictures in a loaded PDF, upload them, and make every later
 * getText() on this document carry a [[Picture: url]] marker where each
 * picture sits. Call before getText(); pages are cached by pdf.js, so the
 * markers appear in every pass.
 *
 * `pageTextLength` gives each page's text length from a plain pass, used
 * to tell a background picture (full page, with text on it) from a
 * scanned page or a full-page figure.
 */
export async function attachPdfFigures(
  doc: any,
  upload: FigureUploader | null,
  pageTextLength: Map<number, number>
): Promise<PdfFigureResult> {
  const pdfjs: any = await import('pdfjs-dist/legacy/build/pdf.mjs')
  const OPS = pdfjs.OPS
  const warnings: string[] = []

  let candidates: Candidate[] = []
  for (let n = 1; n <= doc.numPages; n++) {
    const page = await doc.getPage(n)
    try {
      const found = await collectPageImages(page, OPS, n)
      for (const c of found) {
        const textOnPage = pageTextLength.get(n) ?? 0
        if (c.coverage > 0.85 && textOnPage > 200) continue // background behind text
        if (c.image.width * c.image.height > MAX_SOURCE_PIXELS) continue
        candidates.push(c)
      }
    } catch (err) {
      console.warn(`[pdf-figures] page ${n}:`, (err as Error)?.message)
    }
  }

  // A picture repeated on many pages is a logo or header, not a figure.
  // The same picture twice on one page is kept once.
  const pagesPerHash = new Map<string, Set<number>>()
  for (const c of candidates) {
    if (!pagesPerHash.has(c.hash)) pagesPerHash.set(c.hash, new Set())
    pagesPerHash.get(c.hash)!.add(c.pageNumber)
  }
  const seen = new Set<string>()
  candidates = candidates.filter((c) => {
    if ((pagesPerHash.get(c.hash)?.size ?? 0) >= REPEAT_LIMIT) return false
    const key = `${c.pageNumber}:${c.hash}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })

  if (candidates.length === 0) return { placed: 0, dropped: 0, warnings }

  let dropped = 0
  if (candidates.length > MAX_PDF_PICTURES) {
    dropped += candidates.length - MAX_PDF_PICTURES
    candidates = candidates.slice(0, MAX_PDF_PICTURES)
  }

  if (!upload) {
    dropped += candidates.length
    candidates = []
  } else {
    const uploadedByHash = new Map<string, Promise<string | null>>()
    await mapLimit(candidates, UPLOAD_CONCURRENCY, async (c) => {
      let pending = uploadedByHash.get(c.hash)
      if (!pending) {
        pending = (async () => {
          try {
            const dataUri = encode(doc.canvasFactory, c.image)
            return await upload(dataUri)
          } catch (err) {
            console.warn('[pdf-figures] upload failed:', (err as Error)?.message)
            return null
          }
        })()
        uploadedByHash.set(c.hash, pending)
      }
      const url = await pending
      if (url && /^https:\/\/res\.cloudinary\.com\//.test(url)) c.url = url
    })
    dropped += candidates.filter((c) => !c.url).length
    candidates = candidates.filter((c) => c.url)
  }

  // Free the decoded pixels; only the URLs are needed from here
  for (const c of candidates) c.image = null as unknown as PdfImage

  if (dropped > 0) {
    warnings.push(
      `${dropped} picture${dropped === 1 ? '' : 's'} from the PDF could not be included. You can add ${dropped === 1 ? 'it' : 'them'} back in the editor.`
    )
  }

  // Put a marker into each page's text where its pictures sit
  const byPage = new Map<number, Candidate[]>()
  for (const c of candidates) {
    if (!byPage.has(c.pageNumber)) byPage.set(c.pageNumber, [])
    byPage.get(c.pageNumber)!.push(c)
  }
  for (const [pageNumber, figures] of byPage) {
    figures.sort((a, b) => a.top - b.top)
    const page = await doc.getPage(pageNumber)
    const viewport = page.getViewport({ scale: 1 })
    const original = page.getTextContent.bind(page)
    page.getTextContent = async (params?: unknown) => {
      const content = await original(params)
      return { ...content, items: insertMarkers(content.items, figures, viewport) }
    }
  }

  return { placed: candidates.length, dropped, warnings }
}

function insertMarkers(items: any[], figures: Candidate[], viewport: any): any[] {
  const out: any[] = []
  let f = 0
  let lastTransform: number[] | null = null

  const marker = (c: Candidate) => ({
    str: `\n\n${PICTURE_MARKER_PREFIX}${c.url}]]\n\n`,
    dir: 'ltr',
    width: 0,
    height: 0,
    // Same position as the text before it, so line detection adds nothing
    transform: lastTransform ? [...lastTransform] : [1, 0, 0, 1, 0, 0],
    fontName: '',
    hasEOL: false,
  })

  for (const item of items) {
    if (f < figures.length && item && typeof item.str === 'string' && item.str.trim() && Array.isArray(item.transform)) {
      const [, y] = viewport.convertToViewportPoint(item.transform[4], item.transform[5])
      // Text whose baseline is below the middle of the picture comes after it
      while (f < figures.length && y > figures[f].centerY) {
        out.push(marker(figures[f]))
        f++
      }
    }
    out.push(item)
    if (item && Array.isArray(item.transform)) lastTransform = item.transform
  }
  while (f < figures.length) {
    out.push(marker(figures[f]))
    f++
  }
  return out
}
