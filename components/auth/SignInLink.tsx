'use client'

// A "Sign in" link that crawlers see as one plain URL (/auth/signin, nofollow).
// The return address is added only when a person clicks, so every page doesn't
// publish its own /auth/signin?callbackUrl=... variant for bots to fetch.

import type { CSSProperties, MouseEvent, ReactNode } from 'react'
import { useRouter } from 'next/navigation'

export function signInHref(callbackUrl?: string) {
  return callbackUrl ? `/auth/signin?callbackUrl=${encodeURIComponent(callbackUrl)}` : '/auth/signin'
}

export function SignInLink({ callbackUrl, className, style, children, onNavigate, title }: {
  /** Where to come back to after signing in; defaults to the current page */
  callbackUrl?: string
  className?: string
  style?: CSSProperties
  children: ReactNode
  onNavigate?: () => void
  title?: string
}) {
  const router = useRouter()
  const go = (e: MouseEvent<HTMLAnchorElement>) => {
    // Let new-tab and other modified clicks open the plain sign-in page
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    onNavigate?.()
    router.push(signInHref(callbackUrl ?? `${window.location.pathname}${window.location.search}`))
  }
  return <a href="/auth/signin" rel="nofollow" onClick={go} className={className} style={style} title={title}>{children}</a>
}
