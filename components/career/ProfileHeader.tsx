'use client'

// Portfolio header: who they are, what they do, counts, and the ways to share it
// with an employer: link, QR, printable portfolio.

import { useState } from 'react'
import Link from 'next/link'
import { BadgeCheck, Check, Facebook, Github, Globe, Instagram, Link2, Linkedin, MapPin, Printer, QrCode, Star, Twitter, X, Youtube } from 'lucide-react'
import { linkName, platformLabel, type CareerLink } from '@/lib/career/links'
import { Avatar, personHref, type Person } from './WorkCard'
import { ArchetypeChip } from './ArchetypeChip'
import { WorkResult } from './WorkResult'
import { CgLayer } from './CgLayer'
import { COMMANDMENTS, type CommandmentSlug } from '@/lib/commandments'
import type { WorkSurveyResult } from '@/lib/career/work-survey'
import { copyByHand, copyText } from '@/lib/clipboard'

export interface CareerProfileView {
  handle: string; headline: string | null; trades: string[]; serviceArea: string | null
  about?: string | null; links?: CareerLink[]; kind?: 'worker' | 'business'
  /** Projxodus archetype from the archetype survey (workers only) */
  archetype?: CommandmentSlug | null
  /** Self-reported work survey result (workers only) */
  work?: WorkSurveyResult | null
}

const ICONS: Record<string, typeof Globe> = { instagram: Instagram, facebook: Facebook, youtube: Youtube, linkedin: Linkedin, github: Github, x: Twitter, google: Star, yelp: Star, website: Globe }

