'use client'

import { useEffect, useState } from 'react'
import { E } from './a11y/E'
import { announce } from '@/lib/kids/a11y'

/**
 * The Grow Book: a kid's own notebook of goals and what they learned, kept only on this device
 * (never sent to Projxodus, so nothing about the child is collected). Kind, curious questions,
 * a look back every 15 days, and before/after notes from lessons (see LessonNotes).
 */
export const GROW_KEY = 'kx_grow'
export interface GrowEntry { at: string; kind: 'look' | 'before' | 'after'; title?: string; answers: Record<string, string> }

export function readGrow(): GrowEntry[] {
  try { const v = JSON.parse(localStorage.getItem(GROW_KEY) || '[]'); return Array.isArray(v) ? v : [] } catch { return [] }
}
export function addGrow(e: GrowEntry) {
  const all = [e, ...readGrow()].slice(0, 300)
  try { localStorage.setItem(GROW_KEY, JSON.stringify(all)) } catch { /* storage full or off */ }
  return all
}

export const LOOK_QUESTIONS_SPROUTS = [
  'What can I do now that I could not do before?',
  'What do I want to learn or get better at next?',
  'What helped me? What got in the way?',
  'What is one small step I will try?',
]
export const LOOK_QUESTIONS_TRAILBLAZERS = [
  'Where am I now? What am I good at, and what am I putting off?',
  'Where do I want to be in a few months?',
  'What helped me get closer? What got in the way?',
  'What is one thing I will change or try next?',
]
const DAYS = 15
const day = (iso: string) => new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })

export function GrowBook() {
  const [entries, setEntries] = useState<GrowEntry[] | null>(null)
  const [band, setBand] = useState<'sprouts' | 'trailblazers'>('sprouts')
  const [writing, setWriting] = useState(false)
  const questions = band === 'sprouts' ? LOOK_QUESTIONS_SPROUTS : LOOK_QUESTIONS_TRAILBLAZERS
  const [answers, setAnswers] = useState<string[]>([])

  useEffect(() => {
    setEntries(readGrow())
    try { if (localStorage.getItem('kx_band') === 'trailblazers') setBand('trailblazers') } catch { /* off */ }
  }, [])

  const lastLook = entries?.find(e => e.kind === 'look')
  const nextLook = lastLook ? new Date(new Date(lastLook.at).getTime() + DAYS * 86400000) : null
  const lookDue = !nextLook || nextLook.getTime() <= Date.now()

  function save(ev: React.FormEvent) {
    ev.preventDefault()
    const a: Record<string, string> = {}
    questions.forEach((q, i) => { const t = (answers[i] || '').trim(); if (t) a[q] = t.slice(0, 1000) })
    if (!Object.keys(a).length) { announce('Write an answer first.'); return }
    setEntries(addGrow({ at: new Date().toISOString(), kind: 'look', answers: a }))
    setAnswers([]); setWriting(false); announce('Saved in your Grow Book.')
  }

  if (!entries) return <p className="font-semibold text-theme-muted">Opening your Grow Book…</p>
  return (
    <div className="space-y-6">
      <section className="kids-card p-5 sm:p-6" aria-labelledby="look-h">
        <h2 id="look-h" className="text-2xl font-black text-[var(--foreground)]">Look back, plan ahead</h2>
        <p className="mt-1 font-semibold text-theme-muted">
          {lastLook ? (lookDue ? `Time for a look back. Your last one was ${day(lastLook.at)}.` : `Your next look back is on ${day(nextLook!.toISOString())}.`) : 'Every 15 days, look at how you are growing and pick one small next step.'}
        </p>
        {writing ? (
          <form onSubmit={save} className="mt-4 space-y-3">
            {questions.map((q, i) => (
              <label key={q} className="block">
                <span className="block font-black text-[var(--foreground)]">{q}</span>
                <textarea rows={2} maxLength={1000} value={answers[i] || ''} onChange={e => { const v = [...answers]; v[i] = e.target.value; setAnswers(v) }}
                  className="mt-1 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--background)] p-3 text-lg text-[var(--foreground)]" />
              </label>
            ))}
            <div className="flex flex-wrap gap-3">
              <button type="submit" className="kids-big-btn"><E>📓</E>Save it</button>
              <button type="button" onClick={() => setWriting(false)} className="kids-big-btn kids-quiet">Not now</button>
            </div>
          </form>
        ) : (
          <button type="button" onClick={() => setWriting(true)} className="kids-big-btn mt-4"><E>✏️</E>Start a look back</button>
        )}
      </section>

      <section aria-labelledby="pages-h">
        <h2 id="pages-h" className="text-2xl font-black text-[var(--foreground)]">My pages</h2>
        {entries.length === 0 ? (
          <p className="mt-2 font-semibold text-theme-muted">Nothing here yet. After a story, tap &ldquo;Write in my Grow Book&rdquo; to save what you learned.</p>
        ) : (
          <ol className="mt-3 space-y-3">
            {entries.map((e, i) => (
              <li key={e.at + i} className="kids-card p-4">
                <p className="text-sm font-black text-theme-muted">
                  {e.kind === 'look' ? 'Look back' : e.kind === 'before' ? 'Before reading' : 'After reading'} · {day(e.at)}{e.title ? ` · ${e.title}` : ''}
                </p>
                <dl className="mt-1 space-y-1">
                  {Object.entries(e.answers).map(([q, a]) => <div key={q}><dt className="font-black text-[var(--foreground)]">{q}</dt><dd className="whitespace-pre-wrap font-semibold text-[var(--foreground)]">{a}</dd></div>)}
                </dl>
              </li>
            ))}
          </ol>
        )}
      </section>
      <p className="text-sm font-semibold text-theme-muted">Your Grow Book stays on this device only. Nobody else can see it, and it is not sent anywhere.</p>
    </div>
  )
}

