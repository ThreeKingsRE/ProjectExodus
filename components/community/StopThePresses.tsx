'use client'

// "Stop the Presses": the newspaper rhythm game on Current Events. Headlines fall down four
// columns; catch one as it crosses the press line (tap the column, or D F J K) and it goes
// into your own edition, to read after the round.

import { useCallback, useEffect, useRef, useState } from 'react'

export interface Story { id: string; column: number; title: string; byline: string; href: string; external: boolean }

export const COLUMNS = [
  { name: 'Initiatives', key: 'd', ink: '#1f6b43' },
  { name: 'Talk', key: 'f', ink: '#a4461f' },
  { name: 'World', key: 'j', ink: '#1d5c86' },
  { name: 'Work', key: 'k', ink: '#6b3f86' },
]

const LINE = 0.86          // where the press line sits, as a share of the board's height
const REACH = 0.11         // how far from the line a catch still counts
const ROUND_SECONDS = 45

interface Falling { n: number; story: Story; born: number }

export function StopThePresses({ stories, guest }: { stories: Story[]; guest: boolean }) {
  const [playing, setPlaying] = useState(false)
  const [falling, setFalling] = useState<Falling[]>([])
  const [now, setNow] = useState(0)
  const [edition, setEdition] = useState<Story[]>([])
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [left, setLeft] = useState(ROUND_SECONDS)
  const [flash, setFlash] = useState<{ column: number; word: string; n: number } | null>(null)
  const [still, setStill] = useState(false)
  const board = useRef<HTMLDivElement>(null)
  const count = useRef(0)
  const seen = useRef(true)

  const fallMs = playing ? 3200 : 9000

  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    if (!board.current) return
    const watch = new IntersectionObserver(([entry]) => { seen.current = entry.isIntersecting })
    watch.observe(board.current)
    return () => watch.disconnect()
  }, [])

  // One clock moves every clipping. It rests while the board is off screen.
  useEffect(() => {
    if (still || stories.length === 0) return
    let frame = 0
    let last = 0
    const tick = (t: number) => {
      frame = requestAnimationFrame(tick)
      if (!seen.current || document.hidden) return
      setNow(t)
      if (t - last < (playing ? 850 : 2200)) return
      last = t
      const story = stories[count.current % stories.length]
      count.current += 1
      setFalling(f => [...f.filter(x => t - x.born < 12000), { n: count.current, story, born: t }])
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [playing, stories, still])

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => setLeft(s => s - 1), 1000)
    return () => clearInterval(timer)
  }, [playing])
  useEffect(() => { if (playing && left <= 0) { setPlaying(false); setFalling([]) } }, [left, playing])

  const keep = useCallback((story: Story) => setEdition(e => e.some(s => s.id === story.id) ? e : [story, ...e]), [])

  const hit = useCallback((column: number) => {
    const t = performance.now()
    const target = falling.find(x => x.story.column === column && Math.abs((t - x.born) / fallMs - LINE) <= REACH)
    if (!target) { setStreak(0); setFlash({ column, word: 'miss', n: t }); return }
    const perfect = Math.abs((t - target.born) / fallMs - LINE) <= REACH / 3
    setScore(s => s + (perfect ? 300 : 100) * (1 + Math.floor(streak / 5)))
    setStreak(s => s + 1)
    setFlash({ column, word: perfect ? 'SCOOP!' : 'got it', n: t })
    keep(target.story)
    setFalling(f => f.filter(x => x.n !== target.n))
  }, [falling, fallMs, streak, keep])

  useEffect(() => {
    if (!playing) return
    const down = (e: KeyboardEvent) => {
      const column = COLUMNS.findIndex(c => c.key === e.key.toLowerCase())
      if (column !== -1 && !e.repeat) { e.preventDefault(); hit(column) }
    }
    window.addEventListener('keydown', down)
    return () => window.removeEventListener('keydown', down)
  }, [playing, hit])

  const start = () => { setEdition([]); setScore(0); setStreak(0); setLeft(ROUND_SECONDS); setFalling([]); setPlaying(true) }

  return (
    <section aria-label="Stop the Presses, a headline game" className="border-y-[3px] border-double border-[#2b2118] py-3">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="!m-0 font-serif text-2xl font-black !text-[#2b2118] sm:text-3xl">Stop the Presses</h2>
          <p className="text-xs italic text-[#5d5044] sm:text-sm">Catch a headline as it crosses the red line. What you catch becomes your edition.</p>
        </div>
        <div className="flex items-center gap-3 font-serif text-sm">
          {(playing || score > 0) && <span aria-live="polite" className="tabular-nums"><b className="text-lg">{score.toLocaleString()}</b> · streak {streak}{playing && <> · {left}s</>}</span>}
          {!still && <button type="button" title={playing ? 'End this round' : 'A 45 second round. Catch headlines to build your edition'} onClick={playing ? () => setPlaying(false) : start} className="border-2 border-[#2b2118] bg-[#2b2118] px-4 py-2 text-xs font-bold uppercase tracking-widest text-[#f6efe0]">
            {playing ? 'Stop' : score > 0 ? 'Play again' : 'Play'}
          </button>}
        </div>
      </div>

      <div ref={board} className="mt-3 grid grid-cols-4 border border-[#2b2118]/60">
        {COLUMNS.map((column, i) => (
          <div key={column.name} className="min-w-0 border-l border-[#2b2118]/30 first:border-l-0">
            <p className="border-b border-[#2b2118]/60 py-1 text-center font-serif text-[10px] font-black uppercase tracking-[0.12em] sm:text-xs" style={{ color: column.ink }}>{column.name}</p>
            <div className="relative h-[360px] overflow-hidden sm:h-[420px]" style={{ backgroundImage: 'repeating-linear-gradient(transparent 0 21px, rgba(43,33,24,0.07) 21px 22px)' }}>
              <div aria-hidden className="absolute inset-x-0 h-[2px] bg-[#b3261e]/70" style={{ top: `${LINE * 100}%` }} />
              {!still && falling.filter(x => x.story.column === i).map(x => {
                const p = (now - x.born) / fallMs
                if (p < 0 || p > 1.1) return null
                return (
                  <button key={x.n} type="button" onClick={() => playing ? hit(i) : keep(x.story)} style={{ top: `${p * 100}%`, borderTopColor: column.ink }}
                    className="absolute inset-x-1 -translate-y-1/2 border border-t-[3px] border-[#2b2118]/40 bg-[#fffaf0] p-1.5 text-left shadow-[2px_3px_0_rgba(43,33,24,0.18)] sm:inset-x-2 sm:p-2">
                    <span className="line-clamp-3 font-serif text-[11px] font-bold leading-tight text-[#2b2118] sm:text-sm">{x.story.title}</span>
                    <span className="mt-0.5 hidden truncate text-[10px] text-[#6d5f52] sm:block">{x.story.byline}</span>
                  </button>
                )
              })}
              {still && <ul className="space-y-2 p-1.5">{stories.filter(s => s.column === i).slice(0, 4).map(s => <li key={s.id}><button type="button" onClick={() => keep(s)} className="w-full border border-[#2b2118]/40 bg-[#fffaf0] p-2 text-left font-serif text-xs font-bold">{s.title}</button></li>)}</ul>}
              {flash?.column === i && <span key={flash.n} aria-hidden className="pointer-events-none absolute inset-x-0 animate-pulse text-center font-serif text-sm font-black uppercase text-[#b3261e]" style={{ top: `${(LINE - 0.14) * 100}%` }}>{flash.word}</span>}
            </div>
            <button type="button" onClick={() => playing && hit(i)} aria-label={`Catch in ${column.name}`} title={`Catch in ${column.name} (${column.key.toUpperCase()} key)`} className="w-full border-t border-[#2b2118]/60 py-3 font-serif text-base font-black uppercase active:bg-[#2b2118] active:text-[#f6efe0]" style={{ color: column.ink }}>
              <span className="hidden sm:inline">{column.key}</span><span className="sm:hidden">●</span>
            </button>
          </div>
        ))}
      </div>

      {edition.length > 0 && !playing && (
        <div className="mt-4">
          <h3 className="!m-0 border-b border-[#2b2118] pb-1 font-serif text-lg font-black !text-[#2b2118]">Your edition · {edition.length} {edition.length === 1 ? 'story' : 'stories'}</h3>
          <ul className="sm:columns-2 sm:gap-6">
            {edition.map(s => {
              const locked = guest && s.href.startsWith('/community')
              return (
                <li key={s.id} className="break-inside-avoid border-b border-[#2b2118]/25 py-2">
                  <a href={locked ? '/auth/signin?callbackUrl=/community' : s.href} {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="no-min-size block">
                    <span className="block font-serif text-sm font-bold leading-snug text-[#2b2118]">{s.title}</span>
                    <span className="block text-[11px] text-[#6d5f52]">{s.byline}{locked ? ' · sign in to read' : ''}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </section>
  )
}