/** Their socials and sites, as small labeled chips */
export function LinkChips({ links }: { links: CareerLink[] }) {
  if (!links.length) return null
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Links">
      {links.map((l) => {
        const Icon = ICONS[l.platform] ?? Link2
        return (
          <li key={l.url}>
            <a href={l.url} target="_blank" rel="noopener noreferrer nofollow ugc" title={`${platformLabel(l.platform)}: ${linkName(l)}`}
              className="cg-btn cg-btn-sm max-w-[14rem]">
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
              <span className="sr-only">{platformLabel(l.platform)}: </span>
              <span className="truncate">{l.platform === 'website' ? linkName(l) : platformLabel(l.platform)}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

/** A business logo is square with soft corners; a person is a circle */
export function Logo({ p, size = 72, business = false }: { p: Person; size?: number; business?: boolean }) {
  if (!business) return <Avatar p={p} size={size} />
  return p.image
    // eslint-disable-next-line @next/next/no-img-element
    ? <img src={p.image} alt="" width={size} height={size} className="shrink-0 rounded-2xl border border-white/30 bg-white object-contain p-1 shadow-[inset_0_1px_0_rgba(255,255,255,.6),0_8px_22px_-10px_rgba(0,0,0,.6)]" style={{ width: size, height: size }} />
    : <span className="grid shrink-0 place-items-center rounded-2xl font-black text-white shadow-[inset_0_1px_0_rgba(255,255,255,.45),0_8px_22px_-10px_var(--primary)]" style={{ width: size, height: size, fontSize: size * 0.42, background: 'radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--primary) 80%, #fff) 0%, var(--primary) 60%, color-mix(in srgb, var(--primary) 70%, #000) 100%)' }}>{p.name[0]?.toUpperCase()}</span>
}

const pill = 'cg-btn cg-btn-sm'

export function ShareButtons({ handle }: { handle: string }) {
  const [copied, setCopied] = useState(false)
  const [qr, setQr] = useState(false)
  const url = `https://www.projxodus.com/career/${handle}`
  return (
    <>
      <button type="button" className={pill} onClick={async () => { if (await copyText(url)) { setCopied(true); setTimeout(() => setCopied(false), 1500) } else copyByHand(url) }}>
        {copied ? <Check className="h-3.5 w-3.5" aria-hidden /> : <Link2 className="h-3.5 w-3.5" aria-hidden />} {copied ? 'Copied' : 'Copy link'}
      </button>
      <button type="button" className={pill} onClick={() => setQr(true)}><QrCode className="h-3.5 w-3.5" aria-hidden /> QR</button>
      <a className={pill} href={`/career/${handle}/print`}><Printer className="h-3.5 w-3.5" aria-hidden /> Print</a>
      {qr && (<CgLayer>
        <div role="dialog" aria-modal="true" aria-label="QR code" className="cg-scrim fixed inset-0 z-[100] grid place-items-center p-4" onClick={() => setQr(false)}>
          <div className="w-full max-w-xs rounded-[22px] bg-white p-4 text-center text-black shadow-[0_24px_50px_rgba(0,0,0,.5)]" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setQr(false)} aria-label="Close" className="float-right rounded-full p-1 hover:bg-black/10"><X className="h-4 w-4" /></button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/api/career/qr/${handle}`} alt="QR code to this portfolio" className="mx-auto w-full" />
            <p className="text-sm font-bold">projxodus.com/career/{handle}</p>
            <p className="mt-1 text-xs text-black/60">Put it on your resume, business card or truck.</p>
            <a href={`/api/career/qr/${handle}`} download="my-career-qr.svg" className="mt-3 inline-flex min-h-10 items-center rounded-full bg-black px-5 text-sm font-bold text-white">Download</a>
          </div>
        </div>
      </CgLayer>)}
    </>
  )
}

export function ProfileHeader({ person, profile, counts, actions, related = [], owner = false }: {
  person: Person
  profile: CareerProfileView
  counts: { posts: number; tagged: number; vouched: number }
  actions?: React.ReactNode
  /** Business pages a worker runs */
  related?: Person[]
  /** Their own view: links to the surveys */
  owner?: boolean
}) {
  const business = profile.kind === 'business'
  const arch = !business && profile.archetype ? COMMANDMENTS[profile.archetype] : null
  return (
    <>
    <header className="cg-panel space-y-3 p-4 sm:p-5"
      style={arch ? { '--cg-go': arch.colors.from, borderColor: `color-mix(in srgb, ${arch.colors.from} 45%, transparent)`, boxShadow: `inset 0 1px 0 var(--cg-hi), 0 18px 40px -16px rgba(0,0,0,.35), 0 0 34px -14px ${arch.colors.from}` } as React.CSSProperties : undefined}>
      <div className="flex items-center gap-4 sm:gap-6">
        <Logo p={person} size={72} business={business} />
        <div className="min-w-0 flex-1">
          <h1 style={{ fontSize: 'clamp(1.2rem, 4vw, 1.75rem)', lineHeight: 1.15 }} className="truncate font-black">{person.name}</h1>
          <p className="text-xs text-[var(--muted-foreground)]">@{profile.handle}</p>
          {arch && profile.archetype && <div className="mt-1"><ArchetypeChip slug={profile.archetype} href={owner ? '/my/archetype' : undefined} /></div>}
          <dl className="mt-1.5 flex gap-4 text-xs sm:text-sm">
            <div><dt className="sr-only">Posts</dt><dd><strong>{counts.posts}</strong> posts</dd></div>
            {!business && <div><dt className="sr-only">Tagged in</dt><dd><strong>{counts.tagged}</strong> tagged</dd></div>}
            {counts.vouched > 0 && <div><dt className="sr-only">Vouched</dt><dd className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400"><BadgeCheck className="h-3.5 w-3.5" aria-hidden /><strong>{counts.vouched}</strong> vouched</dd></div>}
          </dl>
        </div>
      </div>
      {(profile.headline || profile.serviceArea || profile.trades.length > 0) && (
        <div className="space-y-1 text-sm">
          {profile.headline && <p className="font-semibold">{profile.headline}</p>}
          {profile.serviceArea && <p className="inline-flex items-center gap-1 text-xs text-[var(--muted-foreground)]"><MapPin className="h-3.5 w-3.5" aria-hidden />{profile.serviceArea}</p>}
          {profile.trades.length > 0 && <p className="text-xs">{profile.trades.map((t) => `#${t}`).join('  ')}</p>}
        </div>
      )}
      {profile.about && <p className="whitespace-pre-line text-sm leading-relaxed">{profile.about}</p>}
      {profile.links && <LinkChips links={profile.links} />}
      {related.length > 0 && (
        <p className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-[var(--muted-foreground)]">Runs</span>
          {related.map((r) => (
            <Link key={r.id} href={personHref(r)} className="cg-btn cg-btn-sm !pl-1.5">
              <Logo p={r} size={20} business /> {r.name}
            </Link>
          ))}
        </p>
      )}
      {owner && !business && (!profile.archetype || !profile.work) && (
        <p className="flex flex-wrap gap-1.5 text-xs">
          {!profile.archetype && <Link href="/my/archetype" prefetch={false} className="cg-btn cg-btn-sm">Find your archetype</Link>}
          {!profile.work && <Link href="/my/career/work-survey" prefetch={false} className="cg-btn cg-btn-sm">Take the work survey</Link>}
        </p>
      )}
      <div className="flex flex-wrap gap-1.5">{actions}<ShareButtons handle={profile.handle} /></div>
    </header>
    {!business && profile.work && <WorkResult result={profile.work} retakeHref={owner ? '/my/career/work-survey' : undefined} />}
    </>
  )
}

export function Tabs({ tab, counts, hrefs, onSelect }: {
  tab: 'work' | 'tagged'
  counts: { posts: number; tagged: number }
  /** Links (server pages) or a handler (client pages) */
  hrefs?: { work: string; tagged: string }
  onSelect?: (t: 'work' | 'tagged') => void
}) {
    const item = (id: 'work' | 'tagged', label: string) => hrefs
    ? <a href={hrefs[id]} aria-current={tab === id ? 'page' : undefined}>{label}</a>
    : <button type="button" onClick={() => onSelect?.(id)} aria-pressed={tab === id}>{label}</button>
  return (
    <nav className="cg-panel cg-seg" aria-label="Portfolio sections">
      {item('work', `Work · ${counts.posts}`)}
      {item('tagged', `Tagged · ${counts.tagged}`)}
    </nav>
  )
}