/** Before and after a story: what do you want to find out, what did you learn, what will you try */
export function LessonNotes({ title }: { title: string }) {
  const [open, setOpen] = useState<'before' | 'after' | null>(null)
  const [text, setText] = useState<string[]>(['', ''])
  const [saved, setSaved] = useState('')
  const qs = open === 'before' ? ['What do you want to find out?'] : ['What did you learn?', 'What will you try next?']
  function save(ev: React.FormEvent) {
    ev.preventDefault()
    const a: Record<string, string> = {}
    qs.forEach((q, i) => { const t = text[i].trim(); if (t) a[q] = t.slice(0, 1000) })
    if (!Object.keys(a).length) return
    addGrow({ at: new Date().toISOString(), kind: open!, title, answers: a })
    setSaved('Saved in your Grow Book.'); announce('Saved in your Grow Book.'); setOpen(null); setText(['', ''])
  }
  return (
    <section aria-label="My Grow Book" className="mt-6 rounded-2xl bg-[var(--muted)] p-4">
      <p className="font-black text-[var(--foreground)]"><E>📓</E>Write in my Grow Book</p>
      {open ? (
        <form onSubmit={save} className="mt-3 space-y-3">
          {qs.map((q, i) => (
            <label key={q} className="block"><span className="block font-black text-[var(--foreground)]">{q}</span>
              <textarea rows={2} maxLength={1000} value={text[i]} onChange={e => { const v = [...text]; v[i] = e.target.value; setText(v) }}
                className="mt-1 w-full rounded-xl border-2 border-[var(--border)] bg-[var(--background)] p-3 text-lg text-[var(--foreground)]" /></label>
          ))}
          <div className="flex flex-wrap gap-3"><button type="submit" className="kids-big-btn">Save it</button><button type="button" onClick={() => setOpen(null)} className="kids-big-btn kids-quiet">Not now</button></div>
        </form>
      ) : (
        <div className="mt-2 flex flex-wrap gap-3">
          <button type="button" onClick={() => setOpen('before')} className="kids-big-btn kids-quiet text-base">Before I read</button>
          <button type="button" onClick={() => setOpen('after')} className="kids-big-btn kids-quiet text-base">After I read</button>
          {saved && <span role="status" className="self-center font-semibold text-theme-muted">{saved}</span>}
        </div>
      )}
    </section>
  )
}
