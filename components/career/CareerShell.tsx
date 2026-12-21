'use client'

// The careers area's three columns, like LinkedIn or Facebook: your card and
// shortcuts on the left, the feed in the middle, things to explore on the right.
// Tablets keep the left column; phones get the middle only, with the two side
// columns a tap away in a glass sheet.

import { useEffect, useState } from 'react'
import { Compass, UserRound, X } from 'lucide-react'

export function CareerShell({ left, right, children, leftLabel = 'You', top }: {
  /** Full-width strip above the columns */
  top?: React.ReactNode
  left: React.ReactNode
  right: React.ReactNode
  children: React.ReactNode
  leftLabel?: string
}) {
  const [sheet, setSheet] = useState<null | 'left' | 'right'>(null)
  useEffect(() => {
    if (!sheet) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSheet(null) }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [sheet])

  return (
    <div className="cg">
      {top}
      <div className="mx-auto grid max-w-[1180px] gap-4 px-3 py-4 sm:px-5 sm:py-6 md:grid-cols-[220px_minmax(0,1fr)] lg:grid-cols-[232px_minmax(0,1fr)_272px] lg:gap-5 xl:grid-cols-[248px_minmax(0,620px)_288px] xl:justify-center">
        <aside className="hidden md:block" aria-label="Your page and shortcuts">
          <div className="cg-rail sticky top-24 space-y-3">{left}</div>
        </aside>
        <div className="min-w-0 space-y-4">
          {/* phones: the side columns, a tap away */}
          <div className="flex gap-2 md:hidden">
            <button type="button" onClick={() => setSheet('left')} className="cg-btn cg-btn-sm flex-1"><UserRound className="h-3.5 w-3.5" aria-hidden /> {leftLabel}</button>
            <button type="button" onClick={() => setSheet('right')} className="cg-btn cg-btn-sm flex-1"><Compass className="h-3.5 w-3.5" aria-hidden /> Explore</button>
          </div>
          {children}
          {/* tablets: explore sits under the feed */}
          <div className="hidden space-y-3 md:block lg:hidden">{right}</div>
        </div>
        <aside className="hidden lg:block" aria-label="Explore">
          <div className="cg-rail sticky top-24 space-y-3">{right}</div>
        </aside>
      </div>

      {sheet && (
        <div className="fixed inset-0 z-[120] md:hidden" role="dialog" aria-modal="true" aria-label={sheet === 'left' ? leftLabel : 'Explore'}>
          <button type="button" className="cg-scrim absolute inset-0" aria-label="Close" onClick={() => setSheet(null)} />
          <div className="cg-float cg-rise absolute inset-x-2 bottom-2 max-h-[82dvh] overflow-y-auto p-3">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">{sheet === 'left' ? leftLabel : 'Explore'}</p>
              <button type="button" onClick={() => setSheet(null)} className="cg-roundbtn h-9 w-9" aria-label="Close"><X className="h-4 w-4" aria-hidden /></button>
            </div>
            <div className="space-y-3" onClick={(e) => { if ((e.target as HTMLElement).closest('a')) setSheet(null) }}>{sheet === 'left' ? left : right}</div>
          </div>
        </div>
      )}
    </div>
  )
}
