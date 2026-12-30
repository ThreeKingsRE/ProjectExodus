'use client'

import { useEffect, useState } from 'react'
import { bandFromLevel, isBandSlug, type BandSlug } from '@/lib/kids/site'

export interface KidMe { signedIn: boolean; nickname?: string; avatar?: string; level?: 'ELEMENTARY' | 'MIDDLE_SCHOOL' }

// One request per page load, shared by every component that asks.
let cached: KidMe | null = null
let pending: Promise<KidMe> | null = null
const listeners = new Set<(me: KidMe) => void>()

function load(): Promise<KidMe> {
  if (cached) return Promise.resolve(cached)
  if (!pending) {
    pending = fetch('/api/kids/me', { cache: 'no-store' })
      .then(r => r.json())
      .catch(() => ({ signedIn: false }))
      .then((me: KidMe) => { cached = me; listeners.forEach(l => l(me)); return me })
  }
  return pending
}

/** Forget the cached answer (after signing in or out). */
export function refreshKid() {
  cached = null
  pending = null
  load()
}

export function useKid(): KidMe | null {
  const [me, setMe] = useState<KidMe | null>(cached)
  useEffect(() => {
    listeners.add(setMe)
    load().then(setMe)
    return () => { listeners.delete(setMe) }
  }, [])
  return me
}

const BAND_KEY = 'kx_band'

/** The explorer level to open: the signed-in kid's, else the one picked on this device. */
export function useBand(): BandSlug | null {
  const me = useKid()
  const [picked, setPicked] = useState<BandSlug | null>(null)
  useEffect(() => {
    try {
      const v = localStorage.getItem(BAND_KEY)
      if (v && isBandSlug(v)) setPicked(v)
    } catch {}
  }, [])
  if (me?.signedIn && me.level) return bandFromLevel(me.level)
  return picked
}

export function rememberBand(band: BandSlug) {
  try { localStorage.setItem(BAND_KEY, band) } catch {}
}

/** Stars a guest earns on this device (not saved anywhere else). */
const GUEST_KEY = 'kx_guest_stars'
export function guestStars(): string[] {
  try { return JSON.parse(localStorage.getItem(GUEST_KEY) || '[]') } catch { return [] }
}
export function addGuestStar(key: string) {
  try {
    const s = new Set(guestStars()); s.add(key)
    localStorage.setItem(GUEST_KEY, JSON.stringify([...s].slice(-500)))
  } catch {}
}
