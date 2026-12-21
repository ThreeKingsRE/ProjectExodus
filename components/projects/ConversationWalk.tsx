'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { TimelineCard } from '@/lib/projects/story-timeline'
import { LinkedText } from './LinkedText'

/**
 * Prototype only (Riverknoll, preview builds): the story's timeline told as a scroll-through, one
 * conversation per scene, with the same pinned stage, dive and caption rise as the Riverknoll walk.
 * The cards come from the story text unchanged, so nothing is lost; the live site keeps StoryTimeline.
 */

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))
const smooth = (from: number, to: number, value: number) => {
  const t = clamp((value - from) / (to - from))
  return t * t * (3 - 2 * t)
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  return reduced
}

// A faint warm light that shifts a little from one conversation to the next.
const glows = [
  ['20% 20%', 'rgba(184,80,12,0.16)'],
  ['80% 20%', 'rgba(184,80,12,0.13)'],
]

const SHOW = 'riverknoll:show-conversation'
/** Scroll the page's conversations to one card (the outline's sub-pages use this). False when there are none. */
export function showConversation(index: number) {
  if (!document.querySelector('[data-conversations]')) return false
  window.dispatchEvent(new CustomEvent(SHOW, { detail: index }))
  return true
}

export function ConversationWalk({ cards, title = 'What they said' }: { cards: TimelineCard[]; title?: string }) {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const scenes = useRef<(HTMLDivElement | null)[]>([])
  const fits = useRef<(HTMLDivElement | null)[]>([])
  const backdrops = useRef<(HTMLDivElement | null)[]>([])
  const bar = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const hint = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  // Skip ends the sequence in place (Stef, Dec 21): the section shrinks to one screen showing the last
  // frame, the page keeps its place, and the next swipe is plain page scrolling.
  const skippedRef = useRef(false)
  const holdAt = useRef<number | null>(null)
  const [skipped, setSkipped] = useState<number | null>(null)
  const count = cards.length

  useEffect(() => {
    if (count === 0) return
    let frame = 0
    let lastActive = -1
    let fitted = ''

    // Every conversation has to fit on the screen it's read on, whole. When one runs long
    // (a long quote on a short phone), its text is laid out wider and then scaled down
    // until all of it fits, so nothing is ever cut off.
    const fit = () => {
      for (const inner of fits.current) {
        const box = inner?.parentElement
        if (!inner || !box) continue
        inner.style.width = ''
        inner.style.transform = ''
        const room = box.clientHeight - 8
        if (room <= 0) continue
        let scale = 1
        for (let tries = 0; tries < 6; tries++) {
          inner.style.width = `${100 / scale}%`
          const next = Math.min(1, room / inner.offsetHeight)
          if (Math.abs(next - scale) < 0.005) { scale = next; break }
          scale = next
        }
        inner.style.width = `${100 / scale}%`
        scale = Math.min(scale, room / inner.offsetHeight, 1)
        inner.style.width = scale < 1 ? `${100 / scale}%` : ''
        inner.style.transform = scale < 1 ? `scale(${scale.toFixed(4)})` : ''
      }
    }

    const draw = () => {
      frame = 0
      const node = section.current
      const pinned = stage.current
      if (!node || !pinned) return
      const viewport = window.innerHeight
      const rect = node.getBoundingClientRect()
      const travel = Math.max(1, rect.height - viewport)

      // Pin the stage by hand, as the walk does: the page's overflow rules break sticky.
      // The stage stays inside the story column as one dark rounded card, like the page's
      // other dark chapter cards, so it lines up with the text above and below it.
      pinned.style.height = `${viewport}px`
      pinned.style.width = `${rect.width}px`
      const size = `${Math.round(rect.width)}x${viewport}`
      if (size !== fitted) { fitted = size; fit() }
      if (skippedRef.current || rect.top > 0) {
        Object.assign(pinned.style, { position: 'absolute', top: '0px', left: '0px' })
      } else if (rect.bottom < viewport) {
        Object.assign(pinned.style, { position: 'absolute', top: `${travel}px`, left: '0px' })
      } else {
        Object.assign(pinned.style, { position: 'fixed', top: '0px', left: `${rect.left}px` })
      }

      const raw = skippedRef.current ? Math.max(0, count - 1) : count > 1 ? clamp(-rect.top / travel) * (count - 1) : 0
      const index = Math.min(count - 1, Math.floor(raw))
      const local = raw - index
      // Hold each conversation for the first half of its stretch, then move on.
      const dive = index === count - 1 ? 0 : smooth(0.5, 1, local)

      scenes.current.forEach((scene, i) => {
        if (!scene) return
        let shown = 0
        let rise = 0
        let scale = 1
        if (i === index) {
          shown = smooth(0.2, 1, 1 - dive)
          rise = reduced ? 0 : -dive * 40
          scale = reduced ? 1 : 1 + dive * 0.05
        } else if (i === index + 1) {
          shown = smooth(0.35, 1, dive)
          rise = reduced ? 0 : (1 - dive) * 46
          scale = reduced ? 1 : 0.97 + dive * 0.03
        }
        scene.style.opacity = shown.toFixed(3)
        scene.style.visibility = shown > 0.001 ? 'visible' : 'hidden'
        scene.style.transform = `translateY(${rise.toFixed(1)}px) scale(${scale.toFixed(4)})`
        scene.style.filter = !reduced && shown < 0.98 ? `blur(${((1 - shown) * 7).toFixed(2)}px)` : 'none'
      })

      backdrops.current.forEach((backdrop, i) => {
        if (!backdrop) return
        const presence = i === index ? 1 - dive : i === index + 1 ? dive : 0
        backdrop.style.opacity = presence.toFixed(3)
        backdrop.style.transform = reduced ? 'none' : `scale(${(1.15 - 0.15 * presence).toFixed(4)})`
      })

      if (bar.current) bar.current.style.transform = `scaleX(${(count > 1 ? raw / (count - 1) : 1).toFixed(4)})`
      const current = dive > 0.5 ? index + 1 : index
      if (counter.current) counter.current.textContent = String(current + 1)
      if (hint.current) hint.current.style.opacity = String(1 - smooth(0, 0.25, raw))
      if (current !== lastActive) {
        lastActive = current
        setActive(current)
      }
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(draw) }
    draw()
    // The quote font arrives after first paint and changes how long each quote runs.
    document.fonts?.ready.then(() => { fitted = ''; request() })
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [count, reduced, skipped])

  // Skip ends the conversations in place on the last one; the page stays where it is.
  const skip = useCallback(() => {
    const node = section.current
    const pinned = stage.current
    if (!node || !pinned || skippedRef.current) return
    holdAt.current = pinned.getBoundingClientRect().top
    skippedRef.current = true
    setSkipped(window.innerHeight)
  }, [])
  useLayoutEffect(() => {
    const node = section.current
    if (skipped === null || holdAt.current === null || !node) return
    // Keep the last frame exactly where the screen showed the stage: no jump.
    const top = node.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: Math.max(0, top - holdAt.current), behavior: 'instant' as ScrollBehavior })
    holdAt.current = null
    window.dispatchEvent(new Event('scroll'))
  }, [skipped])

  const jump = useCallback((i: number) => {
    const node = section.current
    if (!node || count < 2) return
    const travel = node.offsetHeight - window.innerHeight
    const top = node.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (i / (count - 1)) * travel + 2, behavior: reduced ? 'auto' : 'smooth' })
  }, [count, reduced])

  // Asked for from the outline: open the sequence again if it was skipped, then go to that card.
  useEffect(() => {
    const show = (event: Event) => {
      const index = (event as CustomEvent<number>).detail
      if (!skippedRef.current) { jump(index); return }
      skippedRef.current = false
      setSkipped(null)
      requestAnimationFrame(() => requestAnimationFrame(() => jump(index)))
    }
    window.addEventListener(SHOW, show)
    return () => window.removeEventListener(SHOW, show)
  }, [jump])

  if (count === 0) return null

  return (
    <section
      ref={section}
      data-conversations
      aria-label={title}
      className="relative my-6 text-white"
      style={{ height: skipped === null ? `${count * 95}svh` : `${skipped}px` }}
    >
      <div
        ref={stage}
        onClick={event => { if (skippedRef.current) return; if ((event.target as HTMLElement).closest('button, a')) return; if (active >= count - 1) skip(); else jump(active + 1) }}
        className="absolute left-0 top-0 z-30 h-screen w-full cursor-pointer overflow-hidden rounded-xl bg-[#14110e]"
      >
        {cards.map((card, i) => {
          const [at, color] = glows[i % glows.length]
          return <div key={`glow-${i}`} ref={node => { backdrops.current[i] = node }} aria-hidden="true"
            className="pointer-events-none absolute inset-0 will-change-transform"
            style={{ opacity: i === 0 ? 1 : 0, background: `radial-gradient(60% 55% at ${at}, ${color}, rgba(20,17,14,0) 70%)` }} />
        })}

        {/* One centered line: title, counter, skip. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-center gap-2.5 whitespace-nowrap px-4 pt-20 text-[13px] font-medium text-white/80 sm:gap-3 sm:pt-24 sm:text-sm">
          <span>{title}</span>
          <span aria-hidden="true" className="text-white/40">·</span>
          <span className="tabular-nums"><span ref={counter}>1</span> of {count}</span>
          {skipped === null && <button type="button" onClick={skip} aria-label="Skip the conversations" className="no-min-size pointer-events-auto ml-1 rounded-md border !border-white/30 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white/10 sm:px-3">
            Skip
          </button>}
        </div>

        <div className="absolute inset-x-0 bottom-20 top-28 sm:bottom-28 sm:top-36">
          {cards.map((card, i) => {
            const quote = card.parts.find(part => part.quote)
            const others = card.parts.filter(part => part !== quote)
            // One quiet line of dates. The status joins it unless a date already says the same ("Replied December 7").
            const facts = card.dates.map(date => `${date.label} ${date.value}`)
            if (card.status && !card.dates.some(date => date.label.toLowerCase() === card.status!.toLowerCase())) facts.unshift(card.status)
            const long = (quote?.text.length ?? 0) > 380
            const medium = (quote?.text.length ?? 0) > 200
            return <div key={i} ref={node => { scenes.current[i] = node }} aria-hidden={i !== active}
              className="absolute inset-0 mx-auto flex max-w-3xl flex-col justify-center px-5 will-change-transform sm:pl-10 sm:pr-16"
              style={{ opacity: i === 0 ? 1 : 0, visibility: i === 0 ? 'visible' : 'hidden' }}>
              <div ref={node => { fits.current[i] = node }} className="shrink-0" style={{ transformOrigin: 'left center', maxWidth: 'none' }}>
              <p className="mb-2.5 text-[13px] font-medium leading-5 text-[#f2a36b] sm:text-sm">{facts.join(' · ')}</p>
              <h3 className="font-semibold tracking-tight" style={{ fontSize: 'clamp(1.55rem, 4.2vw, 2.9rem)', lineHeight: 1.08, color: '#fff' }}>{card.title}</h3>
              <div className="mt-3 space-y-2 sm:mt-4">
                {others.map((part, p) => <div key={p} className="text-[13px] leading-5 text-white/75 sm:text-[15px] sm:leading-6">
                  <p className="max-w-2xl whitespace-pre-line">{part.label && <span className="mr-1.5 font-semibold text-white/90">{part.label}{/[?.]$/.test(part.label) ? '' : '.'}</span>}<LinkedText text={part.text} /></p>
                  {part.rows && <dl className="my-2 max-w-2xl border-t !border-white/15">
                    {part.rows.map((row, r) => <div key={r} className="flex items-baseline justify-between gap-4 border-b !border-white/15 py-1.5"><dt className="min-w-0">{row.name}</dt><dd className="shrink-0 font-semibold tabular-nums text-white">{row.value}</dd></div>)}
                  </dl>}
                </div>)}
              </div>
              {quote && <figure className="mt-4 sm:mt-6">
                {quote.label && <figcaption className="mb-1.5 text-[13px] font-medium text-white/60 sm:text-sm">{quote.label}</figcaption>}
                <blockquote className={`whitespace-pre-wrap border-l !border-[#f2a36b] pl-4 italic text-white/95 sm:pl-6 ${long ? 'text-[15px] leading-6 sm:text-lg sm:leading-8' : medium ? 'text-[17px] leading-7 sm:text-xl sm:leading-9' : 'text-xl leading-8 sm:text-3xl sm:leading-[1.3]'}`}
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  <LinkedText text={quote.text} />
                </blockquote>
              </figure>}
              </div>
            </div>
          })}
        </div>

        <div className="absolute inset-x-0 bottom-0 px-5 pb-10 sm:pb-14 sm:pl-10 sm:pr-16">
          <div className="mx-auto h-px w-full max-w-3xl bg-white/20">
            <div ref={bar} className="h-px origin-left bg-[#f2a36b]" style={{ transform: 'scaleX(0)' }} />
          </div>
        </div>

        <nav aria-label="Conversations" className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-2.5 sm:flex">
          {cards.map((card, i) => (
            <button key={i} type="button" onClick={() => jump(i)} aria-label={`Go to ${card.title}`} aria-current={i === active ? 'step' : undefined}
              className={`no-min-size h-2 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-[#f2a36b]' : 'w-2 bg-white/45 hover:bg-white/80'}`} />
          ))}
        </nav>

        <div ref={hint} className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-[13px] text-white/60">Scroll or tap</div>
      </div>
    </section>
  )
}
