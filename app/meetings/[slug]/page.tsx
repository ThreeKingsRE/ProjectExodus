import type { Metadata } from 'next'
import { cache } from 'react'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import { placeBrief, listMeetings } from '@/lib/meetings/server'
import { placeLabel, placeSubtitle, tzFor } from '@/lib/meetings/directory'
import PlaceView from '@/components/meetings/PlaceView'

type Props = { params: Promise<{ slug: string }> }

// Each place page is read-only and cached. Its meetings only change when a member adds
// a meeting, a link or a note, and each of those rebuilds the page (revalidatePlace), so
// the cache can be kept for a week. Signed-in parts (the follow button, join links, the
// add-a-meeting form) load in the browser, so the page itself never reads the session.
export const revalidate = 604800
export async function generateStaticParams() { return [] }

type Place = NonNullable<Awaited<ReturnType<typeof getPlace>>>
const getPlace = cache((slug: string) => prisma.jurisdiction.findUnique({ where: { slug } }))

/**
 * The places inside a state or county that already have meetings, with how many each.
 * Only these are linked from the page: linking all ~39,000 places, most of them empty,
 * let crawlers render page after empty page. The full list still opens in the browser
 * ("Show all"), from an API route that robots.txt keeps crawlers out of.
 */
const getChildren = cache(async (j: Place) => {
  const none = { withMeetings: [] as (Place & { count: number })[], total: 0 }
  if (j.kind !== 'STATE' && j.kind !== 'COUNTY') return none
  const towns = { countyKey: j.countyKey, kind: { in: ['PLACE', 'TOWNSHIP'] as ('PLACE' | 'TOWNSHIP')[] } }
  const [groups, total] = await Promise.all([
    prisma.meeting.groupBy({ by: ['jurisdictionId'], where: { jurisdiction: j.kind === 'STATE' ? { state: j.state, kind: { in: ['COUNTY', 'PLACE', 'TOWNSHIP'] } } : towns }, _count: { _all: true } }),
    prisma.jurisdiction.count({ where: j.kind === 'STATE' ? { kind: 'COUNTY', state: j.state } : towns }),
  ])
  const counts = new Map<string, number>(groups.map((g: { jurisdictionId: string; _count: { _all: number } }) => [g.jurisdictionId, g._count._all]))
  if (!counts.size) return { ...none, total }
  if (j.kind === 'COUNTY') {
    const rows: Place[] = await prisma.jurisdiction.findMany({ where: { id: { in: [...counts.keys()] } }, orderBy: { fullName: 'asc' } })
    return { withMeetings: rows.map((r) => ({ ...r, count: counts.get(r.id) ?? 0 })), total }
  }
  // A state lists counties: each county counts its own meetings and its towns'
  const holders: { id: string; countyKey: string | null }[] = await prisma.jurisdiction.findMany({ where: { id: { in: [...counts.keys()] } }, select: { id: true, countyKey: true } })
  const byCounty = new Map<string, number>()
  for (const h of holders) if (h.countyKey) byCounty.set(h.countyKey, (byCounty.get(h.countyKey) ?? 0) + (counts.get(h.id) ?? 0))
  if (!byCounty.size) return { ...none, total }
  const counties: Place[] = await prisma.jurisdiction.findMany({ where: { kind: 'COUNTY', state: j.state, countyKey: { in: [...byCounty.keys()] } }, orderBy: { fullName: 'asc' } })
  return { withMeetings: counties.map((c) => ({ ...c, count: byCounty.get(c.countyKey ?? '') ?? 0 })), total }
})

const hasMeetings = cache(async (id: string) => !!(await prisma.meeting.findFirst({ where: { jurisdictionId: id }, select: { id: true } })))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const j = await getPlace((await params).slug)
  if (!j) return { title: 'Meetings' }
  // A page with nothing on it yet stays out of search results until a member adds a meeting
  const empty = !(await hasMeetings(j.id)) && !(await getChildren(j)).withMeetings.length
  return {
    title: `${placeLabel(j)} meetings`,
    description: `Meetings for ${placeLabel(j)}${j.stateName && j.kind !== 'STATE' ? `, ${j.stateName}` : ''}, added by Project Exodus members: when they are, how to join, and the agendas, minutes and recordings after.`,
    ...(empty ? { robots: { index: false, follow: true } } : {}),
  }
}

export default async function PlacePage({ params }: Props) {
  const j = await getPlace((await params).slug)
  if (!j) notFound()
  const now = Date.now()
  // The browser splits upcoming from past by its own clock, so a page cached in the
  // morning still files the afternoon's meetings correctly in the evening.
  const [upcoming, past, children] = await Promise.all([
    listMeetings([j.id], new Date(now - 3 * 3600000), new Date(now + 400 * 86400000), false, { order: 'asc', take: 200 }),
    listMeetings([j.id], new Date(now - 3 * 365 * 86400000), new Date(now - 3 * 3600000), false, { order: 'desc', take: 200 }),
    getChildren(j),
  ])

  return (
    <PlaceView
      place={{ ...placeBrief(j), tz: tzFor(j.state), label: placeLabel(j), subtitle: placeSubtitle(j) }}
      upcoming={upcoming} past={past} renderedAt={now}
      childPlaces={children.withMeetings.map((c) => ({ ...placeBrief(c), count: c.count }))}
      childTotal={children.total}
    />
  )
}
