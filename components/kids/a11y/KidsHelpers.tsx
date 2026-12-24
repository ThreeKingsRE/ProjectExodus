'use client'

import { useEffect, useRef, useState } from 'react'
import { A11Y_DEFAULTS, applyA11y, kidsSpeak, readA11y, saveA11y, type KidsA11y } from '@/lib/kids/a11y'

const TOGGLES: { key: keyof KidsA11y; emoji: string; label: string; help: string }[] = [
  { key: 'tapToHear', emoji: '👂', label: 'Tap to hear', help: 'Tap any words and they are read out loud.' },
  { key: 'easyFont', emoji: '🔤', label: 'Easy-read letters', help: 'Rounder letters that are easier to tell apart.' },
  { key: 'spacing', emoji: '↔️', label: 'More space', help: 'More room between letters, words and lines.' },
  { key: 'ruler', emoji: '📏', label: 'Reading strip', help: 'A bright strip follows your finger to help you keep your place.' },
  { key: 'contrast', emoji: '🌓', label: 'High contrast', help: 'Black and white, with thick outlines.' },
  { key: 'calm', emoji: '🧘', label: 'Calm mode', help: 'No moving pictures and a plain background.' },
  { key: 'bigButtons', emoji: '🔘', label: 'Bigger buttons', help: 'Every button gets bigger and easier to tap.' },
]

/**
 * The "Helpers" button in the kids' header and its panel, plus the site-wide pieces they switch
 * on: tap to hear, the reading strip, and a polite announcer for screen readers.
 */
export function KidsHelpers() {
  const [open, setOpen] = useState(false)
  const [s, setS] = useState<KidsA11y>(A11Y_DEFAULTS)
  const panel = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const [rulerY, setRulerY] = useState<number | null>(null)

  useEffect(() => {
    const v = readA11y()
    // Follow the device when nothing was picked yet
    if (!localStorage.getItem('kx_a11y')) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) v.calm = true
      if (window.matchMedia('(prefers-contrast: more)').matches) v.contrast = true
    }
    setS(v); applyA11y(v)
  }, [])

  function update(next: KidsA11y) { setS(next); saveA11y(next) }

  // Esc closes the panel and puts focus back on the button
  useEffect(() => {
    if (!open) return
    panel.current?.querySelector<HTMLElement>('input,button')?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus() } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Tap to hear: tapping words (not buttons or links, which keep working as usual) reads them out
  useEffect(() => {
    if (!s.tapToHear) return
    function onClick(e: MouseEvent) {
      const t = e.target as HTMLElement | null
      if (!t || t.closest('a,button,input,select,textarea,label,[data-kx-no-hear]')) return
      const block = t.closest('p,h1,h2,h3,h4,li,td,th,blockquote,figcaption,.kids-book-text') as HTMLElement | null
      if (!block || !block.closest('.kids-site')) return
      const text = block.innerText.trim()
      if (!text) return
      block.classList.add('kids-hearing')
      kidsSpeak(text, { rate: s.rate, onEnd: () => block.classList.remove('kids-hearing') })
      setTimeout(() => block.classList.remove('kids-hearing'), 15000)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [s.tapToHear, s.rate])

  // Reading strip follows the pointer or finger
  useEffect(() => {
    if (!s.ruler) { setRulerY(null); return }
    const move = (e: PointerEvent) => setRulerY(e.clientY)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', move)
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerdown', move) }
  }, [s.ruler])

  return (
    <>
      <button ref={button} type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="kids-helpers"
        className="kids-helpers-btn rounded-full bg-[var(--muted)] px-3 py-2 font-black text-[var(--foreground)]">
        <span aria-hidden="true">🧩</span><span className="hidden sm:inline"> Helpers</span><span className="sr-only sm:hidden">Helpers: accessibility settings</span>
      </button>

      {open && (
        <div ref={panel} id="kids-helpers" role="dialog" aria-modal="false" aria-labelledby="kids-helpers-title"
          className="kids-card fixed inset-x-3 top-20 z-[70] mx-auto max-h-[80vh] max-w-2xl overflow-y-auto p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 id="kids-helpers-title" className="text-2xl font-black text-[var(--foreground)]"><span aria-hidden="true">🧩 </span>Helpers</h2>
              <p className="font-semibold text-theme-muted">Make the playground work the way you like. These stay on this device.</p>
            </div>
            <button type="button" onClick={() => { setOpen(false); button.current?.focus() }} className="kids-big-btn kids-quiet text-base">Close</button>
          </div>

          <fieldset className="mt-4">
            <legend className="font-black text-[var(--foreground)]">Text size</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {([100, 125, 150, 200] as const).map(z => (
                <button key={z} type="button" onClick={() => update({ ...s, size: z })} aria-pressed={s.size === z}
                  className={`min-h-12 rounded-xl border-4 px-4 font-black ${s.size === z ? 'border-[var(--primary)] bg-[var(--muted)]' : 'border-[var(--border)]'} text-[var(--foreground)]`}>
                  {z === 100 ? 'Normal' : z === 125 ? 'Big' : z === 150 ? 'Bigger' : 'Biggest'}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {TOGGLES.map(t => (
              <label key={t.key} className={`flex cursor-pointer items-start gap-3 rounded-2xl border-4 p-3 ${s[t.key] ? 'border-[var(--primary)] bg-[var(--muted)]' : 'border-[var(--border)]'}`}>
                <input type="checkbox" className="mt-1 h-6 w-6 shrink-0" checked={Boolean(s[t.key])} onChange={e => update({ ...s, [t.key]: e.target.checked })} />
                <span>
                  <span className="block font-black text-[var(--foreground)]"><span aria-hidden="true">{t.emoji} </span>{t.label}</span>
                  <span className="block text-sm font-semibold text-theme-muted">{t.help}</span>
                </span>
              </label>
            ))}
          </div>

          <div className="mt-4">
            <label htmlFor="kids-rate" className="font-black text-[var(--foreground)]">Reading-aloud speed</label>
            <div className="mt-2 flex items-center gap-3">
              <span aria-hidden="true">🐢</span>
              <input id="kids-rate" type="range" min={0.5} max={1.5} step={0.1} value={s.rate}
                onChange={e => update({ ...s, rate: Number(e.target.value) })} className="w-full" aria-valuetext={`${Math.round(s.rate * 100)} percent`} />
              <span aria-hidden="true">🐇</span>
              <button type="button" className="kids-big-btn kids-quiet text-base" onClick={() => kidsSpeak('Hi! This is how fast I read.', { rate: s.rate })}>Try it</button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" className="kids-big-btn kids-quiet text-base" onClick={() => update({ ...A11Y_DEFAULTS })}>Reset helpers</button>
          </div>
          <p className="mt-3 text-sm font-semibold text-theme-muted">
            Every sound on Projxodus Kids comes with words on the screen, so nobody misses anything. Screen readers, keyboards and switch controls work everywhere.
          </p>
        </div>
      )}

      {rulerY !== null && <div aria-hidden="true" className="kids-ruler" style={{ top: rulerY - 28 }} />}
      <div id="kids-announcer" aria-live="polite" role="status" className="sr-only" />
    </>
  )
}
