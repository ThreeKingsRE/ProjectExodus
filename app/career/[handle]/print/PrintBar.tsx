'use client'

import Link from 'next/link'
import { ArrowLeft, Printer } from 'lucide-react'

export default function PrintBar({ handle, show, hasPinned }: { handle: string; show: 'all' | 'pinned'; hasPinned: boolean }) {
  const opt = (on: boolean) => `cg-tint inline-flex min-h-9 items-center rounded-full px-3 text-xs font-bold ${on ? 'on' : ''}`
  return (
    <div className="no-print cg-panel mx-auto mb-4 flex max-w-[210mm] flex-wrap items-center gap-2 p-2.5 pl-4 text-[var(--foreground)]">
      <Link href={`/career/${handle}`} className="inline-flex items-center gap-1 text-xs font-semibold"><ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Back</Link>
      {hasPinned && (
        <span className="flex gap-1">
          <Link href="?show=pinned" className={opt(show === 'pinned')}>Pinned work</Link>
          <Link href="?show=all" className={opt(show === 'all')}>All work</Link>
        </span>
      )}
      <button type="button" onClick={() => window.print()} className="cg-btn cg-go ml-auto !px-5 !text-sm">
        <Printer className="h-4 w-4" aria-hidden /> Print or save as PDF
      </button>
    </div>
  )
}
