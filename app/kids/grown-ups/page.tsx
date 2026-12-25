import Link from 'next/link'
import type { Metadata } from 'next'
import { GrownUpsLink } from '@/components/kids/GrownUpsLink'
import { KidsBack } from '@/components/kids/KidsBack'

export const metadata: Metadata = { title: 'For grown-ups and homeschool families' }

const STEPS = [
  { emoji: '🙋', title: 'Make your grown-up account', text: 'Sign up on Projxodus and confirm your email. Grown-up accounts live on the main site, never on the kids site.' },
  { emoji: '✉️', title: 'Confirm consent', text: 'Read what we keep about your kids (very little), then confirm from the link we email you. That\u2019s what US law (COPPA) asks of us.' },
  { emoji: '🦊', title: 'Add your kids', text: 'A first name or nickname, an animal picture, Sprouts or Trailblazers, and a 4-number PIN. No emails, birthdays or photos.' },
  { emoji: '📋', title: 'Plan and teach', text: 'Plan the week for each kid, teach from the lesson guides, and keep private notes on how each kid is doing.' },
]

const PROMISES = [
  'No messages, chats, comments or posts. Kids can\u2019t contact anyone, and no one can contact them.',
  'No public profiles, no search, no followers.',
  'Grown-up accounts can\u2019t sign in to the kids site at all. Only you see your kids.',
  'No ads, no outside trackers, no selling or sharing of anything about your kids.',
  'You can see, change or delete everything, any time, from your Kids page.',
]

const IDEAS = [
  { emoji: '🗓️', text: 'Plan one world a week: a lesson a day, the quiz on Friday.' },
  { emoji: '🔊', text: 'Younger kids can tap “Read to me” and follow along.' },
  { emoji: '🖍️', text: 'Every “Draw it!” box is a drawing break. Keep the drawings in a nature journal.' },
  { emoji: '🧑‍🤝‍🧑', text: 'Siblings at different ages read the same world at their own level: Sprouts for little ones, Trailblazers for older kids.' },
  { emoji: '🌳', text: 'Take “Try this” boxes outside: compost, plant seeds, follow where the rain goes.' },
]

export default function GrownUps() {
  return (
    <div className="container mx-auto max-w-5xl px-4 sm:px-6 pt-8 pb-8">
      <KidsBack fallback="/kids" />
      <header className="mt-6 text-center">
        <p className="text-5xl" aria-hidden="true">🧑‍🏫</p>
        <h1 className="kids-pop mt-2 text-3xl sm:text-4xl font-black text-[var(--foreground)]">A canvas for learning together</h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg font-semibold text-theme-muted">
          Projxodus Kids is an extra learning tool for home and homeschool: real lessons about energy, water, soil, food and green homes, written for ages 6 to 13. You set the plan, they explore at their own pace, and you learn side by side.
        </p>
        <GrownUpsLink className="kids-big-btn mt-6">Open my Kids page</GrownUpsLink>
      </header>

      <section className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link href="/kids/grown-ups/teach" className="kids-card block p-5">
          <span className="block text-3xl" aria-hidden="true">📖</span>
          <span className="mt-2 block text-xl font-black text-[var(--foreground)]">Teaching guides</span>
          <span className="mt-1 block font-semibold text-theme-muted">A guide for every lesson: what to read, what to ask, what to do, and the answers. Ready to print.</span>
        </Link>
        <Link href="/kids/grown-ups/teaching-at-home" className="kids-card block p-5">
          <span className="block text-3xl" aria-hidden="true">🏡</span>
          <span className="mt-2 block text-xl font-black text-[var(--foreground)]">Teaching at home</span>
          <span className="mt-1 block font-semibold text-theme-muted">New to it? A short, calm guide: a simple week, teaching kids of different ages, and keeping records.</span>
        </Link>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-black text-[var(--foreground)]">How it works</h2>
        <ol className="grid gap-4 sm:grid-cols-2">
          {STEPS.map((s, i) => (
            <li key={s.title} className="kids-card p-5">
              <p className="text-4xl" aria-hidden="true">{s.emoji}</p>
              <p className="mt-2 text-xl font-black text-[var(--foreground)]">{i + 1}. {s.title}</p>
              <p className="mt-1 font-semibold text-theme-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12 kids-card p-6">
        <h2 className="text-2xl font-black text-[var(--foreground)]"><span aria-hidden="true">🛡️ </span>Our safety promises</h2>
        <ul className="mt-3 space-y-2">
          {PROMISES.map(p => <li key={p} className="flex gap-2 font-semibold text-[var(--foreground)]"><span aria-hidden="true">✅</span>{p}</li>)}
        </ul>
        <Link href="/kids/privacy" className="mt-4 inline-block font-black text-theme-primary">Read the full kids&apos; privacy notice →</Link>
      </section>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-black text-[var(--foreground)]">Homeschool ideas</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {IDEAS.map(i => (
            <li key={i.text} className="kids-card flex gap-3 p-4 font-semibold text-[var(--foreground)]"><span className="text-3xl" aria-hidden="true">{i.emoji}</span>{i.text}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}
