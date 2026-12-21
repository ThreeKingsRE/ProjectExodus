import type { Metadata } from 'next'
import Link from 'next/link'
import { auth } from '@/auth'
import { loadPublicRecent, loadRailViewer, loadRecentCareer } from '@/lib/career/server'
import { CareerShell } from '@/components/career/CareerShell'
import { ExploreChips, ExploreRail, FeedList, TradeChips, YouCard } from '@/components/career/CareerRails'
import '@/components/career/career-glass.css'

export const metadata: Metadata = { title: 'Feed · My Career', description: 'The newest real-world work people and businesses are proud of, on Project Exodus.' }

// The careers feed: everyone's newest work. Signed-out visitors read a shared
// 5-minute cache; members also see members-only posts.
export default async function CareerFeedPage() {
  const session = await auth()
  const uid = session?.user?.id ?? null
  const [viewer, recent, mine] = await Promise.all([
    loadRailViewer(uid),
    loadPublicRecent().catch(() => []),
    uid ? loadRecentCareer(uid, 20).catch(() => null) : Promise.resolve(null),
  ])
  const posts = mine ?? recent
  const me = viewer ? { id: 'me', name: viewer.name, image: viewer.image, handle: viewer.handle } : null
  return (
    <CareerShell me={me} title="Feed" tab="feed" left={<YouCard viewer={viewer} />} right={<ExploreRail recent={recent} />}>
      <Link href="/my/career?post=1" prefetch={false} className="cg-panel flex items-center gap-3 p-3 text-sm text-[var(--muted-foreground)]">
        <span className="cg-orb h-10 w-10 shrink-0 text-base font-black">+</span>
        <span className="flex-1">Snap a job you’re proud of…</span>
        <span className="cg-btn cg-btn-sm cg-go">Post</span>
      </Link>
      <FeedList posts={posts} breaks={[<ExploreChips key="e" />, <TradeChips key="t" recent={recent} />]}
        empty={<p className="cg-panel px-4 py-12 text-center text-sm text-[var(--muted-foreground)]">No work posted yet. Your first job can start the feed.</p>} />
    </CareerShell>
  )
}
