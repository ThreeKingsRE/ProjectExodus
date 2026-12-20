import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { uploadImage } from '@/lib/cloudinary'
import { safeGet } from '@/lib/career/site-reader'

const TYPES: Record<string, string> = { 'image/png': 'png', 'image/jpeg': 'jpeg', 'image/jpg': 'jpeg', 'image/webp': 'webp', 'image/gif': 'gif', 'image/x-icon': 'x-icon', 'image/vnd.microsoft.icon': 'x-icon' }

// POST /api/career/logo { url } - copy a logo found on the member's own website to
// our image host (small, no SVG), so the profile never loads images from other sites.
// A logo from the phone goes through /api/upload with folder "career-logos" instead.
export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const rl = await rateLimit(request, { id: `career-logo-${session.user.id}`, limit: 20, windowSeconds: 3600 })
  if (!rl.success) return rateLimitResponse(rl.reset)
  const { url } = await request.json().catch(() => ({}))
  if (typeof url !== 'string' || !url.startsWith('https://') || url.length > 600) {
    return NextResponse.json({ success: false, error: 'That logo address does not look right.' }, { status: 400 })
  }
  try {
    const img = await safeGet(url, { maxBytes: 3_000_000, accept: 'image/png,image/jpeg,image/webp,image/gif,image/x-icon' })
    const type = img.type.split(';')[0].trim().toLowerCase()
    if (!TYPES[type] || img.body.length < 100 || img.body.length >= 3_000_000) throw new Error('not an image')
    const uploaded = await uploadImage(`data:image/${TYPES[type]};base64,${img.body.toString('base64')}`, 'career-logos')
    return NextResponse.json({ success: true, data: { url: uploaded.url } })
  } catch {
    return NextResponse.json({ success: false, error: 'We couldn’t copy that logo. Upload it from your phone instead.' }, { status: 422 })
  }
}
