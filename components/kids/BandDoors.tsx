'use client'

import Link from 'next/link'
import { BANDS, type BandSlug } from '@/lib/kids/site'
import { rememberBand, useBand } from './useKid'

/** "Which explorer are you?" Two big doors. The one already picked gets a glow. */
export function BandDoors({ to = 'learn' }: { to?: 'learn' }) {
  const current = useBand()
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {(Object.keys(BANDS) as BandSlug[]).map((slug, i) => {
        const b = BANDS[slug]
        return (
          <Link key={slug} href={`/kids/${to}/${slug}`} onClick={() => rememberBand(slug)}
            className={`kids-card kids-pop group flex items-center gap-4 p-5 sm:p-6 text-left ${current === slug ? 'kids-tone-ring ring-4 ring-amber-300' : ''}`}
            style={{ animationDelay: `${i * 80}ms` }}>
            <span className="kids-wiggle-hover text-5xl sm:text-6xl" aria-hidden="true">{b.emoji}</span>
            <span>
              <span className="block text-2xl font-black text-[var(--foreground)]">{b.name}</span>
              <span className="block font-bold text-theme-muted">Ages {b.ages} · {b.blurb}</span>
              {current === slug && <span className="mt-1 inline-block rounded-full bg-amber-300 px-2 py-0.5 text-xs font-black text-amber-950">That&apos;s you!</span>}
            </span>
          </Link>
        )
      })}
    </div>
  )
}
