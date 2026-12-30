'use client'

import { useRouter } from 'next/navigation'
import { hasPreviousPage } from '@/lib/navigation/inAppHistory'

/** Back goes to the previous page; the fallback is only for a page opened fresh. */
export function KidsBack({ fallback, label = 'Back' }: { fallback: string; label?: string }) {
  const router = useRouter()
  return (
    <button type="button" onClick={() => (hasPreviousPage() ? router.back() : router.push(fallback))}
      className="kids-big-btn kids-quiet text-base">
      <span aria-hidden="true">⬅️</span> {label}
    </button>
  )
}
