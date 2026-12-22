'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { MouseEvent, ReactNode } from 'react'

/** True when this tab has a page to go back to */
export function canGoBack(): boolean {
  return typeof window !== 'undefined' && window.history.length > 1
}

/**
 * A back link that returns to the page the visitor came from. The fallback is only used
 * when there is nothing to go back to, such as a link opened in a new tab.
 */
export function BackLink({ fallback = '/', className, children }: { fallback?: string; className?: string; children: ReactNode }) {
  const router = useRouter()
  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    if (canGoBack()) {
      e.preventDefault()
      router.back()
    }
  }
  return (
    <Link href={fallback} onClick={onClick} className={className}>
      {children}
    </Link>
  )
}
