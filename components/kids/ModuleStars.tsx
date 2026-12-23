'use client'

import { useEffect, useState } from 'react'
import { useKidPlan } from './KidPlan'
import { guestStars } from './useKid'

/** "⭐ 2/3" on a module card: saved stars for a signed-in kid, this device's stars for a guest. */
export function ModuleStars({ moduleSlug, total }: { moduleSlug: string; total: number }) {
  const { me, data } = useKidPlan()
  const [guest, setGuest] = useState(0)
  useEffect(() => {
    if (me && !me.signedIn) setGuest(guestStars().filter(k => k.startsWith(`${moduleSlug}:`) && !k.endsWith(':quiz')).length)
  }, [me, moduleSlug])
  const n = me?.signedIn ? (data?.progress.filter(p => p.moduleSlug === moduleSlug && p.lessonId !== 'quiz').length ?? 0) : guest
  if (!n) return null
  return <span aria-label={`${n} of ${total} pages done`}>{n >= total ? '🏅' : '⭐'} {Math.min(n, total)}/{total}</span>
}
