'use client'

import { useEffect, useState } from 'react'

/**
 * A quiet "star saved" note when a kid earns a star. Low-stim on purpose (Dec 25): no bursts or
 * confetti, nothing that flies around; it fades in, stays a moment and goes. Screen readers hear
 * the same news from the page's own announcement, so this is hidden from them.
 */
export function Celebrate({ trigger }: { trigger: number }) {
  const [show, setShow] = useState(0)
  useEffect(() => {
    if (!trigger) return
    setShow(trigger)
    const t = setTimeout(() => setShow(0), 2200)
    return () => clearTimeout(t)
  }, [trigger])
  if (!show) return null
  return (
    <div key={show} aria-hidden="true" className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4">
      <span className="kids-fade rounded-full border-2 border-[var(--border)] bg-[var(--card)] px-5 py-2 text-lg font-bold text-[var(--foreground)] shadow-sm">⭐ Star saved</span>
    </div>
  )
}
