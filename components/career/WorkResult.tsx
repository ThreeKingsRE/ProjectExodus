'use client'

// A self-reported work survey result: career personality, overall rating and traits.
// Always labeled self-reported, since nobody else checked these answers.

import Link from 'next/link'
import { Star } from 'lucide-react'
import { WORK_TRAITS, type WorkSurveyResult } from '@/lib/career/work-survey'

export function WorkResult({ result, retakeHref }: { result: WorkSurveyResult; retakeHref?: string }) {
  const color = result.lead ? WORK_TRAITS[result.lead].color : 'var(--primary)'
  const full = Math.round(result.rating)
  return (
    <section className="cg-panel space-y-3 p-4 sm:p-5" aria-label="Work survey result">
      <div className="flex items-start gap-3">
        <span className="cg-orb h-12 w-12 text-lg font-black" style={{ '--c': color } as React.CSSProperties}>{result.rating.toFixed(1)}</span>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">Career personality · self-reported</p>
          <h2 className="text-lg font-black leading-tight">{result.personality}</h2>
          <p className="mt-0.5 flex items-center gap-0.5" aria-label={`Rated ${result.rating} out of 5 by themselves`}>
            {[1, 2, 3, 4, 5].map((n) => <Star key={n} className="h-3.5 w-3.5" style={{ color, fill: n <= full ? color : 'transparent' }} aria-hidden />)}
            <span className="ml-1 text-xs text-[var(--muted-foreground)]">{result.rating.toFixed(1)} of 5</span>
          </p>
        </div>
      </div>
      <p className="text-sm text-[var(--muted-foreground)]">{result.blurb}</p>
      <ul className="space-y-1.5">
        {result.traits.map((t) => (
          <li key={t.trait} className="grid grid-cols-[6.5rem_1fr_2rem] items-center gap-2 text-xs">
            <span className="font-semibold">{t.name}</span>
            <span className="h-2 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
              <span className="block h-full rounded-full" style={{ width: `${Math.max(4, t.score)}%`, background: `linear-gradient(90deg, color-mix(in srgb, ${t.color} 70%, #fff), ${t.color})`, boxShadow: `0 0 10px -2px ${t.color}` }} />
            </span>
            <span className="text-right tabular-nums text-[var(--muted-foreground)]">{t.score}</span>
          </li>
        ))}
      </ul>
      <p className="text-[11px] text-[var(--muted-foreground)]">
        From their own answers to the Projxodus work survey{result.takenAt ? `, ${new Date(result.takenAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}` : ''}. Vouches on their work come from other people.
        {retakeHref && <> <Link href={retakeHref} prefetch={false} className="font-semibold underline">Retake</Link></>}
      </p>
    </section>
  )
}
