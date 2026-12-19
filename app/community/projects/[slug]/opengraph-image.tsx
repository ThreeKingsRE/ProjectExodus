import { getPublicProject } from '@/lib/projects/get-public-project'
import { drawnCard, linkPreview } from '@/lib/link-previews/image'

// Hand-written (not by scripts/link-previews/write-image-routes.mjs): the picture is a real
// screenshot of the initiative page; until the screenshot job has captured a new initiative,
// it draws a card with the initiative's own name and tagline instead.
export const alt = 'A look at this initiative on Project Exodus'
export const size = { width: 1200, height: 630 }
// Fetch the newest screenshot at most every 6 hours
export const revalidate = 21600
// Drawn on first use, then cached, instead of one per initiative at build time
export async function generateStaticParams() {
  return []
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return linkPreview(`/community/projects/${slug}`, async () => {
    const project = await getPublicProject(slug).catch(() => null)
    return drawnCard({
      kicker: 'PROJECT EXODUS · COMMUNITY INITIATIVE',
      title: project?.name || 'Build something together.',
      subtitle: project?.tagline || project?.description || 'Discover community-led initiatives on Project Exodus.',
    })
  })
}
