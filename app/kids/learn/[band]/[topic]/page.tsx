import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { DEFAULT_CLASSROOMS } from '@/data/modules'
import { isCoreTopic, KIDS_TOPIC_LOOK, kidsModuleCards, kidsTopics } from '@/lib/kids/content'
import { CAST, WORLD_LEAD } from '@/lib/kids/story/cast'
import type { CastId } from '@/lib/kids/story/types'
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
        <span className="inline-block text-5xl" aria-hidden="true">{look.emoji}</span>
        <h1 className="kids-pop mt-2 text-3xl sm:text-4xl font-black text-[var(--foreground)]">{look.name}</h1>
        <p className="mt-2 text-lg font-semibold text-theme-muted">{look.tagline}</p>
        <p className="mt-2 inline-block rounded-full bg-amber-300 px-3 py-0.5 text-sm font-black text-amber-950">{BANDS[band].emoji} {BANDS[band].name}</p>
      </div>
      <MeetTheFriends topic={topic} band={band} />
      {shelves.map(s => (
        <section key={s.id} className="mt-10">
          <h2 className="mb-4 text-2xl font-black text-[var(--foreground)]">{SHELF_NAMES[s.id] ?? s.name}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.cards.map(m => (
              <Link key={m.slug} href={`/kids/learn/${band}/${topic}/${m.slug}`} className="kids-card group relative flex flex-col p-5">
                <span className="kids-tone-bar absolute inset-x-0 top-0 h-2 rounded-t-[1.5rem]" aria-hidden="true" />
                <span className="mt-1 text-xl font-black text-[var(--foreground)]">{m.title}</span>
                {m.story && m.topicTitle !== m.title && <span className="text-sm font-black text-theme-muted">About: {m.topicTitle}</span>}
                <span className="mt-1 flex-1 font-semibold text-theme-muted">{m.description}</span>
                <span className="mt-3 flex items-center justify-between text-sm font-black">
                  <span className="kids-tone-text">{m.story ? 'Story' : `${m.lessons} ${m.lessons === 1 ? 'page' : 'pages'}`}{m.minutes ? ` · about ${m.minutes} min` : ''}</span>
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

/** The friends of Willow Bend at this age: who leads this world's book, and who else is in it. */
function MeetTheFriends({ topic, band }: { topic: string; band: 'sprouts' | 'trailblazers' }) {
  const leadId = WORLD_LEAD[topic as keyof typeof WORLD_LEAD]
  if (!leadId) return null
  const ids = [leadId, ...(Object.keys(CAST) as CastId[]).filter(id => id !== leadId)]
  return (
    <section aria-labelledby="meet" className="kids-card mt-8 p-5 sm:p-6">
      <h2 id="meet" className="text-2xl font-black text-[var(--foreground)]">Meet the friends of Willow Bend</h2>
      <p className="mt-1 font-semibold text-theme-muted">
        Every chapter here is a story with {CAST[leadId].name}{band === 'sprouts' ? ', about 8 years old,' : ', now about 12,'} and friends. They grow up as you do.
      </p>
      <Friend id={leadId} band={band} lead />
      <details className="mt-3">
        <summary className="cursor-pointer font-black text-theme-primary">Meet everyone in Willow Bend</summary>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ids.slice(1).map(id => <li key={id}><Friend id={id} band={band} /></li>)}
        </ul>
      </details>
    </section>
  )
}

function Friend({ id, band, lead }: { id: CastId; band: 'sprouts' | 'trailblazers'; lead?: boolean }) {
  return (
    <div className={`flex gap-3 rounded-xl bg-[var(--muted)] p-3 ${lead ? "mt-4" : ""}`}>
      <span className="text-3xl" aria-hidden="true">{CAST[id].emoji}</span>
      <span>
        <span className="block font-black text-[var(--foreground)]">{CAST[id].name}{lead ? ' (leads this book)' : ''}</span>
        <span className="block text-sm font-semibold text-theme-muted">{CAST[id].is[band]}</span>
      </span>
    </div>
  )
}
