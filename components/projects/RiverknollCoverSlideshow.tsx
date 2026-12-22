'use client'

/* eslint-disable @next/next/no-img-element -- plain sources, so the slideshow and the campus tour share one download of each picture */

import { ChevronLeft, ChevronRight, Images, Pause, Play, X } from 'lucide-react'
import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties, KeyboardEvent, MouseEvent, ReactNode, TouchEvent } from 'react'
import { useReducedMotion } from './usePinnedWalk'

type Slide = {
  src: string
  title: string
  alt: string
  note?: string
  /** Width over height. Left out, the picture is fitted into the whole frame. */
  ratio?: number
  /** The same room as the picture before it, facing the other way. */
  turn?: boolean
}

/** The cover moves on by itself this often (Stef, Dec 22). */
const AUTO_SWIPE_MS = 7000

// A picture group passes its own sources so the viewer only flips through that group (Stef, Dec 21).
const OpenGallery = createContext<((src: string, opener: HTMLElement, group?: string[]) => boolean) | null>(null)
const GallerySlides = createContext<Slide[]>([])

const controlClass = 'inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

// Arrows on the cover fade in on hover (and show all the time on touch screens,
// which also take a swipe), so visitors can see there are more renders and step
// through them in place. Clicking the picture opens the full viewer at that render.
const coverArrowClass = 'absolute top-1/2 z-10 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-950/75 text-white shadow-lg transition-opacity duration-200 hover:bg-neutral-950/90 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-11 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100'

const wrap = (position: number, count: number) => ((position % count) + count) % count

const slideWidth = ({ ratio }: Slide) => (ratio ? `min(100cqw, ${(ratio * 100).toFixed(2)}cqh)` : '100cqw')

