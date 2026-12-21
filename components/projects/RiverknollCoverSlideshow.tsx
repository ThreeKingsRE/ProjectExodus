'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react'
import { createContext, useContext, useId, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent, ReactNode, TouchEvent } from 'react'

type Slide = { src: string; title: string; alt: string; note?: string }

// A picture group passes its own sources so the viewer only flips through that group (Stef, Dec 21).
const OpenGallery = createContext<((src: string, opener: HTMLElement, group?: string[]) => boolean) | null>(null)
const GallerySlides = createContext<Slide[]>([])

const controlClass = 'inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

// Arrows on the cover fade in on hover (and show all the time on touch screens,
// which also take a swipe), so visitors can see there are more renders and step
// through them in place. Clicking the picture opens the full viewer at that render.
const coverArrowClass = 'absolute top-1/2 z-10 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-950/75 text-white shadow-lg transition-opacity duration-200 hover:bg-neutral-950/90 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-11 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100'

// One stage for both the cover and the full-screen viewer. Pictures sit side by side and
// the row slides, so stepping is a smooth swipe. The stage never changes size, only the
// pictures move inside it. The next and previous renders (and any already seen) stay
// mounted so nothing flashes blank. Every picture is shown whole (contain), never cropped.
function SlideStage({ slides, index, labelled = false, className, backdrop = 'bg-neutral-900' }: { slides: Slide[]; index: number; labelled?: boolean; className: string; backdrop?: string }) {
  const n = slides.length
  const [visited, setVisited] = useState<number[]>([])
  if (!visited.includes(index)) setVisited([...visited, index])
  const mounted = new Set<number>([index, ...visited])
  if (n > 1) for (const offset of [1, -1]) mounted.add((index + offset + n) % n)
  return (
    <div className={`relative overflow-hidden ${backdrop} ${className}`}>
      {slides.map((slide, i) => {
        if (!mounted.has(i)) return null
        let d = (i - index + n) % n
        if (d > n / 2) d -= n
        const current = d === 0
        return (
          <Image
            key={slide.src}
            src={slide.src}
            alt={labelled && current ? slide.alt : ''}
            aria-hidden={current ? undefined : true}
            width={1536}
            height={1024}
            unoptimized
            loading="eager"
            draggable={false}
            style={{ transform: `translateX(${Math.max(-1, Math.min(1, d)) * 100}%)` }}
            className={`absolute inset-0 h-full! w-full select-none object-contain transition-transform duration-500 ease-out motion-reduce:transition-none ${Math.abs(d) <= 1 ? 'opacity-100' : 'opacity-0'}`}
          />
        )
      })}
    </div>
  )
}

export function RiverknollCoverTrigger({ coverImage, count, plain = false }: { coverImage: string; count: number; /** Frame shaped like the cover picture itself, on the page's own tint, with no shadow. */ plain?: boolean }) {
  const openGallery = useContext(OpenGallery)
  const slides = useContext(GallerySlides)
  const [index, setIndex] = useState(() => Math.max(0, slides.findIndex(slide => slide.src === coverImage)))
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const swiped = useRef(false)
  const current = slides[index] ?? { src: coverImage, title: 'Riverknoll courtyard' }
  const canStep = slides.length > 1

  function step(offset: number) {
    setIndex(previous => (previous + offset + slides.length) % slides.length)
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
    <div className="group relative" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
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
        <SlideStage slides={slides.length > 0 ? slides : [{ src: coverImage, title: current.title, alt: '' }]} index={slides.length > 0 ? index : 0} className={plain ? 'aspect-[2/1] w-full rounded-xl' : 'aspect-[3/2] max-h-[62vh] w-full rounded-2xl'} backdrop={plain ? 'bg-[var(--init-tint)]' : undefined} />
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
      <div className="mt-2 flex justify-start">
        <button
          type="button"
          aria-haspopup="dialog"
          onClick={event => openGallery?.(current.src, event.currentTarget)}
          className="no-min-size inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-semibold text-[var(--foreground)] opacity-70 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <Images size={14} aria-hidden="true" /> View all {count} renders
        </button>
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

export function RiverknollGalleryViewer({ slides, children }: { slides: Slide[]; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const swipeStart = useRef<number | null>(null)
  const titleId = useId()
  const [index, setIndex] = useState<number | null>(null)
  const [shown, setShown] = useState<Slide[]>(slides)
  const current = index === null ? null : shown[index]

  function openGallery(src: string, clicked: HTMLElement, group?: string[]) {
    const element = dialog.current
    const list = group?.length ? group.map(g => slides.find(slide => slide.src === g)).filter((slide): slide is Slide => Boolean(slide)) : slides
    const start = list.findIndex(slide => slide.src === src)
    if (!element || element.open || start < 0) return false
    opener.current = clicked
    setShown(list)
    setIndex(start)
    element.showModal()
    closeButton.current?.focus()
    return true
  }

  function closeGallery() {
    dialog.current?.close()
  }

  function moveSlide(offset: number) {
    setIndex(previous => previous === null ? null : (previous + offset + shown.length) % shown.length)
  }

  function handleKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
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
          setIndex(null)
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
        {current && index !== null && (
          <div className="shrink-0 touch-pan-y" onClick={closeOnBackdrop} onTouchStart={event => { swipeStart.current = event.touches[0].clientX }} onTouchEnd={event => {
            const start = swipeStart.current
            swipeStart.current = null
            if (start === null) return
            const dx = event.changedTouches[0].clientX - start
            if (Math.abs(dx) > 50) moveSlide(dx < 0 ? 1 : -1)
          }}>
            <SlideStage slides={shown} index={index} labelled className="aspect-[3/2] max-h-[70dvh] w-full" />
          </div>
        )}
        {current && index !== null && (
          <div className="flex min-h-24 shrink-0 items-center justify-between gap-3 px-3 py-2 sm:px-5 sm:py-3">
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
