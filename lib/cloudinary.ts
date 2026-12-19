import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})

export { cloudinary }

// Article and project covers are cropped to 16:9. Work photos keep their shape
// (a tall phone photo stays tall); logos are kept small and square-friendly.
const TRANSFORMS: Record<string, object[]> = {
  career: [{ width: 1600, height: 1600, crop: 'limit', quality: 'auto' }],
  'career-logos': [{ width: 400, height: 400, crop: 'limit', quality: 'auto' }],
}

export async function uploadImage(
  file: string,
  folder: string = 'articles'
): Promise<{ url: string; publicId: string }> {
  try {
    const result = await cloudinary.uploader.upload(file, {
      folder: `project-exodus/${folder}`,
      resource_type: 'image',
      transformation: TRANSFORMS[folder] ?? [
        { width: 1200, height: 675, crop: 'fill', quality: 'auto' },
      ],
    })

    return {
      url: result.secure_url,
      publicId: result.public_id,
    }
  } catch (error) {
    console.error('Cloudinary upload error:', error)
    throw new Error('Failed to upload image')
  }
}

export async function deleteImage(publicId: string): Promise<void> {
  try {
    await cloudinary.uploader.destroy(publicId)
  } catch (error) {
    console.error('Cloudinary delete error:', error)
    throw new Error('Failed to delete image')
  }
}
