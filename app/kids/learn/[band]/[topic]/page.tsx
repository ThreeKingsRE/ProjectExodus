import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { DEFAULT_CLASSROOMS } from '@/data/modules'
import { isCoreTopic, KIDS_TOPIC_LOOK, kidsModuleCards, kidsTopics } from '@/lib/kids/content'
import { BANDS, isBandSlug } from '@/lib/kids/site'
import { KidsBack } from '@/components/kids/KidsBack'
import { ModuleStars } from '@/components/kids/ModuleStars'

type Props = { params: Promise<{ band: string; topic: string }> }

// All 12 world pages are built ahead of time (2 levels x 6 worlds) and served from the cache.
export function generateStaticParams() {
  return (['sprouts', 'trailblazers'] as const).flatMap(band => kidsTopics().map(t => ({ band, topic: t.id })))
}
export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params
  return { title: isCoreTopic(topic) ? KIDS_TOPIC_LOOK[topic].name : 'Explore' }
}

const SHELF_NAMES: Record<string, string> = {
  fundamentals: 'Start here', 'practical-skills': 'Try it yourself', 'deep-dive': 'Dig deeper', 'real-world': 'Out in the world', projects: 'Make something',
}

export default async function KidsWorld({ params }: Props) {
  const { band, topic } = await params
  if (!isBandSlug(band) || !isCoreTopic(topic)) notFound()
  const look = KIDS_TOPIC_LOOK[topic]
  const cards = kidsModuleCards(topic, BANDS[band].level)
  const shelves = DEFAULT_CLASSROOMS.map(c => ({ ...c, cards: cards.filter(m => m.classroom === c.id) })).filter(s => s.cards.length)
  const loose = cards.filter(m => !DEFAULT_CLASSROOMS.some(c => c.id === m.classroom))
  if (loose.length) shelves.push({ id: 'more', name: 'More', description: '', icon: '', order: 99, cards: loose })
  return (
    <div className={`kids-tone-${look.tone} container mx-auto max-w-6xl px-4 sm:px-6 pt-8 pb-8`}>
      <KidsBack fallback={`/kids/learn/${band}`} />
      <div className="mt-6 text-center">
        <span className="kids-float inline-block text-7xl" aria-hidden="true">{look.emoji}</span>
        <h1 className="kids-pop mt-2 text-4xl sm:text-5xl font-black text-[var(--foreground)]">{look.name}</h1>
        <p className="mt-2 text-lg font-semibold text-theme-muted">{look.tagline}</p>
        <p className="mt-2 inline-block rounded-full bg-amber-300 px-3 py-0.5 text-sm font-black text-amber-950">{BANDS[band].emoji} {BANDS[band].name}</p>
      </div>
      {shelves.map(s => (
        <section key={s.id} className="mt-10">
          <h2 className="mb-4 text-2xl font-black text-[var(--foreground)]">{SHELF_NAMES[s.id] ?? s.name}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.cards.map(m => (
              <Link key={m.slug} href={`/kids/learn/${band}/${topic}/${m.slug}`} className="kids-card group relative flex flex-col p-5">
                <span className="kids-tone-bar absolute inset-x-0 top-0 h-2 rounded-t-[1.5rem]" aria-hidden="true" />
                <span className="mt-1 text-xl font-black text-[var(--foreground)]">{m.title}</span>
                <span className="mt-1 flex-1 font-semibold text-theme-muted">{m.description}</span>
                <span className="mt-3 flex items-center justify-between text-sm font-black">
                  <span className="kids-tone-text">{m.lessons} {m.lessons === 1 ? 'page' : 'pages'}{m.minutes ? ` · about ${m.minutes} min` : ''}</span>
                  <ModuleStars moduleSlug={m.slug} total={m.lessons} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
