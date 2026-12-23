/**
 * Projxodus Kids lives in this same app, under app/kids. On kids.projxodus.com any other page
 * address is sent to its /kids twin (next.config.ts), and the kids pages link with their /kids
 * prefix, so the same links work on the kids host, on projxodus.com/kids and on previews.
 *
 * NEXT_PUBLIC_KIDS_ORIGIN is the switch for go-live: once kids.projxodus.com is added in Vercel
 * and its DNS record exists, set it to https://kids.projxodus.com and redeploy. Until then every
 * link to the kids site stays on the current host at /kids, so nothing points at a dead domain.
 */
export const KIDS_HOST = 'kids.projxodus.com'

/** https://kids.projxodus.com once the domain is live, else '' (same host, /kids paths). */
export function kidsOrigin(): string {
  const v = process.env.NEXT_PUBLIC_KIDS_ORIGIN?.trim()
  if (!v) return ''
  try {
    const u = new URL(v)
    return u.protocol === 'https:' || u.hostname === 'localhost' ? u.origin : ''
  } catch {
    return ''
  }
}

/** A link to a kids page (path starts with /kids). */
export function kidsUrl(path: string): string {
  const p = path.startsWith('/kids') ? path : `/kids${path.startsWith('/') ? '' : '/'}${path}`
  return `${kidsOrigin()}${p}`
}

/** The main site, for links from the kids site to the grown-ups' area. */
export const MAIN_ORIGIN = 'https://www.projxodus.com'

/** In the browser: is this page on the kids domain? */
export function onKidsHost(): boolean {
  return typeof window !== 'undefined' && window.location.hostname === KIDS_HOST
}

/** In the browser: a main-site path, made absolute when we're on the kids domain. */
export function mainSiteHref(path: string): string {
  return onKidsHost() ? `${MAIN_ORIGIN}${path}` : path
}

/** Friendly names for the two kids' reading levels. */
export const BANDS = {
  sprouts: { level: 'ELEMENTARY', name: 'Sprouts', ages: '6 to 10', emoji: '🌱', blurb: 'Stories, games and big pictures' },
  trailblazers: { level: 'MIDDLE_SCHOOL', name: 'Trailblazers', ages: '11 to 13', emoji: '🧭', blurb: 'Real science, real examples' },
} as const
export type BandSlug = keyof typeof BANDS
export type KidLevel = (typeof BANDS)[BandSlug]['level']
export function bandFromLevel(level: string): BandSlug {
  return level === 'MIDDLE_SCHOOL' ? 'trailblazers' : 'sprouts'
}
export function isBandSlug(v: string): v is BandSlug {
  return v === 'sprouts' || v === 'trailblazers'
}
