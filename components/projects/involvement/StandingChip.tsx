'use client'

import { useEffect, useState } from 'react'
import { Award } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'

interface Standing { level: string; label: string; blurb: string; points: number; next: { level: string; needed: number } | null }

/** The signed-in person's level in this initiative, with what moves them up. */
export function StandingChip({ projectId }: { projectId: string }) {
  const [s, setS] = useState<Standing | null>(null)
  useEffect(() => { fetch(`/api/projects/${projectId}/standing`).then(r => (r.ok ? r.json() : null)).then(d => d?.success && setS(d.data)).catch(() => {}) }, [projectId])
  if (!s) return null
  const label = s.next ? `${s.blurb} ${s.next.needed} more ${s.next.needed === 1 ? 'point' : 'points'} to reach ${s.next.level.charAt(0) + s.next.level.slice(1).toLowerCase()}. Attending meetings, voting, volunteering and posting all count.` : s.blurb
  return (
    <Hint label={label} side="bottom">
      <span tabIndex={0} aria-label={`Your level: ${s.label}, ${s.points} points`} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--init-line,var(--border))] px-3 py-1 text-xs font-semibold">
        <Award size={14} aria-hidden="true" />{s.label}{s.points > 0 && ` · ${s.points} ${s.points === 1 ? 'point' : 'points'}`}
      </span>
    </Hint>
  )
}
