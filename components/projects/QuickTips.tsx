'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { HelpCircle, X } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'

export const OWNER_TIPS = [
  { title: 'Edit', body: 'Press EDIT to change the name, story, links and whether the overview is public. Nothing changes until you save.' },
  { title: 'Public or team only', body: 'The overview is what everyone sees. The tabs below it are for your team. Settings has the switch for who can see the overview.' },
  { title: 'Social links', body: 'While editing, paste a link for each of your social pages. Visitors get an icon that opens it in a new tab.' },
  { title: 'People and roles', body: 'Open the Members tab to see everyone, and Settings to manage who can edit. Only you can change who has access.' },
  { title: 'Come back here', body: 'This tips button stays in the owner toolbar. Open it any time to read these again.' },
] as const

const SEEN_KEY = 'initiative-owner-tour-seen'

/**
 * The owner's Tips button. On a first visit it offers a short tour (skippable);
 * afterwards the same steps are always one click away from this button.
 */
export function QuickTips({ storageSuffix }: { storageSuffix: string }) {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState(0)
  const [touring, setTouring] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  const key = `${SEEN_KEY}:${storageSuffix}`

  useEffect(() => {
    try {
      if (!localStorage.getItem(key)) { setTouring(true); setStep(0); setOpen(true) }
    } catch { /* storage blocked: the tour just doesn't auto-open */ }
  }, [key])

  const close = useCallback(() => {
    setOpen(false)
    setTouring(false)
    try { localStorage.setItem(key, '1') } catch { /* ignore */ }
  }, [key])

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') close() }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, close])

  const last = step === OWNER_TIPS.length - 1

  return (
    <>
      <Hint label="Quick tips for owners">
        <button type="button" onClick={() => { setTouring(false); setOpen(true) }} aria-label="Quick tips" className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--init-line)] text-[var(--init-mut)] transition hover:border-[var(--init-acc)] hover:text-[var(--init-ink)] sm:h-9 sm:w-9">
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
        </button>
      </Hint>
      {open && (
        <div className="fixed inset-0 z-[300] flex items-end justify-center bg-black/40 p-4 sm:items-center" role="presentation" onClick={event => { if (event.target === event.currentTarget) close() }}>
          <div role="dialog" aria-modal="true" aria-labelledby="quick-tips-title" className="initiative-scope w-full max-w-md rounded-3xl p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <h2 id="quick-tips-title" className="!text-lg font-bold">{touring ? `${OWNER_TIPS[step].title}` : 'Quick tips'}</h2>
              <button ref={closeRef} type="button" onClick={close} aria-label="Close" className="rounded-full p-1.5 text-[var(--init-mut)] hover:bg-[var(--init-tint)]"><X className="h-4 w-4" aria-hidden="true" /></button>
            </div>
            {touring ? (
              <>
                <p className="mt-3 text-[var(--init-ink)]">{OWNER_TIPS[step].body}</p>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <span className="text-xs text-[var(--init-mut)]">Step {step + 1} of {OWNER_TIPS.length}</span>
                  <div className="flex gap-2">
                    {step === 0 ? <button type="button" onClick={close} className="rounded-xl px-3 py-2 text-sm font-semibold text-[var(--init-mut)] hover:bg-[var(--init-tint)]">Skip the tour</button>
                      : <button type="button" onClick={() => setStep(step - 1)} className="rounded-xl px-3 py-2 text-sm font-semibold text-[var(--init-mut)] hover:bg-[var(--init-tint)]">Back</button>}
                    <button type="button" onClick={() => (last ? close() : setStep(step + 1))} className="rounded-xl bg-[var(--init-acc)] px-4 py-2 text-sm font-semibold text-[var(--init-on-acc)]">{last ? 'Done' : 'Next'}</button>
                  </div>
                </div>
              </>
            ) : (
              <ul className="mt-3 divide-y divide-[var(--init-line)]">
                {OWNER_TIPS.map((tip, index) => (
                  <li key={tip.title} className="flex gap-3 py-3">
                    <span aria-hidden="true" className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--init-pill)] text-xs font-bold text-[var(--init-accink)]">{index + 1}</span>
                    <span><strong className="block text-sm">{tip.title}</strong><span className="text-sm text-[var(--init-mut)]">{tip.body}</span></span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </>
  )
}
