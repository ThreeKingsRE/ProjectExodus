'use client'

// A post in the careers feed, Instagram style: who posted it on top, the photos
// edge to edge with dots, a row of actions, then the caption under the name.
// A post with no photos shows its words big on a coloured card, like a Facebook
// status.

import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, BadgeCheck, Calendar, Hammer, MapPin, Send } from 'lucide-react'
import { dateRange, monthYear } from '@/lib/career/career'
import { Avatar, VouchSeal, personHref, type WorkPost } from './WorkCard'
import { ReviewList, ReviewQrButton } from './Reviews'
import { copyByHand, copyText, isShareCancel } from '@/lib/clipboard'

/** Same date on server and phone, so the page doesn't flicker when it loads */
const shortDate = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

function Caption({ text }: { text: string }) {
  const parts = text.split(/(#[A-Za-z0-9][A-Za-z0-9-]{1,29})/g)
  return (
    <>
      {parts.map((part, i) => part.startsWith('#')
        ? <Link key={i} href={`/career/tag/${part.slice(1).toLowerCase()}`} prefetch={false} className="font-semibold text-[var(--primary)]">{part}</Link>
        : part)}
    </>
  )
}

export function FeedPost({ post, signedIn, first = false }: { post: WorkPost; signedIn: boolean; first?: boolean }) {
  const [at, setAt] = useState(0)
  const [shared, setShared] = useState(false)
  const [open, setOpen] = useState(false)
  const strip = useRef<HTMLDivElement | null>(null)
  const who = post.author
  const href = who ? personHref(who) : '/career'
  const when = dateRange(post.startedOn, post.endedOn) || monthYear(post.photos.find((p) => p.takenAt)?.takenAt ?? null)
  const sub = [post.role, post.place].filter(Boolean).join(' · ') || (post.trades[0] ? `#${post.trades[0]}` : '')
  const story = post.story ?? ''
  // a short words-only post already shows in full on the coloured card, so don't print it twice
  const cardText = post.title || story.replace(/\s*#[A-Za-z0-9-]+/g, '').trim().slice(0, 160)
  const inCard = post.photos.length === 0 && !post.title && story.length <= 160
  const caption = inCard ? '' : story
  const long = caption.length > 180
  const inCaption = new Set([...caption.matchAll(/#([A-Za-z0-9-]+)/g)].map((m) => m[1].toLowerCase()))
  const extraTags = post.trades.filter((t) => !inCaption.has(t))

  const share = async () => {
    const url = new URL(href, window.location.origin).toString()
    const title = post.title || (who ? `${who.name}'s work` : 'Work on Projxodus')
    if (navigator.share) {
      try { await navigator.share({ title, url }); return } catch (error) { if (isShareCancel(error)) return }
    }
    if (await copyText(url)) { setShared(true); setTimeout(() => setShared(false), 1800) }
    else copyByHand(url)
  }

  return (
    <article className="cg-card cg-post overflow-hidden">
      {/* who */}
      <header className="flex items-center gap-2.5 px-3 py-2.5">
        {who ? (
          <Link href={href} prefetch={false} className="cg-ring no-min-size shrink-0" aria-label={who.name}><Avatar p={who} size={36} /></Link>
        ) : <span className="cg-ring shrink-0"><span className="block h-9 w-9 rounded-full bg-[var(--muted)]" /></span>}
        <div className="min-w-0 flex-1 leading-tight">
          {who ? <Link href={href} prefetch={false} className="no-min-size block truncate text-sm font-bold text-[var(--foreground)]">{who.name}</Link> : <p className="text-sm font-bold">Projxodus member</p>}
          {sub && <p className="truncate text-xs text-[var(--muted-foreground)]">{sub}</p>}
        </div>
        {post.seals.length > 0 && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden /> Vouched
          </span>
        )}
      </header>

      {/* photos, edge to edge */}
      {post.photos.length > 0 ? (
        <div className="relative bg-black">
          <div ref={strip} onScroll={(e) => { const el = e.currentTarget; setAt(Math.round(el.scrollLeft / Math.max(1, el.clientWidth))) }}
            className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]" aria-label={`${post.photos.length} photos`}>
            {post.photos.map((ph, i) => (
              <figure key={ph.url} className="relative aspect-[4/5] w-full shrink-0 snap-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ph.url} alt={`Photo ${i + 1} of ${post.photos.length}${post.title ? `: ${post.title}` : ''}`} loading={first && i === 0 ? 'eager' : 'lazy'} fetchPriority={first && i === 0 ? 'high' : 'auto'} decoding="async" width={800} height={1000} className="h-full w-full object-cover" style={{ width: '100%', height: '100%' }} />
                {ph.label && <span className="absolute left-2.5 top-2.5 rounded-full bg-black/60 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">{ph.label}</span>}
              </figure>
            ))}
          </div>
          {post.photos.length > 1 && <span className="absolute right-2.5 top-2.5 rounded-full bg-black/60 px-2 py-0.5 text-[11px] font-bold text-white">{at + 1}/{post.photos.length}</span>}
        </div>
      ) : (
        <div className="cg-status grid min-h-[13rem] place-items-center px-6 py-10 text-center">
          <p className="max-w-md text-xl font-black leading-snug text-white sm:text-2xl">{cardText || 'Finished a job'}</p>
        </div>
      )}

      {/* actions */}
      <div className="relative flex items-center gap-1 px-2 pt-1.5">
        <Link href={href} prefetch={false} className="cg-act" aria-label="Open their page"><ArrowUpRight className="h-[22px] w-[22px]" aria-hidden /></Link>
        <button type="button" onClick={share} className="cg-act" aria-label="Share"><Send className="h-[21px] w-[21px]" aria-hidden /></button>
        {shared && <span className="text-xs font-semibold text-[var(--muted-foreground)]">Link copied</span>}
        {/* test links: try the review QR on the sample posts */}
        {post.id.startsWith('sample-') && <ReviewQrButton postId={post.id} title={post.title} className="cg-act !w-auto gap-1 px-2.5 text-xs font-bold" />}
        {post.photos.length > 1 && (
          <span className="pointer-events-none absolute left-1/2 top-1/2 mt-[3px] flex -translate-x-1/2 -translate-y-1/2 gap-1" aria-hidden>
            {post.photos.map((_, i) => <span key={i} className={`h-1.5 w-1.5 rounded-full transition-colors ${i === at ? 'bg-[var(--primary)]' : 'bg-[color-mix(in_srgb,var(--foreground)_25%,transparent)]'}`} />)}
          </span>
        )}
        {!signedIn && <Link href="/auth/signup?callbackUrl=%2Fmy%2Fcareer" prefetch={false} className="ml-auto pr-1.5 text-xs font-bold text-[var(--primary)]">Join to post yours</Link>}
      </div>

      {/* caption */}
      <div className="space-y-2 px-3.5 pb-3.5 pt-1 text-sm">
        {post.photos.length > 0 && post.title && <p className="font-bold">{post.title}</p>}
        {caption && (
          <p className={`whitespace-pre-line leading-relaxed ${long && !open ? 'line-clamp-3' : ''}`}>
            {who && <Link href={href} prefetch={false} className="mr-1.5 font-bold text-[var(--foreground)]">{who.name}</Link>}
            <Caption text={caption} />
          </p>
        )}
        {long && !open && <button type="button" onClick={() => setOpen(true)} className="no-min-size text-xs font-semibold text-[var(--muted-foreground)]">more</button>}
        {extraTags.length > 0 && (
          <p className="flex flex-wrap gap-x-2">{extraTags.map((t) => <Link key={t} href={`/career/tag/${t}`} prefetch={false} className="font-semibold text-[var(--primary)]">#{t}</Link>)}</p>
        )}
        {post.people.length > 0 && (
          <p className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-[var(--muted-foreground)]">With</span>
            {post.people.map((p) => (
              <Link key={p.id} href={personHref(p)} prefetch={false} className="cg-btn cg-btn-sm !min-h-7 !py-0.5 !pl-0.5 !pr-2.5">
                <Avatar p={p} size={18} />{p.name}
              </Link>
            ))}
          </p>
        )}
        {(open || !long) && (post.role || when || post.place) && post.photos.length === 0 && (
          <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-[var(--muted-foreground)]">
            {post.role && <span className="inline-flex items-center gap-1"><Hammer className="h-3.5 w-3.5" aria-hidden />{post.role}</span>}
            {post.place && <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" aria-hidden />{post.place}</span>}
          </div>
        )}
        {post.seals[0] && <VouchSeal seal={post.seals[0]} />}
        {post.seals.length > 1 && <p className="text-xs text-[var(--muted-foreground)]">and {post.seals.length - 1} more {post.seals.length === 2 ? 'vouch' : 'vouches'}</p>}
        {post.reviews && <ReviewList postId={post.id} reviews={post.reviews} />}
        <p className="flex items-center gap-1 text-[11px] uppercase tracking-wide text-[var(--muted-foreground)]">
          {when && <><Calendar className="h-3 w-3" aria-hidden />{when} · </>}Posted {shortDate(post.createdAt)}
        </p>
      </div>
    </article>
  )
}
