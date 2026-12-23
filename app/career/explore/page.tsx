import type { Metadata } from 'next'
import Link from 'next/link'
import { auth } from '@/auth'
import { loadPublicRecent, loadRailViewer } from '@/lib/career/server'
import { CareerShell } from '@/components/career/CareerShell'
import { ExploreRail, YouCard } from '@/components/career/CareerRails'
import { Avatar } from '@/components/career/WorkCard'
import TagGrid from '../tag/[tag]/TagGrid'
import { surveyPreviewOpen } from '@/lib/survey-preview'
import { SAMPLE_POSTS } from '@/lib/career/sample-posts'
import '@/components/career/career-glass.css'

export const metadata: Metadata = { title: 'Explore · My Career' }

// Explore, like Instagram's: trades to browse, a grid of the newest work (tap a
// photo to open the post) and the people behind it. The rest of Projxodus sits in
// the right column on computers and at the bottom on phones.
export default async function CareerExplorePage() {
  const session = await auth()
  const [viewer, found] = await Promise.all([loadRailViewer(session?.user?.id), loadPublicRecent().catch(() => [])])
  // test links only: made-up sample posts while the live site has none
  const recent = found.length === 0 && surveyPreviewOpen() ? (SAMPLE_POSTS as unknown as typeof found) : found
  const me = viewer ? { id: 'me', name: viewer.name, image: viewer.image, handle: viewer.handle } : null
  const people = [...new Map(recent.filter((p) => p.author).map((p) => [p.author!.id, p.author!])).values()].slice(0, 8)
  const tags = [...new Set(recent.flatMap((p) => p.trades))].slice(0, 14)
  const label = 'text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted-foreground)]'
  return (
    <CareerShell me={me} title="Explore" tab="explore" left={<YouCard viewer={viewer} />} right={<ExploreRail recent={[]} />}>
      <header className="cg-panel space-y-2 p-4 text-center">
        <p className={label}>Browse by trade</p>
        {tags.length > 0
          ? <p className="flex flex-wrap justify-center gap-1.5">{tags.map((t) => <Link key={t} href={`/career/tag/${t}`} prefetch={false} className="cg-btn cg-btn-sm !min-h-8 !px-2.5 !text-xs">#{t}</Link>)}</p>
          : <p className="text-sm text-[var(--muted-foreground)]">Trades show up here as people post their work.</p>}
      </header>
      <TagGrid posts={recent} emptyText="No public work yet. Be the first to post a job you're proud of." />
      {people.length > 0 && (
        <section className="cg-panel cg-panel-sm space-y-2 p-3">
          <p className={`${label} px-1 text-center`}>People and businesses posting</p>
          <ul className="flex flex-wrap justify-center gap-1.5 [&>li]:w-[calc(50%-.1875rem)]">
            {people.map((p) => (
              <li key={p.id}>
                <Link href={p.handle ? `/career/${p.handle}` : `/profile/${p.id}`} prefetch={false} className="cg-tint flex min-h-12 items-center gap-2 rounded-xl px-2.5 text-xs font-bold">
                  <Avatar p={p} size={28} /> <span className="truncate">{p.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </CareerShell>
  )
}
