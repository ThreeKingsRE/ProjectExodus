import type { Metadata } from 'next'
import Link from 'next/link'
import { auth } from '@/auth'
import { normalizeTag } from '@/lib/career/career'
import { loadPublicRecent, loadRailViewer, loadTag } from '@/lib/career/server'
import { CareerShell } from '@/components/career/CareerShell'
import { ExploreRail, YouCard } from '@/components/career/CareerRails'
import TagGrid from './TagGrid'
import { surveyPreviewOpen } from '@/lib/survey-preview'
import { sampleTag } from '@/lib/career/sample-posts'
import '@/components/career/career-glass.css'

type Props = { params: Promise<{ tag: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tag = normalizeTag(decodeURIComponent((await params).tag))
  return { title: `#${tag} · My Career`, description: `Real world #${tag} work people are proud of, on Project Exodus.` }
}

export default async function TagPage({ params }: Props) {
  const tag = normalizeTag(decodeURIComponent((await params).tag))
  const session = await auth()
  const [found, viewer, recent] = await Promise.all([
    tag ? loadTag(tag, session?.user?.id) : Promise.resolve([]),
    loadRailViewer(session?.user?.id),
    loadPublicRecent().catch(() => []),
  ])
  // test links only: show the sample posts with this tag while the live site has none
  const posts = found.length === 0 && surveyPreviewOpen() ? (sampleTag(tag) as unknown as typeof found) : found
  return (
    <CareerShell me={viewer ? { id: 'me', name: viewer.name, image: viewer.image, handle: viewer.handle } : null} title={`#${tag}`} tab="explore" left={<YouCard viewer={viewer} />} right={<ExploreRail recent={recent} />}>
        <header className="cg-panel p-4 text-center sm:p-5">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--primary)] sm:text-xs">My Career</p>
          <h1 style={{ fontSize: 'clamp(1.35rem, 4vw, 1.9rem)', lineHeight: 1.2 }} className="font-black">#{tag}</h1>
          <p className="text-xs text-[var(--muted-foreground)] sm:text-sm">{posts.length} {posts.length === 1 ? 'post' : 'posts'} of work people are proud of.</p>
        </header>
        <TagGrid posts={posts} />
        <p className="text-center text-xs text-[var(--muted-foreground)]"><Link href="/my/career" className="font-semibold text-[var(--primary)] underline">Post your own work</Link></p>
    </CareerShell>
  )
}
