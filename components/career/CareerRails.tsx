// What goes in the careers side columns and the feed. No hooks, so server pages
// and My Career (a client page) can both use them.

import Link from 'next/link'
import { BadgeCheck, BookOpen, Briefcase, Camera, CalendarDays, Compass, Fish, GraduationCap, Hammer, HandHeart, Home, ImagePlus, Lightbulb, MessagesSquare, Newspaper, Plus, Printer, ShieldCheck, Sparkles, Sprout, UserPlus, Users } from 'lucide-react'
import { Logo } from './ProfileHeader'
import { Avatar, type Person, type WorkPost } from './WorkCard'
import { FeedPost } from './FeedPost'

// WorkCard's file is a client module, so its helper can't be called from server pages
const personHref = (p: Person) => (p.handle ? `/career/${p.handle}` : `/profile/${p.id}`)
import type { RailViewer } from '@/lib/career/server'


// ", Sam" for the composer; nothing when the name starts with a title like "Mr."
function greetName(name: string | null | undefined) {
  const first = (name ?? '').trim().split(/\s+/)[0] ?? ''
  if (!first || first.endsWith('.') || /^(mr|mrs|ms|mx|dr|miss|sir)$/i.test(first)) return ''
  return `, ${first}`
}

export const JOIN = '/auth/signup?callbackUrl=%2Fmy%2Fcareer'
export const SIGN_IN = '/auth/signin?callbackUrl=%2Fcareer'

const label = 'px-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted-foreground)]'
const link = 'flex min-h-10 items-center gap-2.5 rounded-xl px-2.5 text-sm font-semibold transition-colors hover:bg-[color-mix(in_srgb,var(--foreground)_8%,transparent)]'

/** Left column: the viewer's own card and shortcuts, or a way in when signed out */
export function YouCard({ viewer, extra }: { viewer: RailViewer | null; extra?: React.ReactNode }) {
  if (!viewer) {
    return (
      <>
        <section className="cg-panel space-y-3 p-4 text-center">
          <span className="cg-orb mx-auto h-12 w-12"><Hammer className="h-5 w-5" aria-hidden /></span>
          <p className="font-black">New here?</p>
          <p className="text-xs text-[var(--muted-foreground)]">Projxodus Careers is a free portfolio for workers and businesses. Snap a job, add a caption, and it’s on your page.</p>
          <Link href={JOIN} prefetch={false} className="cg-btn cg-go w-full justify-center">Join free</Link>
          <Link href={SIGN_IN} prefetch={false} className="cg-btn w-full justify-center">Sign in</Link>
        </section>
        <Shortcuts />
      </>
    )
  }
  const me: Person = { id: 'me', name: viewer.name, image: viewer.image, handle: viewer.handle }
  return (
    <>
      <section className="cg-panel overflow-hidden">
        <div className="h-12 bg-[radial-gradient(120%_120%_at_0%_0%,color-mix(in_srgb,var(--primary)_55%,transparent),transparent_70%)]" />
        <div className="-mt-7 space-y-2 px-4 pb-4">
          <Logo p={me} size={56} />
          <div>
            <p className="truncate font-black leading-tight">{viewer.name}</p>
            {viewer.handle && <p className="text-xs text-[var(--muted-foreground)]">@{viewer.handle}</p>}
            {viewer.headline && <p className="mt-1 line-clamp-2 text-xs">{viewer.headline}</p>}
          </div>
          {extra}
        </div>
      </section>
      <nav className="cg-panel cg-panel-sm p-1.5" aria-label="Your pages">
        <Link href="/my/career" prefetch={false} className={link}><Briefcase className="h-4 w-4 text-[var(--primary)]" aria-hidden /> My Career</Link>
        {viewer.handle && <Link href={`/career/${viewer.handle}`} prefetch={false} className={link}><BadgeCheck className="h-4 w-4 text-emerald-500" aria-hidden /> My public page</Link>}
        {viewer.handle && <Link href={`/career/${viewer.handle}/print`} prefetch={false} className={link}><Printer className="h-4 w-4 text-sky-500" aria-hidden /> Printable portfolio</Link>}
        {viewer.businesses.length > 0 && <p className={`${label} pb-0.5 pt-2`}>Your businesses</p>}
        {viewer.businesses.map((b) => (
          <Link key={b.id} href={`/career/${b.handle}`} prefetch={false} className={link}>
            <Logo p={{ id: b.id, name: b.name, image: b.logo, handle: b.handle }} size={22} business /> <span className="truncate">{b.name}</span>
          </Link>
        ))}
        {viewer.businesses.length === 0 && <Link href="/my/career" prefetch={false} className={`${link} text-[var(--muted-foreground)]`}><Plus className="h-4 w-4" aria-hidden /> Add a business page</Link>}
        <p className={`${label} pb-0.5 pt-2`}>Your surveys</p>
        <Link href="/my/archetype" prefetch={false} className={link}><Sparkles className="h-4 w-4 text-fuchsia-500" aria-hidden /> Archetype and Exodologist rating</Link>
        <Link href="/my/career/work-survey" prefetch={false} className={link}><ShieldCheck className="h-4 w-4 text-emerald-500" aria-hidden /> Work integrity</Link>
      </nav>
    </>
  )
}

