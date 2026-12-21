'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { TimelineCard } from '@/lib/projects/story-timeline'
import { LinkedText } from './LinkedText'

/**
 * A story's timeline block as cards the visitor flips through: Previous and
 * Next, the dots, a swipe, or the arrow keys. Cards with little text set it
 * larger and centered so every card feels balanced at the same height.
 */
export function StoryTimeline({ cards, label = 'Timeline' }: { cards: TimelineCard[]; label?: string }) {
  const deck = useRef<HTMLDivElement>(null)
  const [current, setCurrent] = useState(0)

  const go = useCallback((index: number) => {
    const el = deck.current
    if (!el) return
    const target = el.children[Math.max(0, Math.min(cards.length - 1, index))] as HTMLElement | undefined
    if (!target) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: target.offsetLeft - el.offsetLeft, behavior: reduce ? 'auto' : 'smooth' })
  }, [cards.length])

  useEffect(() => {
    const el = deck.current
    if (!el) return
    let timer: ReturnType<typeof setTimeout> | undefined
    const onScroll = () => {
      clearTimeout(timer)
      timer = setTimeout(() => {
        let best = 0
        let bestDistance = Infinity
        Array.from(el.children).forEach((child, i) => {
          const distance = Math.abs((child as HTMLElement).offsetLeft - el.offsetLeft - el.scrollLeft)
          if (distance < bestDistance) { bestDistance = distance; best = i }
        })
        setCurrent(best)
      }, 60)
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => { el.removeEventListener('scroll', onScroll); clearTimeout(timer) }
  }, [])

  function onKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowRight') { event.preventDefault(); go(current + 1) }
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(current - 1) }
  }

  if (cards.length === 0) return null
  const button = 'inline-flex min-h-11 min-w-11 items-center justify-center gap-1 rounded-full border px-4 text-sm font-semibold transition disabled:cursor-default disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--init-acc)]'

  return <div className="min-w-0">
    <div ref={deck} tabIndex={0} onKeyDown={onKey} role="region" aria-roledescription="carousel" aria-label={`${label}, use the arrow keys to move`}
      className="flex snap-x snap-mandatory gap-3.5 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] motion-reduce:scroll-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--init-acc)] [&::-webkit-scrollbar]:hidden">
      {cards.map((card, i) => {
        const short = !card.parts.some(part => part.quote)
        const replied = card.status && /^replied/i.test(card.status)
        return <article key={i} aria-label={`${i + 1} of ${cards.length}: ${card.title}`}
          className="flex w-full shrink-0 snap-start flex-col gap-3 rounded-2xl border border-[var(--init-line)] bg-[var(--init-bg)] p-5 sm:p-6 md:w-[78%] md:min-h-[26rem]">
          {(card.dates.length > 0 || card.status) && <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex flex-wrap gap-x-3.5 gap-y-1 text-sm font-bold text-[var(--init-ink)]">
              {card.dates.map((date, d) => <span key={d}>{date.label} {date.value}</span>)}
            </span>
            {card.status && <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold sm:text-sm ${replied ? 'border-transparent bg-[var(--init-pill)] text-[var(--init-accink)]' : 'border-[var(--init-line)] bg-[var(--init-tint)] text-[var(--init-ink)]'}`}>{card.status}</span>}
          </div>}
          <div className={`flex flex-1 flex-col justify-center ${short ? 'items-center gap-4 text-center' : 'gap-3'}`}>
            <h3 className={`!m-0 leading-tight ${short ? '!text-2xl sm:!text-3xl' : '!text-xl'}`}>{card.title}</h3>
            {card.parts.map((part, p) => <div key={p} className={short ? 'max-w-[34ch]' : ''}>
              {part.label && <p className="!m-0 mb-0.5 text-xs font-semibold text-[var(--init-mut)] sm:text-sm">{part.label}</p>}
              {part.quote
                ? <blockquote className="!m-0 whitespace-pre-wrap rounded-xl bg-[var(--init-tint)] px-4 py-3.5 text-[15px] leading-relaxed text-[var(--init-ink)] sm:text-base"><LinkedText text={part.text} /></blockquote>
                : <p className={`!m-0 whitespace-pre-wrap text-[var(--init-ink)] ${short ? 'text-lg leading-snug sm:text-xl' : ''}`}><LinkedText text={part.text} /></p>}
              {part.rows && <dl className="!m-0 mt-2 divide-y divide-[var(--init-line)] border-y border-[var(--init-line)] text-left text-sm sm:text-base">
                {part.rows.map((row, r) => <div key={r} className="flex items-baseline justify-between gap-4 py-1.5"><dt className="min-w-0 text-[var(--init-mut)]">{row.name}</dt><dd className="!m-0 shrink-0 font-semibold tabular-nums text-[var(--init-ink)]">{row.value}</dd></div>)}
              </dl>}
            </div>)}
          </div>
        </article>
      })}
    </div>
    {cards.length > 1 && <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
      <button type="button" onClick={() => go(current - 1)} disabled={current === 0} className={`${button} border-[var(--init-line)] bg-[var(--init-bg)] text-[var(--init-ink)]`}>
        <ChevronLeft size={16} aria-hidden="true" />Previous</button>
      <button type="button" onClick={() => go(current + 1)} disabled={current === cards.length - 1} className={`${button} border-[var(--init-acc)] bg-[var(--init-acc)] text-[var(--init-on-acc)]`}>
        Next<ChevronRight size={16} aria-hidden="true" /></button>
      <span className="text-sm text-[var(--init-mut)]" aria-live="polite">{current + 1} of {cards.length}</span>
      <span className="ml-auto flex flex-wrap gap-1.5">
        {cards.map((card, i) => <button key={i} type="button" onClick={() => go(i)} aria-label={`Go to card ${i + 1}: ${card.title}`} aria-current={i === current}
          className={`h-2.5 rounded-full transition-all ${i === current ? 'w-6 bg-[var(--init-acc)]' : 'w-2.5 bg-[var(--init-line)]'}`} />)}
      </span>
    </div>}
  </div>
}
