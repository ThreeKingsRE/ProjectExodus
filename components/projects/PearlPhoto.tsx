'use client'

/* eslint-disable @next/next/no-img-element -- a small hand-placed photo and its enlarged view */

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

const SRC = '/images/riverknoll-renewal/riverknoll-courtyard-kitten.webp'
const ALT = 'Pearl the kitten in a Riverknoll courtyard'

/**
 * PROTOTYPE (preview only): the photo of Pearl beside the Why paragraph. Tap it to see it larger,
 * centered on a dark backdrop; any tap (on the photo or around it) or Esc closes it (Stef, Dec 21).
 */
export function PearlPhoto() {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false) }
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = overflow }
  }, [open])

  return <>
    <button type="button" onClick={() => setOpen(true)} aria-label="Enlarge the photo of Pearl" className="no-min-size float-right mb-2 ml-4 mt-1 block w-28 cursor-zoom-in rounded-xl p-0 sm:w-44">
      <img src={SRC} alt={ALT} width={600} height={859} loading="lazy" className="block w-full rounded-xl object-cover shadow-[0_10px_24px_-16px_rgba(59,42,20,0.6)]" style={{ aspectRatio: '600 / 859', height: 'auto' }} />
    </button>
    {open && typeof document !== 'undefined' && createPortal(
      <div role="dialog" aria-modal="true" aria-label={ALT} onClick={() => setOpen(false)}
        className="fixed inset-0 z-[200] flex cursor-zoom-out items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        style={{ animation: 'pearl-in 180ms ease-out' }}>
        <style>{'@keyframes pearl-in{from{opacity:0}to{opacity:1}}'}</style>
        <img src={SRC} alt={ALT} width={600} height={859} className="block rounded-2xl object-contain shadow-2xl"
          style={{ maxWidth: 'min(92vw, 600px)', maxHeight: '88svh', width: 'auto', height: 'auto', aspectRatio: '600 / 859' }} />
      </div>,
      document.body,
    )}
  </>
}
