import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { kidsTopics } from '@/lib/kids/content'
import { BANDS, isBandSlug } from '@/lib/kids/site'
import { KidsBack } from '@/components/kids/KidsBack'

type Props = { params: Promise<{ band: string }> }

export function generateStaticParams() {
  return [{ band: 'sprouts' }, { band: 'trailblazers' }]
}
export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { band } = await params
  return { title: isBandSlug(band) ? `${BANDS[band].name} map` : 'Explore' }
}

export default async function BandMap({ params }: Props) {
  const { band } = await params
  if (!isBandSlug(band)) notFound()
  const b = BANDS[band]
  const topics = kidsTopics()
  const other = band === 'sprouts' ? 'trailblazers' : 'sprouts'
  return (
    <div className="container mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <KidsBack fallback="/kids" />
        <Link href={`/kids/learn/${other}`} className="kids-big-btn kids-quiet text-base">Switch to {BANDS[other].emoji} {BANDS[other].name}</Link>
      </div>
      <div className="mt-6 text-center">
        <p className="inline-block rounded-full bg-amber-300 px-4 py-1 text-sm font-black text-amber-950">{b.emoji} {b.name} · ages {b.ages}</p>
        <h1 className="kids-pop mt-3 text-4xl sm:text-5xl font-black text-[var(--foreground)]">Where to today?</h1>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {topics.map((t, i) => (
          <Link key={t.id} href={`/kids/learn/${band}/${t.id}`} className={`kids-card kids-tone-${t.tone} kids-pop group relative overflow-hidden p-6`} style={{ animationDelay: `${i * 60}ms` }}>
            <span className="kids-tone-bar absolute inset-x-0 top-0 h-3" aria-hidden="true" />
            <span className="kids-wiggle-hover mt-2 block text-6xl" aria-hidden="true">{t.emoji}</span>
            <span className="mt-3 block text-2xl font-black text-[var(--foreground)]">{t.name}</span>
            <span className="mt-1 block font-semibold text-theme-muted">{t.tagline}</span>
            <span className="kids-tone-text mt-3 block font-black">{t.modules} adventures →</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