const EXPLORE = [
  { href: '/community', icon: Newspaper, text: 'Current Events', color: '#60a5fa' },
  { href: '/community/projects', icon: Sprout, text: 'Initiatives', color: '#34d399' },
  { href: '/exodology', icon: GraduationCap, text: 'Exodology', color: '#f59e0b' },
  { href: '/community/discussions', icon: MessagesSquare, text: 'Discussions', color: '#a78bfa' },
  { href: '/fishbowl', icon: Fish, text: 'Fish Tank', color: '#22d3ee' },
  { href: '/meetings', icon: CalendarDays, text: 'Meetings', color: '#f472b6' },
  { href: '/learn', icon: BookOpen, text: 'Learn', color: '#84cc16' },
  { href: '/careers', icon: HandHeart, text: 'Volunteer', color: '#fb923c' },
]

/** Right column: other parts of Projxodus, trades to browse and the newest work */
export function ExploreRail({ recent, hideLatest = false }: { recent: WorkPost[]; hideLatest?: boolean }) {
  const tags = [...new Set(recent.flatMap((p) => p.trades))].slice(0, 10)
  const latest = recent.filter((p) => p.photos[0]).slice(0, 4)
  return (
    <>
      <nav className="cg-panel cg-panel-sm p-2" aria-label="Explore Projxodus">
        <p className={`${label} px-1.5 pb-1 pt-1`}>Explore Projxodus</p>
        <ul className="grid grid-cols-2 gap-1">
          {EXPLORE.map((e) => (
            <li key={e.href}>
              <Link href={e.href} prefetch={false} className="cg-tint flex min-h-11 items-center gap-2 rounded-xl px-2.5 text-xs font-bold" style={{ '--c': e.color } as React.CSSProperties}>
                <e.icon className="h-4 w-4 shrink-0" style={{ color: e.color }} aria-hidden /> <span className="min-w-0 leading-tight">{e.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      {tags.length > 0 && (
        <section className="cg-panel cg-panel-sm space-y-2 p-3">
          <p className={label}>Browse by trade</p>
          <p className="flex flex-wrap gap-1.5">
            {tags.map((t) => <Link key={t} href={`/career/tag/${t}`} prefetch={false} className="cg-btn cg-btn-sm !min-h-8 !px-2.5 !text-xs">#{t}</Link>)}
          </p>
        </section>
      )}
      {!hideLatest && latest.length > 0 && (
        <section className="cg-panel cg-panel-sm space-y-2 p-3">
          <p className={label}>Latest work</p>
          <ul className="space-y-2">
            {latest.map((p) => (
              <li key={p.id}>
                <Link href={p.author ? personHref(p.author) : '/my/career'} prefetch={false} className="flex items-center gap-2.5 rounded-xl p-1 transition-colors hover:bg-[color-mix(in_srgb,var(--foreground)_8%,transparent)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.photos[0].url} alt="" loading="lazy" className="h-12 w-12 shrink-0 rounded-lg object-cover" />
                  <span className="min-w-0 text-xs">
                    <span className="block truncate font-bold">{p.title || p.story?.slice(0, 40) || 'Work post'}</span>
                    {p.author && <span className="block truncate text-[var(--muted-foreground)]">{p.author.name}</span>}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="cg-panel cg-panel-sm flex gap-2.5 p-3 text-xs">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden />
        <p><strong>Tip:</strong> ask your boss or client to vouch for a post. A “Vouched by” seal shows once they confirm by email, and they don’t need an account.</p>
      </section>
    </>
  )
}

/** Phones: a row of Projxodus shortcuts that scrolls sideways, dropped into the feed */
export function ExploreChips() {
  return (
    <section className="cg-panel cg-panel-sm space-y-2 p-3 md:hidden" aria-label="Explore Projxodus">
      <p className={label}>Explore Projxodus</p>
      <ul className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
        {EXPLORE.map((e) => (
          <li key={e.href} className="shrink-0">
            <Link href={e.href} prefetch={false} className="cg-tint flex min-h-10 items-center gap-1.5 rounded-full px-3 text-xs font-bold" style={{ '--c': e.color } as React.CSSProperties}>
              <e.icon className="h-4 w-4" style={{ color: e.color }} aria-hidden /> {e.text}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Phones: trades to browse, dropped into the feed */
export function TradeChips({ recent }: { recent: WorkPost[] }) {
  const tags = [...new Set(recent.flatMap((p) => p.trades))].slice(0, 12)
  if (tags.length === 0) return null
  return (
    <section className="cg-panel cg-panel-sm space-y-2 p-3 md:hidden" aria-label="Browse by trade">
      <p className={label}>Browse by trade</p>
      <p className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none]">
        {tags.map((t) => <Link key={t} href={`/career/tag/${t}`} prefetch={false} className="cg-btn cg-btn-sm shrink-0 !min-h-9 !px-3 !text-xs">#{t}</Link>)}
      </p>
    </section>
  )
}

/** The middle column's feed: one post after another, newest first. On phones,
 *  the `breaks` cards are dropped in between posts (after the 2nd, 6th, 10th…). */
export function FeedList({ posts, empty, breaks = [], signedIn = false }: { posts: WorkPost[]; empty?: React.ReactNode; breaks?: React.ReactNode[]; signedIn?: boolean }) {
  if (posts.length === 0) return <>{empty ?? <p className="cg-panel px-4 py-12 text-center text-sm text-[var(--muted-foreground)]">No work posted yet. Be the first.</p>}{breaks[0]}</>
  const out: React.ReactNode[] = []
  let b = 0
  posts.forEach((p, i) => {
    out.push(<li key={p.id}><FeedPost post={p} signedIn={signedIn} /></li>)
    if ((i === 1 || (i > 1 && (i - 1) % 4 === 0)) && b < breaks.length && breaks[b]) out.push(<li key={`break-${b}`} className="md:hidden">{breaks[b++]}</li>)
  })
  if (b === 0 && breaks[0]) out.push(<li key="break-end" className="md:hidden">{breaks[0]}</li>)
  return <ul className="space-y-4" aria-label="Latest work">{out}</ul>
}

/** Facebook-style list of places to go, for visitors' left column */
export function Shortcuts() {
  const items = [
    { href: '/career', icon: Home, text: 'Feed', color: 'var(--primary)' },
    { href: '/career/explore', icon: Compass, text: 'Explore careers', color: '#a78bfa' },
    ...EXPLORE,
  ]
  return (
    <nav className="cg-panel cg-panel-sm p-1.5" aria-label="Shortcuts">
      {items.map((e) => (
        <Link key={e.href} href={e.href} prefetch={false} className={link}>
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full" style={{ background: `color-mix(in srgb, ${e.color} 18%, transparent)` }}>
            <e.icon className="h-4 w-4" style={{ color: e.color }} aria-hidden />
          </span>
          {e.text}
        </Link>
      ))}
    </nav>
  )
}

/** The people and businesses behind the newest work, newest first, once each */
export function postersOf(posts: WorkPost[], max = 12): Person[] {
  return [...new Map(posts.filter((p) => p.author).map((p) => [p.author!.id, p.author!])).values()].slice(0, max)
}

/** Instagram-style row of circles across the top of the feed: you first, then the
 *  people and businesses who posted most recently */
export function StoriesRow({ me, people }: { me: Person | null; people: Person[] }) {
  return (
    <section className="cg-panel cg-panel-sm px-2 py-3" aria-label="People posting work">
      <ul className="flex gap-3 overflow-x-auto px-1 [scrollbar-width:none]" style={{ justifyContent: 'safe center' }}>
        <li className="shrink-0">
          <Link href={me ? '/my/career?post=1' : JOIN} prefetch={false} className="no-min-size flex w-[68px] flex-col items-center gap-1 text-center">
            <span className="relative">
              {me ? <span className="block rounded-full p-[3px]"><Avatar p={me} size={58} /></span>
                : <span className="grid h-16 w-16 place-items-center rounded-full border-2 border-dashed border-[var(--cg-ln)]"><UserPlus className="h-6 w-6 text-[var(--muted-foreground)]" aria-hidden /></span>}
              {me && <span className="absolute bottom-0.5 right-0.5 grid h-5 w-5 place-items-center rounded-full border-2 border-[var(--card)] bg-[var(--primary)] text-[var(--primary-foreground)]"><Plus className="h-3 w-3" strokeWidth={3} aria-hidden /></span>}
            </span>
            <span className="w-full truncate text-[11px] font-semibold text-[var(--foreground)]">{me ? 'Your work' : 'Join'}</span>
          </Link>
        </li>
        {people.map((p) => (
          <li key={p.id} className="shrink-0">
            <Link href={personHref(p)} prefetch={false} className="no-min-size flex w-[68px] flex-col items-center gap-1 text-center">
              <span className="cg-ring cg-ring-lg"><Avatar p={p} size={56} /></span>
              <span className="w-full truncate text-[11px] text-[var(--foreground)]">{p.name}</span>
            </Link>
          </li>
        ))}
        {people.length === 0 && (
          <li className="flex min-w-0 items-center px-2 text-xs text-[var(--muted-foreground)]">People who post their work show up here.</li>
        )}
      </ul>
    </section>
  )
}

/** Facebook-style box to start a post */
export function Composer({ me }: { me: Person }) {
  const go = '/my/career?post=1'
  const btn = 'cg-act-wide flex flex-1 items-center justify-center gap-1.5 rounded-xl text-xs font-bold text-[var(--muted-foreground)] sm:text-sm'
  return (
    <section className="cg-panel space-y-2.5 p-3">
      <div className="flex items-center gap-2.5">
        <Avatar p={me} size={40} />
        <Link href={go} prefetch={false} className="cg-pill flex min-h-11 flex-1 items-center rounded-full px-4 text-sm text-[var(--muted-foreground)]">
          What job did you finish{greetName(me.name)}?
        </Link>
      </div>
      <div className="flex border-t border-[var(--cg-ln)] pt-2">
        <Link href={go} prefetch={false} className={btn}><ImagePlus className="h-5 w-5 text-emerald-500" aria-hidden /> Photos</Link>
        <Link href={go} prefetch={false} className={btn}><Users className="h-5 w-5 text-sky-500" aria-hidden /> Tag crew</Link>
        <Link href={go} prefetch={false} className={btn}><BadgeCheck className="h-5 w-5 text-amber-500" aria-hidden /> Get vouched</Link>
      </div>
    </section>
  )
}

/** What a visitor sees first: what this is, and a way in */
export function JoinHero() {
  return (
    <section className="cg-panel cg-join overflow-hidden p-5 text-center sm:p-6">
      <p className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-80">Projxodus Careers</p>
      <h1 className="mx-auto mt-1 max-w-md text-balance text-2xl font-black leading-tight sm:text-3xl">Real work, shown by the people who did it.</h1>
      <ul className="mx-auto mt-3 w-fit max-w-full space-y-1.5 text-left text-sm">
        <li className="flex items-center gap-2"><Camera className="h-4 w-4 shrink-0" aria-hidden /> Snap a job you’re proud of and add a caption</li>
        <li className="flex items-center gap-2"><BadgeCheck className="h-4 w-4 shrink-0" aria-hidden /> Your boss or client vouches for it by email</li>
        <li className="flex items-center gap-2"><Briefcase className="h-4 w-4 shrink-0" aria-hidden /> Run your own page and your business page from one account</li>
      </ul>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        <Link href={JOIN} prefetch={false} className="cg-btn cg-join-go">Join free</Link>
        <Link href={SIGN_IN} prefetch={false} className="cg-btn cg-join-alt">Sign in</Link>
      </div>
    </section>
  )
}

/** Instagram-style empty feed */
export function EmptyFeed({ signedIn }: { signedIn: boolean }) {
  return (
    <section className="cg-panel grid place-items-center gap-3 px-6 py-12 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-full border-2 border-[var(--foreground)]"><Camera className="h-9 w-9" strokeWidth={1.5} aria-hidden /></span>
      <p className="text-xl font-black">Share your work</p>
      <p className="max-w-xs text-sm text-[var(--muted-foreground)]">Nobody has posted public work yet. Your first job can start the feed.</p>
      <Link href={signedIn ? '/my/career?post=1' : JOIN} prefetch={false} className="cg-btn cg-go">{signedIn ? 'Post your first job' : 'Join free and post'}</Link>
    </section>
  )
}

/** Right column: who's posting, like Facebook's contacts list */
export function PeopleRail({ people }: { people: Person[] }) {
  if (people.length === 0) return null
  return (
    <section className="cg-panel cg-panel-sm space-y-1 p-2">
      <p className={`${label} px-1.5 pb-1 pt-1`}>People and businesses posting</p>
      {people.slice(0, 8).map((p) => (
        <Link key={p.id} href={personHref(p)} prefetch={false} className={link}>
          <span className="cg-ring"><Avatar p={p} size={28} /></span> <span className="truncate">{p.name}</span>
        </Link>
      ))}
    </section>
  )
}
