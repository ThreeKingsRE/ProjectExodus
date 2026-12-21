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

// Each conversation gets its own warm glow, drifting across the stage as you move between them.
const glows = [
  ['18% 30%', 'rgba(184,80,12,0.38)'],
  ['82% 26%', 'rgba(242,163,107,0.26)'],
  ['24% 72%', 'rgba(150,62,20,0.34)'],
  ['78% 70%', 'rgba(212,120,60,0.28)'],
  ['50% 40%', 'rgba(120,90,60,0.30)'],
]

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
      if (counter.current) counter.current.textContent = String(current + 1).padStart(2, '0')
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

  if (count === 0) return null

  return (
    <section
      ref={section}
      aria-label={title}
      className="relative my-6 text-white"
      style={{ height: skipped === null ? `${count * 95}svh` : `${skipped}px` }}
    >
      <div
        ref={stage}
        onClick={event => { if (skippedRef.current) return; if ((event.target as HTMLElement).closest('button, a')) return; if (active >= count - 1) skip(); else jump(active + 1) }}
        className="absolute left-0 top-0 z-30 h-screen w-full cursor-pointer overflow-hidden rounded-2xl bg-[#0f0d0b]"
      >
        {cards.map((card, i) => {
          const [at, color] = glows[i % glows.length]
          return <div key={`glow-${i}`} ref={node => { backdrops.current[i] = node }} aria-hidden="true"
            className="pointer-events-none absolute inset-0 will-change-transform"
            style={{ opacity: i === 0 ? 1 : 0, background: `radial-gradient(60% 55% at ${at}, ${color}, rgba(15,13,11,0) 70%)` }} />
        })}

        {/* A large opening quote mark sits behind every conversation. */}
        <div aria-hidden="true" className="pointer-events-none absolute -left-2 top-16 select-none leading-none text-white/[0.06] sm:left-8 sm:top-20"
          style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 'clamp(14rem, 38vw, 30rem)' }}>“</div>

        <div className="pointer-events-none absolute left-1/2 top-3 z-40 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#b8500c] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white shadow sm:text-[11px] sm:tracking-[0.18em]">Prototype · preview only</div>

        {/* One centered line: title, counter, skip. */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-center gap-2.5 whitespace-nowrap px-4 pt-20 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/80 sm:gap-4 sm:pt-24 sm:text-xs sm:tracking-[0.22em]">
          <span>{title}</span>
          <span aria-hidden="true" className="text-white/40">·</span>
          <span className="tabular-nums"><span ref={counter}>01</span> / {String(count).padStart(2, '0')}</span>
          {skipped === null && <button type="button" onClick={skip} aria-label="Skip the conversations" className="no-min-size pointer-events-auto ml-1 rounded-full border border-white/35 bg-black/30 px-2.5 py-1 text-[11px] font-semibold normal-case tracking-normal text-white backdrop-blur sm:px-3 sm:text-xs">
            Skip
          </button>}
        </div>

        <div className="absolute inset-x-0 bottom-20 top-28 sm:bottom-28 sm:top-36">
          {cards.map((card, i) => {
            const quote = card.parts.find(part => part.quote)
            const others = card.parts.filter(part => part !== quote)
            const replied = card.status && /^replied/i.test(card.status)
            const long = (quote?.text.length ?? 0) > 380
            const medium = (quote?.text.length ?? 0) > 200
            return <div key={i} ref={node => { scenes.current[i] = node }} aria-hidden={i !== active}
              className="absolute inset-0 mx-auto flex max-w-3xl flex-col justify-center px-5 will-change-transform sm:px-10"
              style={{ opacity: i === 0 ? 1 : 0, visibility: i === 0 ? 'visible' : 'hidden' }}>
              <div ref={node => { fits.current[i] = node }} className="shrink-0" style={{ transformOrigin: 'left center', maxWidth: 'none' }}>
              <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#f2a36b] sm:text-xs">
                <span>{String(i + 1).padStart(2, '0')}{card.dates.map(date => ` · ${date.label} ${date.value}`).join('')}</span>
                {card.status && <span className={`rounded-full px-2.5 py-0.5 text-[10px] tracking-[0.12em] sm:text-[11px] ${replied ? 'bg-[#f2a36b] text-[#2a1708]' : 'border border-white/40 text-white/85'}`}>{card.status}</span>}
              </div>
              <h3 className="font-semibold tracking-tight" style={{ fontSize: 'clamp(1.55rem, 4.2vw, 2.9rem)', lineHeight: 1.08, color: '#fff' }}>{card.title}</h3>
              <div className="mt-3 space-y-2 sm:mt-4">
                {others.map((part, p) => <p key={p} className="max-w-2xl text-[13px] leading-5 text-white/75 sm:text-[15px] sm:leading-6">
                  {part.label && <span className="mr-1.5 font-semibold text-white/90">{part.label}.</span>}<LinkedText text={part.text} />
                </p>)}
              </div>
              {quote && <figure className="mt-4 sm:mt-6">
                {quote.label && <figcaption className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/55 sm:text-xs">{quote.label}</figcaption>}
                <blockquote className={`whitespace-pre-wrap border-l-2 border-[#f2a36b] pl-4 italic text-white/95 sm:pl-6 ${long ? 'text-[15px] leading-6 sm:text-lg sm:leading-8' : medium ? 'text-[17px] leading-7 sm:text-xl sm:leading-9' : 'text-xl leading-8 sm:text-3xl sm:leading-[1.3]'}`}
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  <LinkedText text={quote.text} />
                </blockquote>
              </figure>}
              </div>
            </div>
          })}
        </div>

        <div className="absolute inset-x-0 bottom-0 px-5 pb-10 sm:px-10 sm:pb-14">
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

        <div ref={hint} className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/70">Scroll or tap</div>
      </div>
    </section>
  )
}
