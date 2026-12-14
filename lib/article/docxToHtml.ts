/**
 * Word (.docx) → article HTML, shared by the direct and the chunked
 * upload routes and by the Google Docs import.
 *
 * Images: mammoth inlines every picture as a base64 data URI by default.
 * A paper with a few figures then turns into several megabytes of HTML,
 * which breaks Vercel's 4.5MB response and request limits and the
 * article length limit. Each picture is uploaded to Cloudinary instead
 * and the HTML only carries its URL. If the upload fails, a small
 * picture stays inline and a large one is left out with a warning.
 */
import mammoth from 'mammoth'
import { v2 as cloudinary } from 'cloudinary'

const FIGURE_FOLDER = 'project-exodus/articles/figures'
const MAX_INLINE_IMAGE_BYTES = 300 * 1024

export interface DocxConversion {
  text: string
  html: string
  warnings: string[]
  imagesUploaded: number
  imagesDropped: number
}

export function cloudinaryConfigured(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  )
}

export async function uploadFigure(dataUri: string): Promise<string> {
  cloudinary.config({
    cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  })
  const options = { folder: FIGURE_FOLDER, resource_type: 'image' as const }
  try {
    // Never crop a figure: only shrink very large ones and let
    // Cloudinary pick the quality. The picture keeps its own format.
    const result = await cloudinary.uploader.upload(dataUri, {
      ...options,
      transformation: [{ width: 1600, crop: 'limit', quality: 'auto' }],
    })
    return result.secure_url
  } catch (err) {
    // If the account refuses the resize on upload, keep the picture as is
    console.warn('[figures] upload with resize failed, retrying plain:', (err as Error)?.message)
    const result = await cloudinary.uploader.upload(dataUri, options)
    return result.secure_url
  }
}

/** True when the buffer starts with the ZIP signature every .docx has. */
export function looksLikeDocx(buffer: Buffer): boolean {
  return buffer.length >= 4 && buffer[0] === 0x50 && buffer[1] === 0x4b && buffer[2] === 0x03 && buffer[3] === 0x04
}

export async function convertDocx(buffer: Buffer): Promise<DocxConversion> {
  let imagesUploaded = 0
  let imagesDropped = 0
  const canUpload = cloudinaryConfigured()

  const result = await mammoth.convertToHtml(
    { buffer },
    {
      convertImage: mammoth.images.imgElement(async (image) => {
        const base64 = await image.readAsBase64String()
        const contentType = image.contentType || 'image/png'
        const dataUri = `data:${contentType};base64,${base64}`
        const bytes = Math.floor((base64.length * 3) / 4)

        // Formats browsers can't show (EMF/WMF drawings from Word) are skipped
        const showable = /^image\/(png|jpe?g|gif|webp|bmp|svg\+xml)$/i.test(contentType)

        if (showable && canUpload && contentType !== 'image/svg+xml') {
          try {
            const src = await uploadFigure(dataUri)
            imagesUploaded++
            return { src }
          } catch (err) {
            console.warn('[docx] figure upload failed:', (err as Error)?.message)
          }
        }
        if (showable && contentType !== 'image/svg+xml' && bytes <= MAX_INLINE_IMAGE_BYTES) {
          return { src: dataUri }
        }
        imagesDropped++
        // An empty src is removed by the sanitizer; the alt text explains the gap
        return { src: '', alt: 'Figure could not be included' }
      }),
    }
  )

  const html = (result.value || '').replace(/<img [^>]*src=""[^>]*\/?>/g, '<p><em>[Figure not included]</em></p>')
  const textResult = await mammoth.extractRawText({ buffer })

  const warnings = result.messages
    .filter((m) => m.type === 'warning')
    .map((m) => m.message)
    .slice(0, 10)
  if (imagesDropped > 0) {
    warnings.unshift(
      `${imagesDropped} picture${imagesDropped === 1 ? '' : 's'} could not be included. You can add ${imagesDropped === 1 ? 'it' : 'them'} back in the editor.`
    )
  }

  return { text: textResult.value || '', html, warnings, imagesUploaded, imagesDropped }
}
