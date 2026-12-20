'use client'

// One question at a time, in glass. Used by the archetype survey and the work survey.
// Choices are big tinted buttons; picking one moves on. Back keeps earlier answers.

import { useState } from 'react'
import { ArrowLeft, Loader2 } from 'lucide-react'

export interface StepQuestion { q: string; choices: string[]; colors?: string[] }

export function SurveyStepper({ questions, onDone, busy, error, accent = 'var(--primary)', hint }: {
  questions: StepQuestion[]
  onDone: (answers: number[]) => void
  busy?: boolean
  error?: string | null
  accent?: string
  hint?: string
}) {
  const [answers, setAnswers] = useState<number[]>([])
  const i = Math.min(answers.length, questions.length - 1)
  const done = answers.length >= questions.length
  const q = questions[i]
  const pick = (n: number) => {
    const next = [...answers.slice(0, i), n]
    setAnswers(next)
    if (next.length === questions.length) onDone(next)
  }
  const pct = Math.round((Math.min(answers.length, questions.length) / questions.length) * 100)
  return (
    <div className="cg-panel space-y-4 p-4 sm:p-6">
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => setAnswers((a) => a.slice(0, Math.max(0, (done ? questions.length : i) - 1)))} disabled={answers.length === 0 || busy}
          className="cg-roundbtn h-9 w-9 shrink-0 disabled:opacity-30" aria-label="Back to the previous question">
          <ArrowLeft className="h-4 w-4" aria-hidden />
        </button>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)]" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="Progress">
          <span className="block h-full rounded-full transition-[width] duration-300" style={{ width: `${pct}%`, background: accent, boxShadow: `0 0 12px -2px ${accent}` }} />
        </div>
        <span className="shrink-0 text-xs tabular-nums text-[var(--muted-foreground)]">{Math.min(i + 1, questions.length)} of {questions.length}</span>
      </div>
      {busy || done ? (
        <div className="grid place-items-center gap-2 py-10 text-sm text-[var(--muted-foreground)]">
          {busy ? <><Loader2 className="h-6 w-6 animate-spin" aria-hidden /> Working it out…</> : error ? null : <Loader2 className="h-6 w-6 animate-spin" aria-hidden />}
          {error && !busy && (
            <>
              <p role="alert" className="text-red-600">{error}</p>
              <button type="button" className="cg-btn cg-btn-sm cg-go" onClick={() => onDone(answers)}>Try again</button>
            </>
          )}
        </div>
      ) : (
        <fieldset key={i} className="space-y-2.5">
          <legend className="mb-3 text-lg font-black leading-snug sm:text-xl">{q.q}</legend>
          {hint && <p className="-mt-1 mb-2 text-xs text-[var(--muted-foreground)]">{hint}</p>}
          {q.choices.map((c, n) => (
            <button key={n} type="button" onClick={() => pick(n)} aria-pressed={answers[i] === n}
              className="cg-tint flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm font-semibold"
              style={{ '--c': q.colors?.[n] ?? accent } as React.CSSProperties}>
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white/15 text-xs font-black">{String.fromCharCode(65 + n)}</span>
              <span className="min-w-0 flex-1">{c}</span>
            </button>
          ))}
        </fieldset>
      )}
    </div>
  )
}
