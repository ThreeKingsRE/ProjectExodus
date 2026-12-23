'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import type { MouseEvent, ReactNode } from 'react'
import { hasPreviousPage } from '@/lib/navigation/inAppHistory'

/**
 * A back link that returns to the page the visitor came from (Stef, Dec 22: back buttons go back to the
 * previous page). With no earlier page on this site in this tab, such as a link opened fresh, it opens
 * `href`. It stays a real link, so it also works before the page's scripts load and can be opened in a
 * new tab.
 */
export function BackLink({ href, className, children, prefetch, 'aria-label': ariaLabel }: { href: string; className?: string; children: ReactNode; prefetch?: boolean; 'aria-label'?: string }) {
  const router = useRouter()
  const back = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    if (hasPreviousPage()) {
      event.preventDefault()
      router.back()
    }
  }
  return <Link href={href} prefetch={prefetch} onClick={back} className={className} aria-label={ariaLabel}>{children}</Link>
}
