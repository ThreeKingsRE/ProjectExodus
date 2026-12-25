'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { mainSiteHref } from '@/lib/kids/site'

const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen']

/**
 * A link out of the kids site to the grown-ups' area on the main site. Grown-up accounts never sign
 * in on the kids domain, so on kids.projxodus.com this points at www.projxodus.com.
 *
 * Grown-ups only: a small question in words ("What is twelve plus seven?") stands in front of it,
 * so a little one tapping around doesn't wander into grown-up pages. This is the usual "parental
 * gate" of kids' apps; it is a speed bump, not security (the grown-up pages need a sign-in anyway).
 */
export function GrownUpsLink({ path = '/my/kids', className, children }: { path?: string; className?: string; children: React.ReactNode }) {
  const [href, setHref] = useState(path)
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState<[number, number]>([12, 7])
  const [answer, setAnswer] = useState('')
  const [wrong, setWrong] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const trigger = useRef<HTMLAnchorElement>(null)
  useEffect(() => setHref(/^https:\/\//.test(path) ? path : mainSiteHref(path)), [path])
  useEffect(() => { if (open) input.current?.focus() }, [open])

  function ask(e: React.MouseEvent) {
    e.preventDefault()
    setQ([6 + Math.floor(Math.random() * 13), 3 + Math.floor(Math.random() * 7)])
    setAnswer(''); setWrong(false); setOpen(true)
  }
  function close() { setOpen(false); trigger.current?.focus() }
  function check(e: React.FormEvent) {
    e.preventDefault()
    if (Number(answer) === q[0] + q[1]) {
      if (/^https:\/\//.test(path)) { window.open(href, '_blank', 'noopener,noreferrer'); close(); return }
      window.location.href = href; return
    }
    setWrong(true); setAnswer('')
    setQ([6 + Math.floor(Math.random() * 13), 3 + Math.floor(Math.random() * 7)])
  }

  return (
    <>
      <a ref={trigger} href={href} onClick={ask} className={className}>{children}</a>
      {open && createPortal(
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/50 p-4" onClick={close}>
          <form role="dialog" aria-modal="true" aria-labelledby="gate-title" onSubmit={check} onClick={e => e.stopPropagation()}
            onKeyDown={e => { if (e.key === 'Escape') close() }} className="kids-card kids-pop w-full max-w-md p-6 text-center" data-kx-no-hear>
            <p className="text-5xl" aria-hidden="true">🧑‍🏫</p>
            <h2 id="gate-title" className="mt-2 text-2xl font-black text-[var(--foreground)]">Grown-ups only</h2>
            <p className="mt-1 font-semibold text-theme-muted">{/^https:\/\//.test(path) ? 'This opens another website.' : 'This goes to the grown-ups\u2019 part of Projxodus.'} Kids, ask a grown-up to help!</p>
            <label htmlFor="gate-answer" className="mt-4 block text-lg font-black text-[var(--foreground)]">
              What is {WORDS[q[0]]} plus {WORDS[q[1]]}?
            </label>
            <input id="gate-answer" ref={input} inputMode="numeric" autoComplete="off" value={answer} onChange={e => setAnswer(e.target.value.replace(/\D/g, '').slice(0, 3))}
              className="mx-auto mt-2 block w-32 rounded-2xl border-4 border-[var(--border)] bg-[var(--background)] px-3 py-3 text-center text-2xl font-black text-[var(--foreground)]" />
            {wrong && <p role="alert" className="mt-2 font-bold text-amber-600">Not quite. Here&apos;s a new one.</p>}
            <div className="mt-5 flex justify-center gap-3">
              <button type="button" onClick={close} className="kids-big-btn kids-quiet text-base">Go back</button>
              <button type="submit" className="kids-big-btn text-base" disabled={!answer}>Continue</button>
            </div>
          </form>
        </div>,
        // On the page body, so a blurred footer or card around the link can't trap the overlay
        document.body,
      )}
    </>
  )
}
