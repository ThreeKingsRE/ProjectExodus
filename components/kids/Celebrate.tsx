'use client'

import { useEffect, useState } from 'react'

const BITS = ['⭐', '🌟', '✨', '🎉', '🌈', '💚']

/** A little burst of stars when a kid earns one. Hidden from screen readers; still for reduced motion. */
export function Celebrate({ trigger }: { trigger: number }) {
  const [burst, setBurst] = useState<{ id: number; items: { x: number; e: string; d: number }[] } | null>(null)
  useEffect(() => {
    if (!trigger) return
    const items = Array.from({ length: 14 }, (_, i) => ({ x: 5 + Math.random() * 90, e: BITS[i % BITS.length], d: Math.random() * 300 }))
    setBurst({ id: trigger, items })
    const t = setTimeout(() => setBurst(null), 1600)
    return () => clearTimeout(t)
  }, [trigger])
  if (!burst) return null
  return (
    <div key={burst.id} aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] h-0">
      {burst.items.map((b, i) => (
        <span key={i} className="kids-rise absolute text-4xl" style={{ left: `${b.x}%`, animationDelay: `${b.d}ms` }}>{b.e}</span>
      ))}
    </div>
  )
}
