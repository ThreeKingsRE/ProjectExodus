'use client'

import { useEffect, useRef, type FormEvent, type ReactNode } from 'react'
import { X } from 'lucide-react'

/**
 * Covers the whole screen on the browser's top layer, so the site header never sits over it.
 * Escape closes it, and the page behind stays still.
 */
export function TopLayer({ label, onClose, className, children }: { label: string; onClose: () => void; className: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (dialog && !dialog.open) dialog.showModal()
    const root = document.documentElement.style
    const before = root.overflow
    root.overflow = 'hidden'
    return () => { root.overflow = before }
  }, [])
  return <dialog ref={ref} aria-label={label} onCancel={event => { event.preventDefault(); onClose() }}
    className={`fixed inset-0 m-0 h-dvh !max-h-none w-screen !max-w-none border-0 text-[var(--foreground)] backdrop:bg-transparent open:flex ${className}`}>{children}</dialog>
}

/** The row of buttons at the end of a pop-up. It stays in view while a long form scrolls. */
export const DIALOG_ACTIONS = 'sticky -bottom-5 z-10 -mx-5 !-mb-5 flex flex-wrap justify-end gap-2 !max-w-none border-t border-[var(--border)] bg-[var(--background)] px-5 py-3'

/** A pop-up for the workspace: a sheet from the bottom on phones, a centred box on larger screens. */
export function Dialog({ title, onClose, onSubmit, wide = false, children }: {
  title: string; onClose: () => void; wide?: boolean; children: ReactNode
  /** Makes the box a form. */
  onSubmit?: (event: FormEvent) => void
}) {
  const box = `max-h-[92dvh] w-full space-y-4 overflow-y-auto overscroll-contain rounded-t-2xl bg-[var(--background)] p-5 shadow-2xl sm:rounded-2xl ${wide ? '!max-w-2xl' : '!max-w-lg'}`
  const inside = <>
    <div className="flex items-center justify-between gap-3">
      <h3 className="min-w-0 truncate !text-lg font-bold">{title}</h3>
      <button type="button" onClick={onClose} aria-label="Close" title="Close" className="no-min-size -mr-2 grid h-10 w-10 shrink-0 place-items-center rounded-lg hover:bg-[var(--muted)]"><X className="h-5 w-5" aria-hidden="true" /></button>
    </div>
    {children}
  </>
  return <TopLayer label={title} onClose={onClose} className="items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4">
    {onSubmit ? <form onSubmit={onSubmit} className={box}>{inside}</form> : <div className={box}>{inside}</div>}
  </TopLayer>
}
