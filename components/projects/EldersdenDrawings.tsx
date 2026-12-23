'use client'

/* eslint-disable @next/next/no-img-element -- two photographed drawing sheets and their enlarged view */

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

// The two CAD sheets Stef has for the base home (Dec 22), photographed from the screen. The title
// block with the designer's name, the program's toolbars and the tabs are cropped off, and the
// files carry no photo data. Tap one to see it larger; any tap or Esc closes it, like Pearl's photo.
const SHEETS = [
  { src: '/images/eldersden/eldersden-plans-elevations-20261222.webp', w: 1600, h: 1054, title: 'Plans and elevations', alt: 'CAD sheet of the EldersDEN home: the floor plans of each level with the elevations around them' },
  { src: '/images/eldersden/eldersden-section-ground-floor-20261222.webp', w: 1600, h: 1405, title: 'Section, ground floor and elevations', alt: 'CAD sheet of the EldersDEN home: a section through all three floors with the stair and elevator, the ground floor plan, and two elevations' },
]

export function EldersdenDrawings() {
  const [open, setOpen] = useState<number | null>(null)
  useEffect(() => {
    if (open === null) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(null) }
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = overflow }
  }, [open])
  const sheet = open === null ? null : SHEETS[open]

  return <>
    <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6">
      {SHEETS.map((item, i) => <li key={item.src}>
        <button type="button" onClick={() => setOpen(i)} aria-label={`Enlarge the drawing: ${item.title}`} className="no-min-size block w-full cursor-zoom-in overflow-hidden rounded-lg p-0 text-left">
          <img src={item.src} alt={item.alt} width={item.w} height={item.h} loading="lazy" className="block h-auto w-full rounded-lg" style={{ aspectRatio: `${item.w} / ${item.h}` }} />
        </button>
        <p className="mt-2 text-sm text-white/70">{item.title}</p>
      </li>)}
    </ul>
    {sheet && typeof document !== 'undefined' && createPortal(
      <div role="dialog" aria-modal="true" aria-label={sheet.alt} onClick={() => setOpen(null)}
        className="fixed inset-0 z-[200] flex cursor-zoom-out items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-8"
        style={{ animation: 'eldersden-in 180ms ease-out' }}>
        <style>{'@keyframes eldersden-in{from{opacity:0}to{opacity:1}}'}</style>
        <img src={sheet.src} alt={sheet.alt} width={sheet.w} height={sheet.h} className="block rounded-xl object-contain shadow-2xl"
          style={{ maxWidth: '96vw', maxHeight: '88svh', width: 'auto', height: 'auto', aspectRatio: `${sheet.w} / ${sheet.h}` }} />
      </div>,
      document.body,
    )}
  </>
}
