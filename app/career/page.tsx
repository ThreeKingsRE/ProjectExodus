import type { Metadata } from 'next'
import { auth } from '@/auth'
import { loadPublicRecent, loadRailViewer, loadRecentCareer } from '@/lib/career/server'
import { CareerShell } from '@/components/career/CareerShell'
import { Composer, EmptyFeed, ExploreChips, ExploreRail, FeedList, JoinHero, PeopleRail, StoriesRow, TradeChips, YouCard, postersOf } from '@/components/career/CareerRails'
import { surveyPreviewOpen } from '@/lib/survey-preview'
import { SAMPLE_POSTS } from '@/lib/career/sample-posts'
import '@/components/career/career-glass.css'

export const metadata: Metadata = { title: 'Feed · My Career', description: 'The newest real-world work people and businesses are proud of, on Project Exodus.' }

// The careers feed, an Instagram and Facebook blend: a row of people posting
// across the top, then everyone's newest work as photo posts.
// Signed in: your circle comes first and a "What job did you finish?" box sits
// above the feed; members-only posts show too.
// Signed out: a welcome card explains it and offers Join and Sign in; visitors
// read a shared 5-minute cache.
export default async function CareerFeedPage() {
  const session = await auth()
  const uid = session?.user?.id ?? null
  const [viewer, recent, mine] = await Promise.all([
    loadRailViewer(uid),
    loadPublicRecent().catch(() => []),
    uid ? loadRecentCareer(uid, 20).catch(() => null) : Promise.resolve(null),
  ])
  // test links only: made-up posts so the design can be seen while the live site has none
  const sample = (mine ?? recent).length === 0 && surveyPreviewOpen()
  const posts = sample ? SAMPLE_POSTS : (mine ?? recent)
  const me = viewer ? { id: 'me', name: viewer.name, image: viewer.image, handle: viewer.handle } : null
  const people = postersOf(posts)
  return (
    <CareerShell me={me} title="Feed" tab="feed" left={<YouCard viewer={viewer} />}
      right={<><PeopleRail people={people} /><ExploreRail recent={recent} hideLatest /></>}>
      {sample && <p className="cg-panel cg-panel-sm px-4 py-2.5 text-center text-xs font-semibold">Test link: these are made-up sample posts so you can see the design. The live site shows real posts.</p>}
      {!me && <JoinHero />}
      <StoriesRow me={me} people={people} />
      {me && <Composer me={me} />}
      <FeedList posts={posts} signedIn={!!me} breaks={[<ExploreChips key="e" />, <TradeChips key="t" recent={recent} />]}
        empty={<EmptyFeed signedIn={!!me} />} />
    </CareerShell>
  )
}
