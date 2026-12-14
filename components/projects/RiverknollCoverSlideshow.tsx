'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react'
import { createContext, useContext, useEffect, useId, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent, ReactNode, TouchEvent } from 'react'

type Slide = { src: string; title: string; alt: string; note?: string }

const OpenGallery = createContext<((src: string, opener: HTMLElement) => boolean) | null>(null)
const GallerySlides = createContext<Slide[]>([])

const controlClass = 'inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

// Arrows on the cover fade in on hover (and show all the time on touch screens,
// which also take a swipe), so visitors can see there are more renders and step
// through them in place. Clicking the picture opens the full viewer at that render.
const coverArrowClass = 'absolute top-1/2 z-10 inline-flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-neutral-950/75 text-white shadow-lg transition-opacity duration-200 hover:bg-neutral-950/90 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:size-11 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100'

export function RiverknollCoverTrigger({ coverImage, count }: { coverImage: string; count: number }) {
  const openGallery = useContext(OpenGallery)
  const slides = useContext(GallerySlides)
  const [index, setIndex] = useState(() => Math.max(0, slides.findIndex(slide => slide.src === coverImage)))
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const swiped = useRef(false)
  const current = slides[index] ?? { src: coverImage, title: 'Riverknoll courtyard' }
  const canStep = slides.length > 1

  // Renders to keep mounted: everything visited, plus the next and previous.
  const [visited, setVisited] = useState<number[]>([])
  const seen = new Set<number>(visited)
  if (canStep) for (const offset of [1, -1]) seen.add((index + offset + slides.length) % slides.length)
  useEffect(() => {
    setVisited(previous => (previous.includes(index) ? previous : [...previous, index]))
  }, [index])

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
        className="relative block w-full cursor-pointer rounded-2xl text-left shadow-[0_24px_50px_-28px_rgba(59,42,20,0.7)] focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {/* Pictures sit side by side and the row slides, so stepping reads as a smooth
            swipe instead of a flip. The next and previous renders (and any already seen)
            stay mounted so nothing flashes blank. The whole picture is shown, never cropped. */}
        <span className="relative block aspect-[3/2] max-h-[44vh] w-full overflow-hidden rounded-2xl bg-neutral-900">
          {slides.length > 0 ? slides.map((slide, i) => {
            if (!seen.has(i) && i !== index) return null
            const n = slides.length
            let d = (i - index + n) % n
            if (d > n / 2) d -= n
            const near = Math.abs(d) <= 1
            return (
              <Image
                key={slide.src}
                src={slide.src}
                alt=""
                width={1536}
                height={1024}
                unoptimized
                loading="eager"
                style={{ transform: `translateX(${Math.max(-1, Math.min(1, d)) * 100}%)` }}
                className={`absolute inset-0 h-full w-full object-contain transition-transform duration-500 ease-out motion-reduce:transition-none ${near ? 'opacity-100' : 'opacity-0'}`}
              />
            )
          }) : (
            <Image src={coverImage} alt="" width={1536} height={1024} unoptimized className="absolute inset-0 h-full w-full object-contain" />
          )}
        </span>
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-neutral-950/90 px-3 py-2 text-sm font-semibold text-white sm:bottom-4 sm:right-4">
          <Images size={16} aria-hidden="true" /> View {count} renders
        </span>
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
    </div>
  )
}

export function RiverknollRenderLink({ href, children }: { href: string; children: ReactNode }) {
  const openGallery = useContext(OpenGallery)

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    if (openGallery?.(href, event.currentTarget)) event.preventDefault()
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
  const titleId = useId()
  const [index, setIndex] = useState<number | null>(null)
  const current = index === null ? null : slides[index]

  function openGallery(src: string, clicked: HTMLElement) {
    const element = dialog.current
    const start = slides.findIndex(slide => slide.src === src)
    if (!element || element.open || start < 0) return false
    opener.current = clicked
    setIndex(start)
    element.showModal()
    closeButton.current?.focus()
    return true
  }

  function closeGallery() {
    dialog.current?.close()
  }

  function moveSlide(offset: number) {
    setIndex(previous => previous === null ? null : (previous + offset + slides.length) % slides.length)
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
        className="m-auto max-h-[94dvh] w-[96vw] max-w-6xl overflow-y-auto rounded-2xl border border-white/15 bg-neutral-950 p-0 text-white shadow-2xl backdrop:bg-black/80"
      >
        <header className="flex items-center justify-between gap-3 px-3 py-2 sm:px-5">
          <h2 id={titleId} className="text-base font-semibold">Riverknoll concept renders</h2>
          <button ref={closeButton} type="button" aria-label="Close slideshow" className={controlClass} onClick={closeGallery}>
            <X size={21} aria-hidden="true" />
          </button>
        </header>
        {current && (
          <div className="flex min-h-32 items-center justify-center bg-black" onClick={closeOnBackdrop}>
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={1536}
              height={1024}
              unoptimized
              loading="eager"
              className="max-h-[68dvh] max-w-full h-auto w-auto object-contain"
            />
          </div>
        )}
        {current && index !== null && (
          <div className="flex items-center justify-between gap-3 px-3 py-2 sm:px-5 sm:py-3">
            <button type="button" aria-label="Previous render" className={controlClass} onClick={() => moveSlide(-1)}>
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
            <div aria-live="polite" aria-atomic="true" className="min-w-0 text-center">
              <p className="text-sm font-semibold">{current.title}</p>
              <p className="mt-0.5 text-xs text-neutral-300">{index + 1} of {slides.length}</p>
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
