import type { Metadata } from 'next'
import { cache } from 'react'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import { placeBrief, listMeetings } from '@/lib/meetings/server'
import { MEMBER_FED } from '@/lib/meetings/known'
import { placeLabel, placeSubtitle, tzFor } from '@/lib/meetings/directory'
import PlaceView from '@/components/meetings/PlaceView'

type Props = { params: Promise<{ slug: string }> }

// Each place page is read-only and cached for a day. It is rebuilt sooner whenever that
// place's meetings change (calendar imports and member edits call revalidatePlace).
// Signed-in parts (the follow button, join links, member tools) load in the browser,
// so the page itself never reads the session. Calendar look-ups happen in the nightly
// import or when a member presses "Find it for me", never on a page view.
export const revalidate = 86400
export async function generateStaticParams() { return [] }

const getPlace = cache((slug: string) => prisma.jurisdiction.findUnique({ where: { slug } }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const j = await getPlace((await params).slug)
  if (!j) return { title: 'Meetings' }
  return { title: `${placeLabel(j)} meetings`, description: `Meeting schedule, agendas, minutes and recordings for ${placeLabel(j)}${j.stateName && j.kind !== 'STATE' ? `, ${j.stateName}` : ''}.` }
}

export default async function PlacePage({ params }: Props) {
  const j = await getPlace((await params).slug)
  if (!j) notFound()
  const now = Date.now()
  // The browser splits upcoming from past by its own clock, so a page cached in the
  // morning still files the afternoon's meetings correctly in the evening.
  const [upcoming, past, sources, children] = await Promise.all([
    listMeetings([j.id], new Date(now - 3 * 3600000), new Date(now + 400 * 86400000), false, { order: 'asc', take: 200 }),
    listMeetings([j.id], new Date(now - 3 * 365 * 86400000), new Date(now - 3 * 3600000), false, { order: 'desc', take: 200 }),
    prisma.meetingSource.findMany({ where: { jurisdictionId: j.id }, select: { id: true, kind: true, ref: true, lastFetchedAt: true, lastError: true }, orderBy: { createdAt: 'asc' } }),
    j.kind === 'STATE'
      ? prisma.jurisdiction.findMany({ where: { kind: 'COUNTY', state: j.state }, orderBy: { fullName: 'asc' }, take: 400 })
      : j.kind === 'COUNTY'
        ? prisma.jurisdiction.findMany({ where: { kind: { in: ['PLACE', 'TOWNSHIP'] }, countyKey: j.countyKey }, orderBy: { fullName: 'asc' }, take: 400 })
        : [],
  ])

  return (
    <PlaceView
      place={{ ...placeBrief(j), tz: tzFor(j.state), label: placeLabel(j), subtitle: placeSubtitle(j) }}
      upcoming={upcoming} past={past} renderedAt={now}
      sources={sources.map((s: { id: string; kind: string; ref: string; lastFetchedAt: Date | null; lastError: string | null }) => ({
        id: s.id, kind: s.kind, host: s.kind === 'ICS' ? (() => { try { return new URL(s.ref).hostname } catch { return s.ref } })() : `${s.ref}.legistar.com`,
        lastFetchedAt: s.lastFetchedAt?.toISOString() ?? null, error: s.lastError,
      }))}
      memberFed={MEMBER_FED[j.key] ?? null}
      childPlaces={children.map((c: Parameters<typeof placeBrief>[0]) => placeBrief(c))}
    />
  )
}
