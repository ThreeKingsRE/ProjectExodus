'use client'

import Link from 'next/link'
import { WordMatch } from './story/WordMatch'
import { LessonNotes } from './GrowBook'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { KidsLesson, KidsQuizQuestion } from '@/lib/kids/content'
import type { BandSlug } from '@/lib/kids/site'
import { KidsBack } from './KidsBack'
import { forgetKidPlan, useKidPlan } from './KidPlan'
import { addGuestStar, guestStars } from './useKid'
import { KidsQuiz } from './KidsQuiz'
import { Celebrate } from './Celebrate'
import { E } from './a11y/E'
import { announce, kidsSpeak } from '@/lib/kids/a11y'

interface Props {
  band: BandSlug
  topic: string
  topicName: string
  topicEmoji: string
  moduleSlug: string
  title: string
  description: string
  lessons: KidsLesson[]
  quiz: KidsQuizQuestion[]
  /** A story's words, for the Word match game after the last page */
  words?: { word: string; meaning: string }[]
  /** The same story as a page-by-page picture book */
  bookHref?: string
}

/** One page at a time, big buttons, a star for each page, a quiz at the end, and "Read to me". */
export function LessonPlayer({ band, topic, topicName, topicEmoji, moduleSlug, title, description, lessons, quiz, words, bookHref }: Props) {
  const { me, data } = useKidPlan()
  const [page, setPage] = useState(0) // lessons.length = the quiz
  const [guestDone, setGuestDone] = useState<string[]>([])
  const [savedNow, setSavedNow] = useState<string[]>([])
  const [party, setParty] = useState(0)
  const [speaking, setSpeaking] = useState(false)
  const top = useRef<HTMLDivElement>(null)
  const body = useRef<HTMLDivElement>(null)

  useEffect(() => { setGuestDone(guestStars()) }, [])
  useEffect(() => () => { if (typeof window !== 'undefined') window.speechSynthesis?.cancel() }, [])

  const done = useMemo(() => {
    const s = new Set<string>(savedNow)
    if (me?.signedIn) data?.progress.filter(p => p.moduleSlug === moduleSlug).forEach(p => s.add(p.lessonId))
    else guestDone.filter(k => k.startsWith(`${moduleSlug}:`)).forEach(k => s.add(k.slice(moduleSlug.length + 1)))
    return s
  }, [me?.signedIn, data, guestDone, savedNow, moduleSlug])

  const stars = lessons.filter(l => done.has(l.id)).length
  const onQuiz = page >= lessons.length
  const lesson = lessons[Math.min(page, lessons.length - 1)]

  function go(to: number) {
    window.speechSynthesis?.cancel()
    setSpeaking(false)
    setPage(to)
    top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  async function earn(lessonId: string) {
    setParty(p => p + 1)
    announce(lessonId === 'quiz' ? 'You won the trophy!' : 'You earned a star!')
    if (done.has(lessonId)) return
    setSavedNow(s => [...s, lessonId])
    if (me?.signedIn) {
      forgetKidPlan()
      await fetch('/api/kids/progress', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ topic, moduleSlug, lessonId }) }).catch(() => {})
    } else {
      addGuestStar(`${moduleSlug}:${lessonId}`)
    }
  }

  function readAloud() {
    const synth = window.speechSynthesis
    if (!synth) return
    if (speaking) { synth.cancel(); setSpeaking(false); return }
    const text = body.current?.innerText || ''
    if (!text) return
    kidsSpeak(`${lesson.title}. ${text}`, { onEnd: () => setSpeaking(false) })
    setSpeaking(true)
  }

  return (
    <div ref={top} className="container mx-auto max-w-4xl px-4 sm:px-6 pt-6 pb-8 scroll-mt-24">
      <Celebrate trigger={party} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <KidsBack fallback={`/kids/learn/${band}/${topic}`} />
        <span className="rounded-full bg-[var(--card)] px-4 py-2 font-black text-[var(--foreground)] shadow">
          {topicEmoji} {topicName} · ⭐ {stars}/{lessons.length}
        </span>
      </div>

      <header className="mt-6 text-center">
        <h1 className="kids-pop text-3xl sm:text-5xl font-black text-[var(--foreground)]">{title}</h1>
        {description && <p className="mx-auto mt-2 max-w-2xl text-lg font-semibold text-theme-muted">{description}</p>}
      </header>

      {/* Page dots: a trail of stepping stones */}
      <nav aria-label="Pages" className="mt-6 flex flex-wrap justify-center gap-2">
        {lessons.map((l, i) => (
          <button key={l.id} type="button" onClick={() => go(i)} aria-label={`Page ${i + 1}: ${l.title}${done.has(l.id) ? ', star earned' : ''}`} aria-current={page === i ? 'step' : undefined}
            className={`h-12 w-12 rounded-full border-4 text-lg font-black transition-transform hover:scale-110 ${page === i ? 'kids-tone-ring bg-[var(--card)] scale-110' : 'border-[var(--border)] bg-[var(--muted)]'}`}>
            <span aria-hidden="true">{done.has(l.id) ? '⭐' : i + 1}</span>
          </button>
        ))}
        {quiz.length > 0 && (
          <button type="button" onClick={() => go(lessons.length)} aria-label="Quiz" aria-current={onQuiz ? 'step' : undefined}
            className={`h-12 rounded-full border-4 px-4 text-lg font-black ${onQuiz ? 'kids-tone-ring bg-[var(--card)]' : 'border-[var(--border)] bg-[var(--muted)]'}`}>
            <span aria-hidden="true">{done.has('quiz') ? '🏆' : '❓'} </span>Quiz
          </button>
        )}
      </nav>

      {!onQuiz ? (
        <article className="kids-card kids-lesson mt-6 p-5 sm:p-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-black text-[var(--foreground)]">{lesson.title}</h2>
            <button type="button" onClick={readAloud} aria-pressed={speaking} className="kids-big-btn kids-quiet text-base">
              {speaking ? <><E>⏹️</E>Stop reading</> : <><E>🔊</E>Read to me</>}
            </button>
          </div>
          {bookHref && (
            <p className="mb-4"><Link href={bookHref} className="kids-inline-link font-black text-theme-primary underline">Read it as a picture book, one page at a time</Link></p>
          )}
          <div ref={body} dangerouslySetInnerHTML={{ __html: lesson.html }} />
          {words && page === lessons.length - 1 && <WordMatch words={words} />}
          {page === lessons.length - 1 && <LessonNotes title={title} />}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {page > 0 && <button type="button" onClick={() => go(page - 1)} className="kids-big-btn kids-quiet"><E>⬅️</E>Last page</button>}
            <button type="button" onClick={() => earn(lesson.id)} className="kids-big-btn">
              <E>⭐</E>{done.has(lesson.id) ? 'Got my star!' : 'I finished this page!'}
            </button>
            {page < lessons.length - 1 || quiz.length > 0 ? (
              <button type="button" onClick={() => go(page + 1)} className="kids-big-btn kids-quiet">
                {page < lessons.length - 1 ? 'Next page' : 'Quiz time'}<span aria-hidden="true"> ➡️</span>
              </button>
            ) : (
              <Link href={`/kids/learn/${band}/${topic}`} className="kids-big-btn kids-quiet"><E>🗺️</E>Back to the map</Link>
            )}
          </div>
          {me && !me.signedIn && (
            <p className="mt-5 text-center text-sm font-bold text-theme-muted">
              Your stars are saved on this device only. <Link href="/kids/signin" className="kids-inline-link text-theme-primary underline">Sign in</Link> to keep them everywhere.
            </p>
          )}
        </article>
      ) : (
        <KidsQuiz questions={quiz} alreadyWon={done.has('quiz')} onWin={() => earn('quiz')}
          doneHref={`/kids/learn/${band}/${topic}`} />
      )}
    </div>
  )
}
