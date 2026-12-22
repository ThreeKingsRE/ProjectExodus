import type { CSSProperties } from 'react'
import { showNewEldersden } from './riverknoll-release'

/**
 * Colors for the initiative page layout. Every initiative follows the site theme,
 * except Riverknoll Renewal, which keeps its own warm orange palette (a nod to RIT).
 */
const riverknoll = {
  '--init-bg': '#ffffff',
  '--init-ink': '#1f1b16',
  '--init-mut': '#6f685d',
  '--init-line': '#ece5d8',
  '--init-tint': '#faf6ef',
  '--init-acc': '#b8500c',
  '--init-accink': '#9c4208',
  '--init-pill': '#f6ece2',
  '--init-on-acc': '#ffffff',
  '--init-dark': '#1f1b16',
  '--init-on-dark': '#ffffff',
} as const

/** EldersDEN (Dec 22): the same layout as Riverknoll with its own calm green, white by day. */
const eldersden = {
  '--init-bg': '#ffffff',
  '--init-ink': '#1b2228',
  '--init-mut': '#5f6b72',
  '--init-line': '#e3e8e8',
  '--init-tint': '#f4f7f6',
  '--init-acc': '#2f6f62',
  '--init-accink': '#245a4f',
  '--init-pill': '#e6f0ed',
  '--init-on-acc': '#ffffff',
  '--init-dark': '#1b2830',
  '--init-on-dark': '#ffffff',
} as const

const siteTheme = {
  '--init-bg': 'var(--background)',
  '--init-ink': 'var(--foreground)',
  '--init-mut': 'var(--muted-foreground)',
  '--init-line': 'var(--border)',
  '--init-tint': 'var(--muted)',
  '--init-acc': 'var(--primary)',
  '--init-accink': 'var(--primary)',
  '--init-pill': 'color-mix(in srgb, var(--primary) 14%, var(--background))',
  '--init-on-acc': 'var(--primary-foreground)',
  '--init-dark': 'var(--foreground)',
  '--init-on-dark': 'var(--background)',
} as const

export function initiativeThemeStyle(slug: string | undefined): CSSProperties {
  return (slug === 'riverknoll-renewal' ? riverknoll : slug === 'eldersden' && showNewEldersden(slug) ? eldersden : siteTheme) as CSSProperties
}

/**
 * Props for the element that carries an initiative's colors. Riverknoll also gets a marker so
 * app/globals.css can swap in its dark palette when the site is in its night theme.
 */
export function initiativeThemeProps(slug: string | undefined) {
  return {
    style: initiativeThemeStyle(slug),
    ...(slug === 'riverknoll-renewal' ? { 'data-initiative-theme': 'riverknoll' } : slug === 'eldersden' && showNewEldersden(slug) ? { 'data-initiative-theme': 'eldersden' } : {}),
  }
}
