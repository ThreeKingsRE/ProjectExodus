'use client'

// One question per screen, in glass. Back and forward arrows, swipe on phones,
// keyboard (arrows, 1–5 or A–E, Enter), tappable progress steps, a review screen
// before the result, and progress kept on this device if you leave mid-way.

import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, Loader2, Pencil, RotateCcw } from 'lucide-react'

export interface StepQuestion { q: string; choices: string[]; colors?: string[]; topic?: string }

type Saved = { answers: (number | null)[]; index: number }

export function SurveyStepper({ id, questions, onDone, busy, error, accent = 'var(--primary)', hint }: {
  /** Key for keeping progress on this device */
  id: string
  questions: StepQuestion[]
  onDone: (answers: number[]) => void
  busy?: boolean
  error?: string | null
  accent?: string
  hint?: string
}) {
  const n = questions.length
  const key = `projxodus-survey-${id}`
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(n).fill(null))
  const [index, setIndex] = useState(0)
  const [review, setReview] = useState(false)
  const [backToReview, setBackToReview] = useState(false)
  const [dir, setDir] = useState<'next' | 'prev'>('next')
  const [resumed, setResumed] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const advance = useRef<ReturnType<typeof setTimeout> | null>(null)
  const touch = useRef<{ x: number; y: number } | null>(null)
  const box = useRef<HTMLDivElement | null>(null)
  const done = answers.every((a) => a !== null)
  const answered = answers.filter((a) => a !== null).length
  const scale = !!questions[0]?.colors

  // pick up where you left off
  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(key) || 'null') as Saved | null
      if (s && Array.isArray(s.answers) && s.answers.length === n && s.answers.some((a) => a !== null)) {
        setAnswers(s.answers); setIndex(Math.min(n - 1, Math.max(0, s.index | 0))); setResumed(true)
        if (s.answers.every((a) => a !== null)) setReview(true)
      }
    } catch { /* nothing saved */ }
  }, [key, n])
  useEffect(() => {
    if (submitted) return
    if (answers.some((a) => a !== null)) localStorage.setItem(key, JSON.stringify({ answers, index } satisfies Saved))
  }, [answers, index, key, submitted])
  useEffect(() => () => { if (advance.current) clearTimeout(advance.current) }, [])
  // Keep the whole question on screen. On phones the card sits right under the
  // site's top bar, so the question and every answer fit without scrolling.
  useEffect(() => {
    const el = box.current
    if (!el) return
    const head = document.querySelector('header')
    const want = (head ? Math.max(0, head.getBoundingClientRect().bottom) : 0) + 6
    const top = el.getBoundingClientRect().top
    const phone = window.innerWidth < 768
    if (phone ? Math.abs(top - want) > 4 : top < 0 || top > window.innerHeight * 0.5) window.scrollBy({ top: top - (phone ? want : 80), behavior: 'smooth' })
  }, [index, review])

  const go = useCallback((to: number) => {
    if (advance.current) clearTimeout(advance.current)
    if (to >= n) { setDir('next'); setReview(true); return }
    if (to < 0) return
    setDir(to >= index ? 'next' : 'prev'); setReview(false); setIndex(to)
  }, [index, n])
  const next = useCallback(() => {
    if (answers[index] === null) return
    if (backToReview) { setBackToReview(false); setDir('next'); setReview(true); return }
    go(index + 1)
  }, [answers, index, backToReview, go])
  const prev = useCallback(() => {
    if (review) { setReview(false); setDir('prev'); return }
    go(index - 1)
  }, [review, go, index])

  const pick = useCallback((c: number) => {
    setAnswers((a) => { const b = [...a]; b[index] = c; return b })
    if (advance.current) clearTimeout(advance.current)
    advance.current = setTimeout(() => {
      if (backToReview) { setBackToReview(false); setDir('next'); setReview(true) } else go(index + 1)
    }, 260)
  }, [index, backToReview, go])

  const startOver = () => {
    localStorage.removeItem(key); setAnswers(Array(n).fill(null)); setIndex(0); setReview(false); setResumed(false); setBackToReview(false); setDir('prev')
  }
  const finish = useCallback(() => {
    if (!done) return
    setSubmitted(true); localStorage.removeItem(key)
    onDone(answers as number[])
  }, [done, key, onDone, answers])

  // keyboard: arrows move, 1–5 or A–E answer, Enter sends from the review
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (busy || submitted || e.metaKey || e.ctrlKey || e.altKey) return
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      if (e.key === 'ArrowRight') { e.preventDefault(); if (!review) next() }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); prev() }
      else if (e.key === 'Enter' && review && done && t?.tagName !== 'BUTTON') { e.preventDefault(); finish() }
      else if (!review) {
        const k = e.key.toLowerCase()
        const i = /^[1-9]$/.test(k) ? Number(k) - 1 : k.length === 1 && k >= 'a' && k <= 'e' ? k.charCodeAt(0) - 97 : -1
        if (i >= 0 && i < questions[index].choices.length) { e.preventDefault(); pick(i) }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [busy, submitted, review, done, next, prev, finish, pick, questions, index])

  const onTouchStart = (e: React.TouchEvent) => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY } }
  const onTouchEnd = (e: React.TouchEvent) => {
    const s = touch.current; touch.current = null
    if (!s || review) return
    const dx = e.changedTouches[0].clientX - s.x, dy = e.changedTouches[0].clientY - s.y
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return
    if (dx < 0) next(); else prev()
  }

  if (busy || submitted) {
    return (
      <div className="cg-panel grid place-items-center gap-3 p-10 text-sm text-[var(--muted-foreground)]" aria-live="polite">
        {busy || !error ? <><Loader2 className="h-6 w-6 animate-spin" aria-hidden /> Working out your result…</> : (
          <>
            <p role="alert" className="text-red-600">{error}</p>
            <button type="button" className="cg-btn cg-btn-sm cg-go" onClick={() => onDone(answers as number[])}>Try again</button>
            <button type="button" className="cg-btn cg-btn-sm" onClick={() => { setSubmitted(false); setReview(true) }}>Back to my answers</button>
          </>
        )}
      </div>
    )
  }

  const q = questions[index]
  const firstOpen = answers.findIndex((a) => a === null)
  const pct = Math.round(((review ? n : answered) / n) * 100)
  return (
    <div ref={box} className="cg-panel scroll-mt-20 space-y-3 p-3.5 sm:space-y-4 sm:p-6" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted-foreground)]">
          <span className="font-semibold tabular-nums">{review ? 'Review your answers' : `Question ${index + 1} of ${n}`}{!review && q.topic ? ` · ${q.topic}` : ''}</span>
          <span className="shrink-0 tabular-nums">{answered} of {n} answered</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progress">
          <span className="block h-full rounded-full transition-[width] duration-300" style={{ width: `${pct}%`, background: accent, boxShadow: `0 0 12px -2px ${accent}` }} />
        </div>
        <ol className="-mx-1 flex flex-wrap" aria-label="Jump to a question">
          {questions.map((_, i) => {
            const reachable = answers[i] !== null || i === firstOpen
            const here = !review && i === index
            return (
              <li key={i}>
                <button type="button" disabled={!reachable} onClick={() => go(i)} aria-label={`Question ${i + 1}${answers[i] !== null ? ', answered' : ''}`} aria-current={here ? 'step' : undefined}
                  className="grid place-items-center disabled:opacity-30" style={{ width: 22, height: 22, minHeight: 22, minWidth: 22, padding: 0 }}>
                  <span className="block rounded-full transition-transform"
                    style={{ width: 10, height: 10, background: here ? accent : answers[i] !== null ? `color-mix(in srgb, ${accent} 55%, transparent)` : 'color-mix(in srgb, var(--foreground) 22%, transparent)', transform: here ? 'scale(1.4)' : undefined, boxShadow: here ? `0 0 8px ${accent}` : undefined }} />
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      {resumed && !review && (
        <p className="cg-panel cg-panel-sm flex flex-wrap items-center gap-2 px-3 py-2 text-xs">
          <span className="flex-1">Picked up where you left off.</span>
          <button type="button" onClick={startOver} className="inline-flex items-center gap-1 font-semibold underline"><RotateCcw className="h-3 w-3" aria-hidden /> Start over</button>
        </p>
      )}

      {review ? (
        <div key="review" className="cg-slide-next space-y-2">
          <p className="text-sm text-[var(--muted-foreground)]">Check your answers. Tap any of them to change it.</p>
          <ol className="max-h-[48vh] space-y-1.5 overflow-y-auto pr-1">
            {questions.map((qq, i) => (
              <li key={i}>
                <button type="button" onClick={() => { setBackToReview(true); go(i) }} className="cg-tint flex w-full items-start gap-2.5 rounded-2xl px-3 py-2 text-left text-xs" style={{ '--c': qq.colors?.[answers[i] ?? 0] ?? accent } as React.CSSProperties}>
                  <span className="mt-0.5 w-5 shrink-0 font-black tabular-nums text-[var(--muted-foreground)]">{i + 1}</span>
                  <span className="min-w-0 flex-1"><span className="block text-[var(--muted-foreground)]">{qq.q}</span><span className="mt-0.5 block font-bold">{answers[i] !== null ? qq.choices[answers[i] as number] : 'Not answered yet'}</span></span>
                  <Pencil className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden />
                </button>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <fieldset key={index} className={`${dir === 'next' ? 'cg-slide-next' : 'cg-slide-prev'} space-y-2 sm:space-y-2.5`}>
          <legend className="mb-1 text-lg font-black leading-snug sm:text-xl">{q.q}</legend>
          {hint && <p className="pb-1 text-xs text-[var(--muted-foreground)]">{hint}</p>}
          {q.choices.map((c, i) => {
            const on = answers[index] === i
            return (
              <button key={i} type="button" onClick={() => pick(i)} aria-pressed={on}
                className="cg-tint flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left text-sm font-semibold sm:px-4 sm:py-3"
                style={{ '--c': q.colors?.[i] ?? accent } as React.CSSProperties}>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/15 text-xs font-black">{on ? <Check className="h-4 w-4" aria-hidden /> : scale ? i + 1 : String.fromCharCode(65 + i)}</span>
                <span className="min-w-0 flex-1">{c}</span>
              </button>
            )
          })}
        </fieldset>
      )}

      <div className="flex items-center gap-2 pt-1">
        <button type="button" onClick={prev} disabled={!review && index === 0} className="cg-btn disabled:opacity-30">
          <ArrowLeft className="h-4 w-4" aria-hidden /> Back
        </button>
        <span className="hidden flex-1 text-center text-[11px] text-[var(--muted-foreground)] sm:block">{review ? 'Enter to see your result' : `Arrow keys or swipe to move · ${scale ? '1–5' : 'A–D'} to answer`}</span>
        <span className="flex-1 sm:hidden" />
        {review ? (
          <button type="button" onClick={finish} disabled={!done} className="cg-btn cg-go" style={{ '--cg-go': accent } as React.CSSProperties}>
            See my result <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        ) : (
          <button type="button" onClick={next} disabled={answers[index] === null} className="cg-btn cg-go disabled:opacity-40" style={{ '--cg-go': accent } as React.CSSProperties}>
            {index === n - 1 || backToReview ? 'Review' : 'Next'} <ArrowRight className="h-4 w-4" aria-hidden />
          </button>
        )}
      </div>
    </div>
  )
}
