'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { KidsBook } from '@/lib/kids/library/types'
import { BookArtView } from './BookArtView'
import { KidsBack } from '../KidsBack'
import { Celebrate } from '../Celebrate'
import { E } from '../a11y/E'
import { announce, kidsSpeak, readA11y } from '@/lib/kids/a11y'

type Size = 's' | 'm' | 'l' | 'xl'
interface Settings { size: Size; easy: boolean; contrast: boolean; pictures: boolean; autoTurn: boolean }
const DEFAULTS: Settings = { size: 'l', easy: false, contrast: false, pictures: true, autoTurn: true }
const KEY = 'kx_reader'

function words(text: string) {
  // Keep each word's position, so "Read to me" can light up the word being read
  const out: { w: string; start: number }[] = []
  const re = /\S+/g
  let m
  while ((m = re.exec(text))) out.push({ w: m[0], start: m.index })
  return out
}

/**
 * The picture-book reader. One page at a time (a spread on wide screens), swipe or arrow keys to
 * turn, "Read to me" with the word lit up as it's read, bigger text, easy-read spacing, high
 * contrast, and pictures off to save data. Works signed out; keeps only these settings and the page
 * you were on in each book, on the device.
 */
export function BookReader({ book, done }: { book: KidsBook; done?: { href: string; label: string } }) {
  const total = book.pages.length
  const [page, setPage] = useState(0) // total = the end page
  const [s, setS] = useState<Settings>(DEFAULTS)
  const [showSettings, setShowSettings] = useState(false)
  const [reading, setReading] = useState(false)
  const [lit, setLit] = useState(-1)
  const [party, setParty] = useState(0)
  const readingAll = useRef(false)
  const touch = useRef<number | null>(null)
  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    try { const v = JSON.parse(localStorage.getItem(KEY) || 'null'); if (v) setS({ ...DEFAULTS, ...v }) } catch {}
    // Pick up where this device left off, so a kid who wandered off comes back to the same page
    try { const p = Number(localStorage.getItem(`kx_book_${book.slug}`)); if (p > 0 && p < total) setPage(p) } catch {}
  }, [book.slug, total])
  function set<K extends keyof Settings>(k: K, v: Settings[K]) {
    const next = { ...s, [k]: v }
    setS(next)
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch {}
  }

  const stop = useCallback(() => {
    readingAll.current = false
    window.speechSynthesis?.cancel()
    setReading(false); setLit(-1)
  }, [])
  useEffect(() => stop, [stop])

  const go = useCallback((to: number, keepReading = false) => {
    if (!keepReading) stop()
    const n = Math.max(0, Math.min(total, to))
    setPage(n)
    try { localStorage.setItem(`kx_book_${book.slug}`, String(n === total ? 0 : n)) } catch {}
    if (n === total) { setParty(p => p + 1); announce('The end!') }
    pageRef.current?.focus({ preventScroll: true })
  }, [total, stop, book.slug])

  const speak = useCallback((n: number) => {
    if (!window.speechSynthesis || n >= total) { stop(); return }
    const text = book.pages[n].text
    const ws = words(text)
    const onBoundary = (charIndex: number) => {
      let i = ws.findIndex(w => w.start >= charIndex)
      if (i < 0) i = ws.length - 1
      if (ws[i] && ws[i].start > charIndex && i > 0) i -= 1
      setLit(i)
    }
    const onEnd = () => {
      setLit(-1)
      if (readingAll.current && n < total - 1) {
        setTimeout(() => { if (readingAll.current) { go(n + 1, true); speak(n + 1) } }, 900)
      } else if (readingAll.current) {
        readingAll.current = false; setReading(false); go(total, true)
      } else setReading(false)
    }
    kidsSpeak(text, { lang: book.language, rate: readA11y().rate, onBoundary, onEnd })
    setReading(true)
  }, [book, total, go, stop])

  function toggleRead() {
    if (reading) { stop(); return }
    readingAll.current = s.autoTurn
    speak(page)
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement) return
      if (e.key === 'ArrowRight') go(page + 1)
      if (e.key === 'ArrowLeft') go(page - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [page, go])

  const textClass = `kids-book-text kids-book-text-${s.size}${s.easy ? ' kids-book-easy' : ''}`
  const p = book.pages[Math.min(page, total - 1)]
  const ws = words(p.text)
  const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window

  return (
    <div className={`container mx-auto max-w-6xl px-3 sm:px-6 pt-4 pb-6 ${s.contrast ? 'kids-book-contrast' : ''}`}>
      <Celebrate trigger={party} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <KidsBack fallback={done?.href ?? "/kids/library"} />
        <div className="flex flex-wrap gap-2">
          {canSpeak && page < total && (
            <button type="button" onClick={toggleRead} className="kids-big-btn text-base" aria-pressed={reading}>
              {reading ? <><E>⏹️</E>Stop</> : <><E>🔊</E>Read to me</>}
            </button>
          )}
          <button type="button" onClick={() => setShowSettings(v => !v)} aria-expanded={showSettings} className="kids-big-btn kids-quiet text-base">
            <E>🅰️</E>Reading settings
          </button>
        </div>
      </div>

      {showSettings && (
        <div className="kids-card kids-pop mt-3 grid gap-3 p-4 sm:grid-cols-2" role="group" aria-label="Reading settings">
          <div>
            <p className="font-black text-[var(--foreground)]">Text size</p>
            <div className="mt-1 flex gap-2">
              {(['s', 'm', 'l', 'xl'] as Size[]).map(z => (
                <button key={z} type="button" onClick={() => set('size', z)} aria-pressed={s.size === z}
                  className={`h-12 min-w-12 rounded-xl border-4 px-3 font-black ${s.size === z ? 'border-[var(--primary)] bg-[var(--muted)]' : 'border-[var(--border)]'} text-[var(--foreground)]`}>
                  {z === 's' ? 'A' : z === 'm' ? 'A+' : z === 'l' ? 'A++' : 'A+++'}
                </button>
              ))}
            </div>
          </div>
          {([['easy', 'Easy-read spacing'], ['contrast', 'High contrast'], ['pictures', 'Show pictures (off saves data)'], ['autoTurn', '"Read to me" turns the pages']] as [keyof Settings, string][]).map(([k, label]) => (
            <label key={k} className="flex items-center gap-3 font-bold text-[var(--foreground)]">
              <input type="checkbox" className="h-6 w-6" checked={Boolean(s[k])} onChange={e => set(k, e.target.checked as never)} /> {label}
            </label>
          ))}
        </div>
      )}

      <div ref={pageRef} tabIndex={-1} aria-live="polite" aria-label={page < total ? `Page ${page + 1} of ${total}` : 'The end'}
        className="kids-card mt-4 overflow-hidden outline-none select-none"
        onTouchStart={e => { touch.current = e.touches[0].clientX }}
        onTouchEnd={e => {
          if (touch.current === null) return
          const dx = e.changedTouches[0].clientX - touch.current
          touch.current = null
          if (Math.abs(dx) > 50) go(dx < 0 ? page + 1 : page - 1)
        }}>
        {page < total ? (
          <div className="kids-book-spread grid md:grid-cols-2 md:min-h-[28rem]">
            {s.pictures && (
              <div className="kids-book-art relative aspect-[4/3] md:aspect-auto">
                <BookArtView art={p.art} eager />
              </div>
            )}
            <div className={`flex flex-col justify-center p-5 sm:p-8 ${s.pictures ? '' : 'md:col-span-2'}`}>
              <p className={textClass}>
                {ws.map((w, i) => (
                  <span key={i} className={i === lit ? 'kids-book-lit' : undefined}>{w.w}{i < ws.length - 1 ? ' ' : ''}</span>
                ))}
              </p>
              {!s.pictures && <p className="mt-4 text-base font-semibold italic text-theme-muted">Picture: {p.alt}</p>}
              <span className="sr-only">Picture: {p.alt}</span>
            </div>
          </div>
        ) : (
          <div className="p-8 text-center">
            <p className="text-4xl sm:text-5xl font-black text-[var(--foreground)]">The End</p>
            <p className="mt-2 text-6xl" aria-hidden="true">📚✨</p>
            {book.talkAboutIt?.length ? (
              <div className="mx-auto mt-6 max-w-xl rounded-3xl bg-[var(--muted)] p-5 text-left">
                <p className="text-xl font-black text-[var(--foreground)]"><span aria-hidden="true">💬 </span>Talk about it together</p>
                <ul className="mt-2 list-disc space-y-1 pl-6 text-lg font-semibold text-[var(--foreground)]">
                  {book.talkAboutIt.map(q => <li key={q}>{q}</li>)}
                </ul>
              </div>
            ) : null}
            <div className="mx-auto mt-6 max-w-xl text-left">
              <p className="font-black text-[var(--foreground)]">This book was made by</p>
              <ul className="mt-1 font-semibold text-[var(--foreground)]">
                {book.credits.map(c => <li key={c.role + c.name}>{c.role} {c.name}</li>)}
              </ul>
              <p className="mt-2 text-sm font-semibold text-theme-muted">
                {book.license.url ? <a href={book.license.url} className="kids-inline-link underline">{book.license.name}</a> : book.license.name}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={() => go(0)} className="kids-big-btn kids-quiet"><E>🔁</E>Read it again</button>
              {done ? <Link href={done.href} className="kids-big-btn"><E>⭐</E>{done.label}</Link> : <Link href="/kids/library" className="kids-big-btn"><E>📚</E>Pick another book</Link>}
            </div>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button type="button" onClick={() => go(page - 1)} disabled={page === 0} className="kids-big-btn kids-quiet" aria-label="Last page"><span aria-hidden="true">⬅️</span></button>
        <div className="flex flex-1 flex-wrap justify-center gap-1.5" aria-hidden="true">
          {Array.from({ length: total + 1 }, (_, i) => (
            <span key={i} className={`h-3 w-3 rounded-full ${i === page ? 'bg-theme-primary scale-125' : 'bg-[var(--border)]'} transition-transform`} />
          ))}
        </div>
        <button type="button" onClick={() => go(page + 1)} disabled={page === total} className="kids-big-btn" aria-label="Next page"><span aria-hidden="true">➡️</span></button>
      </div>
      <p className="mt-2 text-center text-sm font-bold text-theme-muted">{page < total ? `Page ${page + 1} of ${total}` : 'The end'} · swipe or use the arrow keys</p>
    </div>
  )
}
