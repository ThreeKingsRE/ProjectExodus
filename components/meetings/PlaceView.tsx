'use client'

// One place's meetings: what's coming up, and what happened (with the minutes,
// agendas and recordings). Every meeting here was added by a member; nothing is
// read from other websites. Members can follow the place and add meetings.
//
// The page arrives from the cache, the same for everyone. What depends on the
// visitor (signed in or not, the follow button, join links, member tools) is
// filled in here after it loads.

import { useEffect, useMemo, useState } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { BackLink } from '@/components/navigation/BackLink'
import { SignInLink } from '@/components/auth/SignInLink'
import { useRouter } from 'next/navigation'
import { Check, MapPin, Plus } from 'lucide-react'
import type { MeetingView, PlaceBrief } from '@/lib/meetings/server'
import { MeetingRow } from './MeetingRow'
import { AddMeeting } from './PlaceTools'

const RECENT = 3 * 3600000 // a meeting counts as upcoming until 3 hours after it starts

export default function PlaceView({ place, upcoming: cachedUpcoming, past: cachedPast, renderedAt, childPlaces, childTotal }: {
  place: PlaceBrief & { tz: string }; upcoming: MeetingView[]; past: MeetingView[]; renderedAt: number; childPlaces: (PlaceBrief & { count: number })[]; childTotal: number
}) {
  const router = useRouter()
  const { status } = useSession()
  const signedIn = status === 'authenticated'
  // Start from the time the page was built (so the first paint matches the server), then use the visitor's clock
  const [now, setNow] = useState(renderedAt)
  useEffect(() => setNow(Date.now()), [])
  const [following, setFollowing] = useState(false)
  const [joins, setJoins] = useState<Record<string, string>>({})
  useEffect(() => {
    if (!signedIn) return
    let live = true
    fetch(`/api/meetings/follow?slug=${encodeURIComponent(place.slug)}`).then((r) => r.json()).then((j) => {
      if (live && j.success) { setFollowing(!!j.following); setJoins(j.joins ?? {}) }
    }).catch(() => {})
    return () => { live = false }
  }, [signedIn, place.slug])

  const { upcoming, past } = useMemo(() => {
    const all = [...cachedUpcoming, ...cachedPast].map((m) => (joins[m.id] ? { ...m, joinUrl: joins[m.id] } : m))
    const cut = now - RECENT
    return {
      upcoming: all.filter((m) => +new Date(m.startsAt) >= cut).sort((a, b) => +new Date(a.startsAt) - +new Date(b.startsAt)),
      past: all.filter((m) => +new Date(m.startsAt) < cut).sort((a, b) => +new Date(b.startsAt) - +new Date(a.startsAt)),
    }
  }, [cachedUpcoming, cachedPast, joins, now])
  const [tab, setTab] = useState<'upcoming' | 'past'>(cachedUpcoming.length || !cachedPast.length ? 'upcoming' : 'past')
  const [note, setNote] = useState<string | null>(null)
  const list = tab === 'upcoming' ? upcoming : past
  const refresh = () => router.refresh()
  // The full list of places inside (most have no meetings yet) loads only when asked for,
  // so crawlers don't follow tens of thousands of empty pages
  const [allChildren, setAllChildren] = useState<PlaceBrief[] | null>(null)
  const [loadingAll, setLoadingAll] = useState(false)
  const showAll = async () => {
    setLoadingAll(true)
    const j = await fetch(`/api/meetings/places?within=${encodeURIComponent(place.slug)}`).then((r) => r.json()).catch(() => null)
    setLoadingAll(false)
    if (j?.success) setAllChildren(j.data)
  }
  const local = place.kind !== 'STATE' && place.kind !== 'FEDERAL'

  const toggleFollow = async () => {
    if (status === 'loading') return
    if (!signedIn) { setNote('Sign in to add this place to your calendar.'); return }
    const res = await fetch('/api/meetings/follow', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug: place.slug, follow: !following }) })
    const j = await res.json(); if (j.success) setFollowing(j.following); else setNote(j.error)
  }

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="mx-auto space-y-4 px-3 py-4 sm:px-6 sm:py-8" style={{ maxWidth: '48rem' }}>
        <BackLink href="/meetings" className="text-xs font-semibold text-[var(--primary)]">← Back</BackLink>
        <header>
          <h1 style={{ fontSize: 'clamp(1.4rem, 5.5vw, 2.1rem)', lineHeight: 1.15 }} className="flex items-center gap-2 font-black"><MapPin className="h-6 w-6 shrink-0 text-[var(--primary)]" aria-hidden />{place.label}</h1>
          <p className="mt-0.5 text-sm text-[var(--muted-foreground)]">{place.subtitle}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={toggleFollow} aria-pressed={following} style={following ? undefined : { color: 'var(--primary-foreground)' }}
              className={`no-min-size inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-bold ${following ? 'bg-[var(--muted)] text-[var(--foreground)]' : 'bg-[var(--primary)]'}`}>
              {following ? <><Check className="h-4 w-4" aria-hidden />On my calendar</> : <><Plus className="h-4 w-4" aria-hidden />Add to my calendar</>}
            </button>
          </div>
          {note && <p role="status" className="mt-2 text-xs">{note} {!signedIn && <SignInLink callbackUrl={`/meetings/${place.slug}`} className="font-semibold text-[var(--primary)] underline">Sign in</SignInLink>}</p>}
        </header>

        <div role="tablist" className="flex rounded-full border border-[var(--border)] bg-[var(--card)] p-1">
          {([['upcoming', `Upcoming · ${upcoming.length}`], ['past', `Past · ${past.length}`]] as const).map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
              className={`no-min-size h-9 flex-1 rounded-full text-[13px] font-bold ${tab === id ? 'bg-[var(--primary)] text-[var(--primary-foreground)]' : 'text-[var(--muted-foreground)]'}`}>{label}</button>
          ))}
        </div>

        <p className="text-xs text-[var(--muted-foreground)]">Meetings on Projxodus come from members, who add them from the schedules and notices {place.label} posts. Each one you add shows up for everyone who follows {place.label}, in their calendar and their reminders.</p>

        {list.length > 0
          ? <ul className="space-y-2">{list.map((m) => <MeetingRow key={m.id} m={m} signedIn={signedIn} />)}</ul>
          : (
            <div className="rounded-2xl border border-dashed border-[var(--border)] p-6 text-center">
              <p className="font-semibold">{tab === 'upcoming' ? 'No upcoming meetings listed yet.' : 'No past meetings on record yet.'}</p>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">{local
                ? <>Know when {place.label} meets? Add the next meeting, or the posted schedule (like “2nd Wednesday at 6 PM”). It takes a few minutes, and everyone following {place.label} gets it.</>
                : <>Add a meeting you know about, or open a county or town below.</>}</p>
            </div>
          )}

        {signedIn
          ? <AddMeeting slug={place.slug} tz={place.tz} onAdded={refresh} />
          : <p className="text-xs text-[var(--muted-foreground)]"><SignInLink callbackUrl={`/meetings/${place.slug}`} className="font-semibold text-[var(--primary)] underline">Sign in</SignInLink> to add meetings or leave notes.</p>}

        {childTotal > 0 && (
          <section aria-label="Places inside" className="space-y-2">
            <h2 style={{ fontSize: '1rem', lineHeight: 1.2 }} className="font-black">{place.kind === 'STATE' ? `Counties in ${place.label}` : 'Cities, towns and townships in this county'}</h2>
            {allChildren
              ? <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                  {allChildren.map((c) => <li key={c.id}><Link prefetch={false} href={`/meetings/${c.slug}`} className="no-min-size block truncate rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-[13px] font-semibold hover:border-[var(--primary)]">{c.label}</Link></li>)}
                </ul>
              : <>
                  {childPlaces.length > 0
                    ? <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                        {childPlaces.map((c) => <li key={c.id}><Link prefetch={false} href={`/meetings/${c.slug}`} className="no-min-size block truncate rounded-xl border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-[13px] font-semibold hover:border-[var(--primary)]">{c.label} <span className="font-normal text-[var(--muted-foreground)]">· {c.count}</span></Link></li>)}
                      </ul>
                    : <p className="text-xs text-[var(--muted-foreground)]">No meetings added inside {place.label} yet.</p>}
                  {childTotal > childPlaces.length && (
                    <button type="button" onClick={showAll} disabled={loadingAll} className="no-min-size inline-flex h-9 items-center rounded-full border border-[var(--border)] bg-[var(--card)] px-4 text-xs font-bold disabled:opacity-60">
                      {loadingAll ? 'Loading…' : `Show all ${childTotal}`}
                    </button>
                  )}
                </>}
          </section>
        )}
      </div>
    </div>
  )
}
