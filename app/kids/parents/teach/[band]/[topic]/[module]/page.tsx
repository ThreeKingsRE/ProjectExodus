import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { findKidsModule, isCoreTopic, KIDS_TOPIC_LOOK, kidsGuide } from '@/lib/kids/content'
import { BANDS, isBandSlug, type BandSlug } from '@/lib/kids/site'
import { KidsBack } from '@/components/kids/KidsBack'
import { PrintButton } from '@/components/kids/grownup/PrintButton'

type Props = { params: Promise<{ band: string; topic: string; module: string }> }

// Built the first time someone opens a guide, then served from the cache
export function generateStaticParams() {
  return []
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic, module } = await params
  const m = findKidsModule(topic, module)
  return { title: m ? `Teaching guide: ${m.title}` : 'Teaching guide' }
}

// Activities that fit any lesson, for days when a lesson has no hands-on part of its own
const ANY_LESSON = [
  { title: 'Teach it back', text: 'Your kid teaches the lesson to you, a sibling or a stuffed animal. Teaching is the best test of understanding.' },
  { title: 'Draw and tell', text: 'Draw one thing from the lesson, then tell you about the drawing. Write their words under it and keep it in a folder.' },
  { title: 'Look outside', text: 'Take a short walk and look for one thing from the lesson: the sun on a roof, a puddle, a garden, a recycling bin.' },
  { title: 'One question', text: 'Write down one question the lesson made them wonder about. Look up the answer together later this week.' },
]

const STEPS = [
  { title: 'Get ready (5 minutes)', text: 'Skim this guide. Have paper and crayons or pencils nearby. No other prep needed.' },
  { title: 'Read together', text: 'Read one part at a time, out loud or with “Read to me”. Stop at the end of each part.' },
  { title: 'Tell it back', text: 'Ask your kid to tell you what that part was about in their own words. Listen without correcting. Then try a question or two from the list.' },
  { title: 'Do it', text: 'Pick one activity or drawing. Hands and feet help ideas stick.' },
  { title: 'Check and note', text: 'Do the quiz together, then write a line in your notes on your Kids page: what they enjoyed, what to come back to.' },
]

