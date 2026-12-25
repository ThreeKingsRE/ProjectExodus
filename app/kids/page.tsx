import Link from 'next/link'
import { kidsTopics } from '@/lib/kids/content'
import { BandDoors } from '@/components/kids/BandDoors'
import { KidPlan } from '@/components/kids/KidPlan'
import { KidsHello } from '@/components/kids/KidsHello'
import { Mascot } from '@/components/kids/Mascot'

// The playground's front door. Static: the parts that know who's signed in load in the browser.
export default function KidsHome() {
  const topics = kidsTopics()
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-8">
      {/* Calm by design: one friendly picture, short words, lots of room, nothing that moves */}
      <section className="mx-auto max-w-3xl text-center">
        <Mascot className="mb-2" />
        <h1 className="mt-2 text-3xl sm:text-5xl font-black tracking-tight text-[var(--foreground)]">
          The Learning Playground
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-lg font-semibold text-theme-muted">
          Learn about sun, water, gardens and homes, at your own pace, with your grown-ups.
        </p>
        <KidsHello />
      </section>

      <section className="mx-auto mt-10 max-w-4xl">
        <h2 className="mb-4 text-center text-2xl sm:text-3xl font-black text-[var(--foreground)]">Which explorer are you?</h2>
        <BandDoors />
      </section>

      <section className="mx-auto mt-10 max-w-4xl">
        <KidPlan compact />
      </section>

      <section className="mx-auto mt-12 max-w-6xl">
        <h2 className="mb-2 text-center text-2xl sm:text-3xl font-black text-[var(--foreground)]"><span aria-hidden="true">🗺️ </span>The adventure map</h2>
        <p className="mb-6 text-center font-semibold text-theme-muted">Six worlds to explore.</p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map(t => (
            <Link key={t.id} href={`/kids/learn?world=${t.id}`} className={`kids-card kids-tone-${t.tone} group relative overflow-hidden p-5`}>
              <span className="kids-tone-bar absolute inset-x-0 top-0 h-1.5" aria-hidden="true" />
              <span className="mt-2 block text-4xl" aria-hidden="true">{t.emoji}</span>
              <span className="mt-3 block text-xl font-black text-[var(--foreground)]">{t.name}</span>
              <span className="mt-1 block font-semibold text-theme-muted">{t.tagline}</span>
              <span className="kids-tone-text mt-3 block text-sm font-black">{t.modules} adventures →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-14 max-w-5xl">
        <Link href="/kids/library" className="kids-card group grid gap-5 p-6 sm:grid-cols-[auto_1fr] sm:items-center">
          <span className="text-5xl text-center" aria-hidden="true">📚</span>
          <span>
            <span className="block text-2xl font-black text-[var(--foreground)]">The Story Library</span>
            <span className="mt-1 block font-semibold text-theme-muted">Picture books by real authors and artists. Tap “Read to me” and follow along, word by word.</span>
            <span className="mt-2 block font-black text-theme-primary">Open the library →</span>
          </span>
        </Link>
      </section>

      <section className="mx-auto mt-8 max-w-5xl">
        <div className="kids-card grid gap-5 p-6 sm:grid-cols-[auto_1fr] sm:items-center">
          <span className="text-5xl text-center" aria-hidden="true">🧑‍🏫</span>
          <div>
            <h2 className="text-2xl font-black text-[var(--foreground)]">Grown-ups and homeschool families</h2>
            <p className="mt-1 font-semibold text-theme-muted">
              Teach your kids at home with ready-made lesson guides, a weekly plan and notes on how each kid is doing. Kids can&apos;t chat or post, and no stranger can reach them.
            </p>
            <Link href="/kids/grown-ups" className="kids-big-btn mt-4">How it works</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
