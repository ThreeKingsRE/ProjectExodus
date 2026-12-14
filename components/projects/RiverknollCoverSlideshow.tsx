'use client'

import Image from 'next/image'
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react'
import { useId, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import { riverknollGallerySlides } from './RiverknollConceptRenders'

const controlClass = 'inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

export function RiverknollCoverSlideshow({ coverImage }: { coverImage: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const titleId = useId()
  const slides = riverknollGallerySlides(coverImage)
  const [isOpen, setIsOpen] = useState(false)
  const [index, setIndex] = useState(0)
  const current = slides[index]

  function openSlideshow() {
    const element = dialog.current
    if (!element || element.open) return
    setIndex(0)
    setIsOpen(true)
    element.showModal()
    closeButton.current?.focus()
  }

  function moveSlide(offset: number) {
    setIndex(previous => (previous + offset + slides.length) % slides.length)
  }

  function handleArrowKeys(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    moveSlide(event.key === 'ArrowLeft' ? -1 : 1)
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-label={`View all ${slides.length} Riverknoll renders`}
        onClick={openSlideshow}
        className="relative block w-full cursor-pointer rounded-2xl text-left shadow-[0_24px_50px_-28px_rgba(59,42,20,0.7)] focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        <Image
          src={coverImage}
          alt=""
          width={1536}
          height={1024}
          unoptimized
          className="aspect-[3/2] max-h-[44vh] w-full rounded-2xl object-cover"
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-full bg-neutral-950/90 px-3 py-2 text-sm font-semibold text-white sm:bottom-4 sm:right-4">
          <Images size={16} aria-hidden="true" /> View {slides.length} renders
        </span>
      </button>
      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        onKeyDown={handleArrowKeys}
        onClose={() => {
          setIsOpen(false)
          trigger.current?.focus()
        }}
        className="m-auto max-h-[94dvh] w-[96vw] max-w-6xl overflow-y-auto rounded-2xl border border-white/15 bg-neutral-950 p-0 text-white shadow-2xl backdrop:bg-black/80"
      >
        <header className="flex items-center justify-between gap-3 px-3 py-2 sm:px-5">
          <h2 id={titleId} className="text-base font-semibold">Riverknoll concept renders</h2>
          <button ref={closeButton} type="button" aria-label="Close slideshow" className={controlClass} onClick={() => dialog.current?.close()}>
            <X size={21} aria-hidden="true" />
          </button>
        </header>
        {isOpen && (
          <div className="relative h-[min(66dvh,48rem)] bg-black">
            <Image key={current.src} src={current.src} alt={current.alt} fill unoptimized loading="eager" className="object-contain" />
          </div>
        )}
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
      </dialog>
    </>
  )
}
