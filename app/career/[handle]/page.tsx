import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { auth } from '@/auth'
import { cache } from 'react'
import { loadPortfolio, loadPublicPortfolio, loadPublicRecent, loadRailViewer } from '@/lib/career/server'
import { CareerShell } from '@/components/career/CareerShell'
import { ExploreRail, YouCard } from '@/components/career/CareerRails'
import PortfolioView from './PortfolioView'
import { surveyPreviewOpen } from '@/lib/survey-preview'
import { samplePortfolio } from '@/lib/career/sample-posts'
import '@/components/career/career-glass.css'

// One load per request and viewer: a signed-out visit used to load the portfolio twice
// (metadata, then page). Signed-out visits read a 5-minute cache shared by everyone.
const getPortfolio = cache(async (handle: string, viewerId: string | null) => {
  const real = await (viewerId ? loadPortfolio(handle, viewerId) : loadPublicPortfolio(handle.toLowerCase()))
  // test links only: the made-up sample posters have pages too
  if (!real && surveyPreviewOpen()) return samplePortfolio(handle) as unknown as Awaited<ReturnType<typeof loadPortfolio>>
  return real
})

type Props = { params: Promise<{ handle: string }>; searchParams: Promise<{ tab?: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getPortfolio((await params).handle, null)
  if (!p) return { title: 'Portfolio not found' }
  const cover = p.work.find((w) => w.photos[0])?.photos[0]?.url
  return {
    title: `${p.person.name} · My Career`,
    description: p.profile.headline || p.profile.about?.slice(0, 160) || `${p.person.name}'s work portfolio on Project Exodus.`,
    openGraph: cover ? { images: [cover] } : undefined,
  }
}

export default async function CareerPortfolioPage({ params, searchParams }: Props) {
  const { handle } = await params
  const tab = (await searchParams).tab === 'tagged' ? 'tagged' : 'work'
  const session = await auth()
  const [data, viewer, recent] = await Promise.all([
    getPortfolio(handle, session?.user?.id ?? null),
    loadRailViewer(session?.user?.id),
    loadPublicRecent().catch(() => []),
  ])
  if (!data) notFound()
  return (
    <CareerShell me={viewer ? { id: 'me', name: viewer.name, image: viewer.image, handle: viewer.handle } : null} title={data.person.name} tab={data.isOwner ? 'mine' : null} left={<YouCard viewer={viewer} />} right={<ExploreRail recent={recent} />}>
      <PortfolioView data={data} tab={tab} />
      {!data.isOwner && <p className="pt-2 text-center text-xs text-[var(--muted-foreground)]">Proud of your work too? <Link href="/my/career" prefetch={false} className="font-semibold text-[var(--primary)] underline">Start your own portfolio</Link> or a page for your business. It&apos;s free.</p>}
    </CareerShell>
  )
}
