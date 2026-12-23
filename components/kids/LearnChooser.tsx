'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { BANDS, type BandSlug } from '@/lib/kids/site'
import { rememberBand, useBand, useKid } from './useKid'

const WORLDS = ['renewable-energy', 'water-systems', 'regenerative-agriculture', 'zero-waste', 'green-building', 'food-sovereignty']

/** Picks the explorer level, then goes on to the world the kid tapped (if any). */
export function LearnChooser() {
  const params = useSearchParams()
  const world = WORLDS.includes(params.get('world') || '') ? params.get('world') : null
  const me = useKid()
  const band = useBand()
  const router = useRouter()
  // A signed-in kid already has a level: go straight there
  useEffect(() => {
    if (me?.signedIn && band) router.replace(`/kids/learn/${band}${world ? `/${world}` : ''}`)
  }, [me?.signedIn, band, world, router])
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {(Object.keys(BANDS) as BandSlug[]).map(slug => {
        const b = BANDS[slug]
        return (
          <Link key={slug} href={`/kids/learn/${slug}${world ? `/${world}` : ''}`} onClick={() => rememberBand(slug)}
            className={`kids-card kids-pop group flex flex-col items-center gap-2 p-8 text-center ${band === slug ? 'ring-4 ring-amber-300' : ''}`}>
            <span className="kids-wiggle-hover text-7xl" aria-hidden="true">{b.emoji}</span>
            <span className="text-3xl font-black text-[var(--foreground)]">{b.name}</span>
            <span className="font-bold text-theme-muted">Ages {b.ages}</span>
            <span className="font-semibold text-theme-muted">{b.blurb}</span>
          </Link>
        )
      })}
    </div>
  )
}
