'use client'

import Link from 'next/link'
import { useState } from 'react'
import type { KidsQuizQuestion } from '@/lib/kids/content'

/** Up to five questions, one at a time, with a friendly "here's why" after each answer. */
export function KidsQuiz({ questions, alreadyWon, onWin, doneHref }: { questions: KidsQuizQuestion[]; alreadyWon: boolean; onWin: () => void; doneHref: string }) {
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [right, setRight] = useState(0)
  const [finished, setFinished] = useState(false)
  const q = questions[i]
  const pass = Math.ceil(questions.length * 0.6)

  function choose(n: number) {
    if (picked !== null) return
    setPicked(n)
    if (n === q.correctIndex) setRight(r => r + 1)
  }
  function next() {
    if (i < questions.length - 1) { setI(i + 1); setPicked(null); return }
    setFinished(true)
    if (right >= pass) onWin()
  }
  function again() { setI(0); setPicked(null); setRight(0); setFinished(false) }

  if (finished) {
    const won = right >= pass
    return (
      <section className="kids-card kids-pop mt-6 p-8 text-center">
        <p className="text-7xl" aria-hidden="true">{won ? '🏆' : '🌱'}</p>
        <h2 className="mt-3 text-3xl font-black text-[var(--foreground)]">{won ? 'You did it!' : 'Good try!'}</h2>
        <p className="mt-2 text-lg font-bold text-theme-muted">You got {right} of {questions.length} right.{won ? ' You earned the trophy!' : ` Get ${pass} right to win the trophy.`}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={again} className="kids-big-btn kids-quiet"><span aria-hidden="true">🔁 </span>Play again</button>
          <Link href={doneHref} className="kids-big-btn"><span aria-hidden="true">🗺️ </span>Back to the map</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="kids-card mt-6 p-5 sm:p-8" aria-live="polite">
      <p className="text-sm font-black uppercase tracking-wide text-theme-muted">Question {i + 1} of {questions.length}{alreadyWon ? ' · 🏆 already won' : ''}</p>
      <h2 className="mt-2 text-2xl sm:text-3xl font-black text-[var(--foreground)]">{q.question}</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {q.options.map((o, n) => {
          const isRight = picked !== null && n === q.correctIndex
          const isWrong = picked === n && n !== q.correctIndex
          return (
            <button key={n} type="button" onClick={() => choose(n)} disabled={picked !== null && !isRight && !isWrong}
              className={`rounded-2xl border-4 p-4 text-left text-lg font-bold transition-transform hover:-translate-y-0.5 ${isRight ? 'border-green-500 bg-green-100 text-green-950' : isWrong ? 'border-amber-500 bg-amber-100 text-amber-950' : 'border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)]'}`}>
              {isRight ? <><span aria-hidden="true">✅ </span><span className="sr-only">Right answer: </span></> : isWrong ? <><span aria-hidden="true">🤔 </span><span className="sr-only">Your answer, not quite: </span></> : ''}{o}
            </button>
          )
        })}
      </div>
      {picked !== null && (
        <div className="kids-pop mt-5 rounded-2xl bg-[var(--muted)] p-4">
          <p className="font-black text-[var(--foreground)]">{picked === q.correctIndex ? <>Yes!<span aria-hidden="true"> 🎉</span></> : 'Not quite, and that\u2019s how we learn!'}</p>
          {q.explanation && <p className="mt-1 font-semibold text-theme-muted">{q.explanation}</p>}
          <button type="button" onClick={next} className="kids-big-btn mt-4">{i < questions.length - 1 ? 'Next question' : 'See my score'}<span aria-hidden="true">{i < questions.length - 1 ? ' ➡️' : ' 🏁'}</span></button>
        </div>
      )}
    </section>
  )
}
