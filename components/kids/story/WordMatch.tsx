'use client'

import { useState } from 'react'
import { announce } from '@/lib/kids/a11y'

/**
 * The easy game after each story: tap a word, then tap what it means. Calm: no timer, no score,
 * no sounds; a matched pair just turns quiet and says so. Works with a keyboard and screen readers.
 */
export function WordMatch({ words }: { words: { word: string; meaning: string }[] }) {
  const list = words.slice(0, 4)
  // Meanings in a fixed, shifted order (the same on the server and the device)
  const order = list.map((_, i) => (i + 1) % list.length)
  const [picked, setPicked] = useState<number | null>(null)
  const [matched, setMatched] = useState<Set<number>>(new Set())
  const [miss, setMiss] = useState<number | null>(null)
  if (list.length < 2) return null
  const all = matched.size === list.length

  function tryMeaning(i: number) {
    if (picked === null) { announce('Pick a word first.'); return }
    if (picked === i) {
      const next = new Set(matched); next.add(i); setMatched(next); setPicked(null); setMiss(null)
      announce(next.size === list.length ? 'You matched every word.' : `Yes. ${list[i].word} means ${list[i].meaning}.`)
    } else {
      setMiss(i)
      announce('Not that one. Try another meaning.')
    }
  }

  return (
    <section aria-labelledby="word-match" className="mt-8 rounded-2xl bg-[var(--muted)] p-4 sm:p-6">
      <h3 id="word-match" className="text-xl font-black text-[var(--foreground)]">Word match</h3>
      <p className="mt-1 font-semibold text-theme-muted">{all ? 'You matched every word.' : 'Tap a word, then tap what it means.'}</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <ul className="grid gap-2" aria-label="Words">
          {list.map((w, i) => (
            <li key={w.word}>
              <button type="button" disabled={matched.has(i)} aria-pressed={picked === i} onClick={() => { setPicked(i); setMiss(null) }}
                className={`w-full rounded-xl border-2 px-4 py-3 text-left text-lg font-black ${matched.has(i) ? 'border-transparent bg-[var(--card)] text-theme-muted' : picked === i ? 'kids-tone-ring bg-[var(--card)] text-[var(--foreground)]' : 'border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]'}`}>
                {matched.has(i) ? '✓ ' : ''}{w.word}
              </button>
            </li>
          ))}
        </ul>
        <ul className="grid gap-2" aria-label="Meanings">
          {order.map(i => (
            <li key={i}>
              <button type="button" disabled={matched.has(i)} onClick={() => tryMeaning(i)}
                className={`w-full rounded-xl border-2 px-4 py-3 text-left font-semibold ${matched.has(i) ? 'border-transparent bg-[var(--card)] text-theme-muted' : miss === i ? 'border-[var(--border)] bg-[var(--muted)] text-[var(--foreground)]' : 'border-[var(--border)] bg-[var(--card)] text-[var(--foreground)]'}`}>
                {list[i].meaning}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