export default async function TeachingGuide({ params }: Props) {
  const { band, topic, module } = await params
  if (!isBandSlug(band) || !isCoreTopic(topic)) notFound()
  const m = findKidsModule(topic, module)
  if (!m) notFound()
  const g = kidsGuide(m, BANDS[band].level, topic)
  if (!g.lessons.length) notFound()
  const look = KIDS_TOPIC_LOOK[topic]
  const other = (Object.keys(BANDS) as BandSlug[]).find(b => b !== band)!
  const otherHas = kidsGuide(m, BANDS[other].level, topic).lessons.length > 0
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

  return (
    <div className="kids-guide container mx-auto max-w-3xl px-4 sm:px-6 pt-6 pb-10">
      <div className="kx-no-print flex flex-wrap items-center justify-between gap-3">
        <KidsBack fallback="/kids/parents/teach" />
        <PrintButton />
      </div>

      <header className="mt-6">
        <p className="font-bold text-theme-muted"><span aria-hidden="true">{look.emoji} </span>{look.name} · {BANDS[band].name}, ages {BANDS[band].ages}</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-black text-[var(--foreground)]">Teaching guide: {g.title}</h1>
        {g.description && <p className="mt-2 text-lg font-semibold text-theme-muted">{g.description}</p>}
        <p className="mt-2 font-bold text-[var(--foreground)]">{g.lessons.length} {g.lessons.length === 1 ? 'lesson' : 'lessons'}{g.minutes ? `, about ${g.minutes} minutes in all` : ''}{g.quiz.length ? `, and a ${g.quiz.length}-question quiz` : ''}</p>
        <div className="kx-no-print mt-4 flex flex-wrap gap-3">
          <Link href={`/kids/learn/${band}/${topic}/${m.slug}`} className="kids-big-btn text-base">Open the lesson</Link>
          {otherHas && <Link href={`/kids/parents/teach/${other}/${topic}/${m.slug}`} className="kids-big-btn kids-quiet text-base">{BANDS[other].name} version (ages {BANDS[other].ages})</Link>}
        </div>
      </header>

      <section className="kids-card mt-8 p-5 sm:p-6">
        <h2 className="text-xl sm:text-2xl font-black text-[var(--foreground)]">How to teach it</h2>
        <ol className="mt-3 space-y-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="grid grid-cols-[2rem_1fr] gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--muted)] font-black text-[var(--foreground)]">{i + 1}</span>
              <span><span className="block font-black text-[var(--foreground)]">{s.title}</span><span className="block font-semibold text-theme-muted">{s.text}</span></span>
            </li>
          ))}
        </ol>
      </section>

      {g.lessons.map((l, i) => (
        <section key={l.id} className="kids-card mt-6 p-5 sm:p-6" aria-labelledby={`l-${l.id}`}>
          <p className="text-sm font-bold uppercase tracking-wide text-theme-muted">Lesson {i + 1}{l.minutes ? ` · about ${l.minutes} minutes` : ''}</p>
          <h2 id={`l-${l.id}`} className="mt-1 text-xl sm:text-2xl font-black text-[var(--foreground)]">{l.title}</h2>

          {l.parts.length > 1 && (
            <Block title="What you'll read about">
              <p className="font-semibold text-[var(--foreground)]">{l.parts.join(' · ')}</p>
            </Block>
          )}
          {l.bigIdeas.length > 0 && (
            <Block title="Big ideas">
              <ul className="list-disc space-y-1 pl-5 font-semibold text-[var(--foreground)]">{l.bigIdeas.map(b => <li key={b}>{b}</li>)}</ul>
            </Block>
          )}
          {l.words.length > 0 && (
            <Block title="Words to know">
              <p className="flex flex-wrap gap-2">{l.words.map(w => <span key={w} className="rounded-full border-2 border-[var(--border)] px-3 py-1 font-bold text-[var(--foreground)]">{w}</span>)}</p>
            </Block>
          )}
          <Block title="Questions to ask">
            <ul className="list-disc space-y-1 pl-5 font-semibold text-[var(--foreground)]">{l.ask.map(q => <li key={q}>{q}</li>)}</ul>
          </Block>
          {l.wonder.length > 0 && (
            <Block title="Wonder together">
              <ul className="list-disc space-y-1 pl-5 font-semibold text-[var(--foreground)]">{l.wonder.map(w => <li key={w}>{w}</li>)}</ul>
            </Block>
          )}
          {l.activities.map(a => (
            <Block key={a.title} title={`Try it together: ${a.title}`}>
              <ul className="list-disc space-y-1 pl-5 font-semibold text-[var(--foreground)]">{a.steps.map(s => <li key={s}>{s}</li>)}</ul>
            </Block>
          ))}
          {l.drawIt.length > 0 && (
            <Block title="Draw it (no screen needed)">
              <ul className="list-disc space-y-1 pl-5 font-semibold text-[var(--foreground)]">{l.drawIt.map(d => <li key={d}>{d}</li>)}</ul>
            </Block>
          )}
        </section>
      ))}

      {g.quiz.length > 0 && (
        <section className="kids-card mt-6 p-5 sm:p-6">
          <h2 className="text-xl sm:text-2xl font-black text-[var(--foreground)]">Quiz answers (for you)</h2>
          <p className="mt-1 font-semibold text-theme-muted">The same questions your kid sees after the lesson. Tap a question to see its answer.</p>
          <ol className="mt-3 space-y-2">
            {g.quiz.map((q, i) => (
              <li key={q.id}>
                <details className="rounded-xl border-2 border-[var(--border)] p-3">
                  <summary className="cursor-pointer font-bold text-[var(--foreground)]">{i + 1}. {q.question}</summary>
                  <p className="mt-2 font-semibold text-[var(--foreground)]">Answer: {LETTERS[q.correctIndex]}. {q.options[q.correctIndex]}</p>
                  {q.explanation && <p className="mt-1 font-semibold text-theme-muted">{q.explanation}</p>}
                </details>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="kids-card mt-6 p-5 sm:p-6">
        <h2 className="text-xl sm:text-2xl font-black text-[var(--foreground)]">Activities for any lesson</h2>
        <ul className="mt-3 space-y-2">
          {ANY_LESSON.map(a => <li key={a.title} className="font-semibold text-[var(--foreground)]"><span className="font-black">{a.title}:</span> {a.text}</li>)}
        </ul>
      </section>

      <section className="kids-card mt-6 p-5 sm:p-6">
        <h2 className="text-xl sm:text-2xl font-black text-[var(--foreground)]">Teaching more than one kid</h2>
        <p className="mt-2 font-semibold text-[var(--foreground)]">
          Read this world together, then let each kid go deeper at their own level: Sprouts for ages 6 to 10, Trailblazers for 11 to 13.
          Older kids can read a part to younger ones, or help with the activity.
        </p>
        <Link href="/kids/parents/teaching-at-home" className="kx-no-print mt-3 inline-block font-black text-theme-primary">More on teaching at home →</Link>
      </section>
    </div>
  )
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mt-4">
      <h3 className="mb-1 font-black text-[var(--foreground)]">{title}</h3>
      {children}
    </div>
  )
}
