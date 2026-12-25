import Link from 'next/link'
import type { Metadata } from 'next'
import { kidsModuleCards, kidsTopics } from '@/lib/kids/content'
import { BANDS, type BandSlug } from '@/lib/kids/site'
import { KidsBack } from '@/components/kids/KidsBack'

export const metadata: Metadata = { title: 'Teaching guides for grown-ups' }

export default function TeachingGuides() {
  const topics = kidsTopics()
  const bands = Object.keys(BANDS) as BandSlug[]
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 pt-6 pb-10">
      <KidsBack fallback="/kids/grown-ups" />
      <header className="mt-6">
        <h1 className="text-3xl sm:text-4xl font-black text-[var(--foreground)]">Teaching guides</h1>
        <p className="mt-2 text-lg font-semibold text-theme-muted">
          A guide for every lesson, so you can teach it even if you&apos;ve never taught before: what it covers, words to know,
          questions to ask, things to do away from the screen, and the quiz answers. Each one prints on paper too.
        </p>
        <Link href="/kids/grown-ups/teaching-at-home" className="mt-3 inline-block font-black text-theme-primary">New to teaching at home? Start here →</Link>
      </header>

      {bands.map(band => (
        <section key={band} className="mt-10" aria-labelledby={`b-${band}`}>
          <h2 id={`b-${band}`} className="text-2xl font-black text-[var(--foreground)]"><span aria-hidden="true">{BANDS[band].emoji} </span>{BANDS[band].name}, ages {BANDS[band].ages}</h2>
          <div className="mt-4 space-y-4">
            {topics.map(t => {
              const cards = kidsModuleCards(t.id, BANDS[band].level)
              if (!cards.length) return null
              return (
                <details key={t.id} className="kids-card p-4 sm:p-5">
                  <summary className="cursor-pointer text-lg font-black text-[var(--foreground)]">
                    <span aria-hidden="true">{t.emoji} </span>{t.name} <span className="font-bold text-theme-muted">· {cards.length} guides</span>
                  </summary>
                  <ul className="mt-3 divide-y divide-[var(--border)]">
                    {cards.map(c => (
                      <li key={c.slug}>
                        <Link href={`/kids/grown-ups/teach/${band}/${t.id}/${c.slug}`} className="flex flex-wrap items-baseline justify-between gap-x-3 py-3 font-bold text-[var(--foreground)] hover:text-theme-primary">
                          <span>{c.title}</span>
                          <span className="text-sm font-semibold text-theme-muted">{c.lessons} {c.lessons === 1 ? 'lesson' : 'lessons'}{c.minutes ? ` · ${c.minutes} min` : ''}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </details>
              )
            })}
          </div>
        </section>
      ))}
    </div>
  )
}
