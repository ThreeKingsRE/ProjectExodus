'use client'

import Link from 'next/link'
import type { MouseEvent, ReactNode } from 'react'

/**
 * A back link that returns to the page the visitor came from (Stef, Dec 22: back buttons go back to the
 * previous page). With no earlier page on this site, such as a link opened fresh, it opens `href`.
 */
export function BackToPage({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const back = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
    let sameSite = false
    try { sameSite = !!document.referrer && new URL(document.referrer).origin === window.location.origin } catch { /* no referrer */ }
    if (sameSite && window.history.length > 1) {
      event.preventDefault()
      window.history.back()
    }
  }
  return <Link href={href} onClick={back} className={className}>{children}</Link>
}