// One stage for both the cover and the full-screen viewer. Pictures sit in one endless row (position 3 of
// three pictures is the first one again, further along) and the row moves as one piece, so a picture never
// crosses the one on show, however few there are or however fast the taps. A room and its opposite view
// touch, blended where they meet, so going from one to the other swings around like the turns in the
// campus tour; different rooms keep a full frame between them. The picture on show is always at rest in
// the middle, and a step slides the row in from where it was. Neighbours are mounted ahead of time so
// nothing flashes blank. Every picture is shown whole, never cropped, and the stage never changes size.
function SlideStage({ slides, position, labelled = false, className, backdrop = 'bg-neutral-900' }: { slides: Slide[]; position: number; labelled?: boolean; className: string; backdrop?: string }) {
  const row = useRef<HTMLDivElement>(null)
  const shown = useRef(position)
  const [opened] = useState(position)
  // One neighbour each side until someone starts flipping, then two, so quick taps stay smooth.
  const [flipped, setFlipped] = useState(false)
  if (!flipped && position !== opened) setFlipped(true)
  const reach = slides.length < 2 ? 0 : flipped ? 2 : 1
  const at = (place: number) => slides[wrap(place, slides.length)]
  /** From the middle of one picture to the middle of the next. */
  const gap = (place: number) => (at(place + 1).turn ? `(${slideWidth(at(place))} + ${slideWidth(at(place + 1))}) * 0.46` : '100cqw')
  const middle = (place: number) => {
    let sum = '50%'
    for (let i = position; i < place; i++) sum += ` + ${gap(i)}`
    for (let i = place; i < position; i++) sum += ` - ${gap(i)}`
    return `calc(${sum})`
  }

  useLayoutEffect(() => {
    const node = row.current
    const from = shown.current
    shown.current = position
    if (!node || from === position || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const before = node.querySelector<HTMLElement>(`[data-place="${from}"]`)
    const now = node.querySelector<HTMLElement>(`[data-place="${position}"]`)
    if (!before || !now) return
    // Pick up from wherever the row is right now, so a tap in the middle of a slide carries on smoothly.
    const moving = new DOMMatrixReadOnly(getComputedStyle(node).transform).m41
    node.getAnimations().forEach(animation => animation.cancel())
    const start = moving + now.offsetLeft + now.offsetWidth / 2 - before.offsetLeft - before.offsetWidth / 2
    // Quick taps hurry the row along so it keeps up with them.
    const timing = Math.abs(moving) > 1 ? { duration: 320, easing: 'cubic-bezier(0.1, 0.7, 0.3, 1)' } : { duration: 700, easing: 'cubic-bezier(0.3, 0.1, 0.2, 1)' }
    node.animate([{ transform: `translate3d(${start}px, 0, 0)` }, { transform: 'translate3d(0, 0, 0)' }], timing)
  }, [position])

  return (
    <div className={`relative overflow-hidden ${backdrop} ${className}`}>
      <style>{stageStyles}</style>
      <div className="absolute inset-0 overflow-hidden" style={{ containerType: 'size' }}>
        <div ref={row} className="absolute inset-0 will-change-transform">
          {Array.from({ length: reach * 2 + 1 }, (_, i) => position - reach + i).map(place => {
            const slide = at(place)
            const current = place === position
            return (
              <img
                key={place}
                data-place={place}
                data-current={current ? '' : undefined}
                src={slide.src}
                alt={labelled && current ? slide.alt : ''}
                aria-hidden={current ? undefined : true}
                draggable={false}
                className="rk-slide absolute top-1/2 max-w-none! select-none object-contain"
                style={{ left: middle(place), width: slideWidth(slide), height: slide.ratio ? 'auto' : '100%', aspectRatio: slide.ratio } as CSSProperties}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}

// Only the picture on show is visible at rest. Its neighbours show while the row moves. The one coming in
// lies on top with soft edges that firm up as it lands; the one going out stays solid underneath.
const stageStyles = `
@property --seam { syntax: '<percentage>'; inherits: false; initial-value: 0%; }
.rk-slide {
  --seam: 8%;
  transform: translate(-50%, -50%);
  opacity: 0;
  -webkit-mask-image: linear-gradient(to right, transparent, #000 var(--seam), #000 calc(100% - var(--seam)), transparent);
  mask-image: linear-gradient(to right, transparent, #000 var(--seam), #000 calc(100% - var(--seam)), transparent);
  transition: opacity 260ms ease-out 400ms, --seam 0s 700ms;
}
.rk-slide[data-current] { --seam: 0%; opacity: 1; z-index: 1; transition: opacity 90ms ease-out, --seam 250ms ease-in 450ms }
@media (prefers-reduced-motion: reduce) { .rk-slide, .rk-slide[data-current] { transition: none } }
`

export function RiverknollCoverTrigger({ coverImage, count, plain = false }: {
  coverImage: string
  count: number
  /** The new Riverknoll page: a frame shaped like the cover picture itself, on the page's own tint, with no shadow, that moves on by itself. */
  plain?: boolean
}) {
  const openGallery = useContext(OpenGallery)
  const slides = useContext(GallerySlides)
  const [position, setPosition] = useState(() => Math.max(0, slides.findIndex(slide => slide.src === coverImage)))
  const index = slides.length ? wrap(position, slides.length) : 0
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const swiped = useRef(false)
  const current = slides[index] ?? { src: coverImage, title: 'Riverknoll courtyard' }
  const canStep = slides.length > 1
  const frame = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [onScreen, setOnScreen] = useState(true)
  // Plays unless the visitor paused it, or asked their device for less motion (they can still press play).
  const [chosen, setChosen] = useState<boolean | null>(null)
  const playing = chosen ?? !reduced
  const auto = plain && canStep

  useEffect(() => {
    if (!auto || !frame.current) return
    const watcher = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.4 })
    watcher.observe(frame.current)
    return () => watcher.disconnect()
  }, [auto])

  // The next picture comes a full seven seconds after the last move, whoever made it, and only while
  // someone can see it: not in a background tab, scrolled away, or behind the open viewer.
  useEffect(() => {
    if (!auto || !playing || !onScreen) return
    const timer = window.setInterval(() => {
      if (!document.hidden && !document.querySelector('dialog[open]')) setPosition(previous => previous + 1)
    }, AUTO_SWIPE_MS)
    return () => window.clearInterval(timer)
  }, [auto, playing, onScreen, position])

  function step(offset: number) {
    setPosition(previous => previous + offset)
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
    swiped.current = false
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current
    touchStart.current = null
    if (!start || !canStep) return
    const touch = event.changedTouches[0]
    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return
    swiped.current = true
    step(dx < 0 ? 1 : -1)
  }

  return (
    <div ref={frame} className="group relative" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`View all ${count} Riverknoll renders, starting with ${current.title}`}
        onClick={event => {
          if (swiped.current) {
            swiped.current = false
            return
          }
          openGallery?.(current.src, event.currentTarget)
        }}
        className={`relative block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 ${plain ? 'rounded-xl' : 'rounded-2xl shadow-[0_24px_50px_-28px_rgba(59,42,20,0.7)]'}`}
      >
        <SlideStage slides={slides.length > 0 ? slides : [{ src: coverImage, title: current.title, alt: '' }]} position={slides.length > 0 ? position : 0} className={plain ? 'aspect-[2/1] w-full rounded-xl' : 'aspect-[3/2] max-h-[62vh] w-full rounded-2xl'} backdrop={plain ? 'bg-[var(--init-tint)]' : undefined} />
        {canStep && (
          <span aria-hidden="true" className="absolute left-3 top-3 rounded-full bg-neutral-950/75 px-2.5 py-1 text-xs font-semibold text-white transition-opacity duration-200 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100 sm:left-4 sm:top-4">
            {index + 1} / {slides.length}
          </span>
        )}
      </button>
      {canStep && (
        <>
          <button type="button" aria-label="Show previous render" onClick={() => step(-1)} className={`${coverArrowClass} left-2 sm:left-3`}>
            <ChevronLeft size={22} aria-hidden="true" />
          </button>
          <button type="button" aria-label="Show next render" onClick={() => step(1)} className={`${coverArrowClass} right-2 sm:right-3`}>
            <ChevronRight size={22} aria-hidden="true" />
          </button>
        </>
      )}
      {/* Sits under the picture, not on it, so the whole render stays in view. */}
      <div className="mt-2 flex items-center justify-start gap-1">
        <button
          type="button"
          aria-haspopup="dialog"
          title="See every picture from the tour, from the first one"
          onClick={event => openGallery?.(slides[0]?.src ?? current.src, event.currentTarget)}
          className="no-min-size inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-[var(--foreground)] opacity-70 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Images size={14} aria-hidden="true" /> View all {count} renders
        </button>
        {auto && (
          <button
            type="button"
            title={playing ? 'Stop the pictures from changing by themselves' : 'Change the picture every 7 seconds'}
            onClick={() => setChosen(!playing)}
            className="no-min-size inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-[var(--foreground)] opacity-70 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {playing ? <><Pause size={13} aria-hidden="true" /> Pause</> : <><Play size={13} aria-hidden="true" /> Play</>}
          </button>
        )}
      </div>
    </div>
  )
}

export function RiverknollRenderLink({ href, group, children }: { href: string; group?: string[]; children: ReactNode }) {
  const openGallery = useContext(OpenGallery)

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (openGallery?.(href, event.currentTarget, group)) event.preventDefault()
  }

  return (
    <a
      href={href}
      aria-haspopup={openGallery ? 'dialog' : undefined}
      onClick={handleClick}
      className="block transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
    >
      {children}
    </a>
  )
}

export function RiverknollGalleryViewer({ slides, groupSlides = [], children }: { /** The slideshow at the top of the page. */ slides: Slide[]; /** Pictures shown in groups further down, which open as their own short slideshow. */ groupSlides?: Slide[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const swipeStart = useRef<number | null>(null)
  const titleId = useId()
  const lastStep = useRef(0)
  const [position, setPosition] = useState<number | null>(null)
  const [shown, setShown] = useState<Slide[]>(slides)
  const index = position === null ? null : wrap(position, shown.length)
  const current = index === null ? null : shown[index]

  function openGallery(src: string, clicked: HTMLElement, group?: string[]) {
    const element = dialog.current
    const list = group?.length ? group.map(g => [...groupSlides, ...slides].find(slide => slide.src === g)).filter((slide): slide is Slide => Boolean(slide)) : slides
    const start = list.findIndex(slide => slide.src === src)
    if (!element || element.open || start < 0) return false
    opener.current = clicked
    setShown(list)
    setPosition(start)
    element.showModal()
    closeButton.current?.focus()
    return true
  }

  function closeGallery() {
    dialog.current?.close()
  }

  function moveSlide(offset: number) {
    setPosition(previous => previous === null ? null : previous + offset)
  }

  function handleKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    // Holding the key flips at the pace of the slide, instead of piling up steps.
    if (event.repeat && event.timeStamp - lastStep.current < 520) return
    lastStep.current = event.timeStamp
    moveSlide(event.key === 'ArrowLeft' ? -1 : 1)
  }

  function closeOnBackdrop(event: MouseEvent<HTMLElement>) {
    if (event.target === event.currentTarget) closeGallery()
  }

  return (
    <OpenGallery.Provider value={openGallery}>
      <GallerySlides.Provider value={slides}>{children}</GallerySlides.Provider>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onKeyDown={handleKeys}
        onClick={closeOnBackdrop}
        onClose={() => {
          setPosition(null)
          opener.current?.focus()
        }}
        className="m-auto max-h-[94dvh] w-[96vw] max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-neutral-950 p-0 text-white shadow-2xl backdrop:bg-black/80 open:flex"
      >
        <header className="flex shrink-0 items-center justify-between gap-3 px-3 py-2 sm:px-5">
          <h2 id={titleId} className="text-base font-semibold">Riverknoll concept renders</h2>
          <button ref={closeButton} type="button" aria-label="Close slideshow" className={controlClass} onClick={closeGallery}>
            <X size={21} aria-hidden="true" />
          </button>
        </header>
        {current && position !== null && index !== null && (
          <div className="shrink-0 touch-pan-y" onClick={closeOnBackdrop} onTouchStart={event => { swipeStart.current = event.touches[0].clientX }} onTouchEnd={event => {
            const start = swipeStart.current
            swipeStart.current = null
            if (start === null) return
            const dx = event.changedTouches[0].clientX - start
            if (Math.abs(dx) > 50) moveSlide(dx < 0 ? 1 : -1)
          }}>
            <SlideStage slides={shown} position={position} labelled className="aspect-[3/2] max-h-[70dvh] w-full" />
          </div>
        )}
        {current && position !== null && index !== null && (
          <div className="flex min-h-28 shrink-0 items-center justify-between gap-3 px-3 py-2 sm:min-h-24 sm:px-5 sm:py-3">
            <button type="button" aria-label="Previous render" className={controlClass} onClick={() => moveSlide(-1)}>
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
            <div aria-live="polite" aria-atomic="true" className="min-w-0 text-center">
              <p className="text-sm font-semibold">{current.title}</p>
              <p className="mt-0.5 text-xs text-neutral-300">{index + 1} of {shown.length}</p>
              {current.note && <p className="mt-1 text-xs leading-4 text-neutral-300">{current.note}</p>}
            </div>
            <button type="button" aria-label="Next render" className={controlClass} onClick={() => moveSlide(1)}>
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          </div>
        )}
      </dialog>
    </OpenGallery.Provider>
  )
}
