'use client'

// A self-reported integrity survey result: an overall integrity rating and one for
// each category. Always labeled self-reported, since nobody else checked these answers.

import Link from 'next/link'
import { ShieldCheck, Star } from 'lucide-react'
import { WORK_TRAITS, type WorkSurveyResult } from '@/lib/career/work-survey'

export function WorkResult({ result, retakeHref }: { result: WorkSurveyResult; retakeHref?: string }) {
  const color = result.lead ? WORK_TRAITS[result.lead].color : '#10b981'
  const full = Math.round(result.rating)
  return (
    <section className="cg-panel space-y-4 p-4 sm:p-5" aria-label="Integrity rating">
      <div className="flex items-center gap-3.5">
        <span className="cg-orb h-16 w-16 flex-col leading-none" style={{ '--c': color } as React.CSSProperties}>
          <span className="text-xl font-black">{result.rating.toFixed(1)}</span>
          <span className="text-[9px] font-bold opacity-85">of 5</span>
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted-foreground)]"><ShieldCheck className="h-3 w-3" aria-hidden /> Integrity rating · self-reported</p>
          <h2 className="text-lg font-black leading-tight">{result.level}</h2>
          <p className="mt-0.5 flex items-center gap-0.5" aria-label={`Rated ${result.rating} out of 5 by themselves`}>
            {[1, 2, 3, 4, 5].map((n) => <Star key={n} className="h-3.5 w-3.5 shrink-0" style={{ color, fill: n <= full ? color : 'transparent' }} aria-hidden />)}
            <span className="ml-1.5 truncate text-xs text-[var(--muted-foreground)]">{result.personality}</span>
          </p>
        </div>
      </div>
      <p className="text-sm text-[var(--muted-foreground)]">{result.blurb}</p>
      <ul className="space-y-2" aria-label="Integrity by category">
        {result.traits.map((t) => (
          <li key={t.trait} className="grid grid-cols-[5.5rem_1fr_6.25rem] items-center gap-2.5 text-xs">
            <span className="font-semibold">{t.name}</span>
            <span className="h-2 overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--foreground)_10%,transparent)]">
              <span className="block h-full rounded-full" style={{ width: `${Math.max(4, t.score)}%`, background: `linear-gradient(90deg, color-mix(in srgb, ${t.color} 70%, #fff), ${t.color})`, boxShadow: `0 0 10px -2px ${t.color}` }} />
            </span>
            <span className="flex items-baseline justify-end gap-1.5 tabular-nums">
              <strong className="text-sm" style={{ color: t.color }}>{t.rating.toFixed(1)}</strong>
              <span className="text-[10px] text-[var(--muted-foreground)]">{t.level}</span>
            </span>
          </li>
        ))}
      </ul>
      <p className="text-[11px] text-[var(--muted-foreground)]">
        From their own answers to the Projxodus integrity survey{result.takenAt ? `, ${new Date(result.takenAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}` : ''}. Vouches on their work come from other people.
        {retakeHref && <> <Link href={retakeHref} prefetch={false} className="font-semibold underline">Retake</Link></>}
      </p>
    </section>
  )
}
