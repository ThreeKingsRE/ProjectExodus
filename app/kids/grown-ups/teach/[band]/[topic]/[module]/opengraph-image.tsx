// Link preview: written by scripts/link-previews/write-image-routes.mjs
import { linkPreview } from '@/lib/link-previews/image'

export const alt = 'A look at this page on Project Exodus'
export const size = { width: 1200, height: 630 }
// Fetch the newest screenshot at most every 6 hours
export const revalidate = 21600

// Drawn on first use, then cached, instead of one per page at build time
export async function generateStaticParams() {
  return []
}

export default async function Image({ params }: { params: Promise<{ band: string; topic: string; module: string }> }) {
  const p = await params
  return linkPreview(`/kids/grown-ups/teach/${p.band}/${p.topic}/${p.module}`)
}
