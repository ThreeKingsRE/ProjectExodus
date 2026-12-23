'use client'

// Sends a visitor who is already signed in away from the sign-in and sign-up
// pages. The proxy used to do this, which meant it ran on every /auth hit,
// most of them from crawlers. It decides once, when the session first loads,
// so a sign-in made on the page itself keeps its own redirect.

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'

/**
 * Only same-site addresses, never another site ("//host", "https://other", "javascript:"). A full address on
 * this same site (the sign-in redirect sends one) comes back as its path. Backslashes and control characters
 * are refused outright, because browsers drop tabs and newlines ("/\t/evil.example" becomes "//evil.example").
 */
export function safeCallbackUrl(value: string | null | undefined, origin: string | undefined = typeof window !== 'undefined' ? window.location.origin : undefined) {
  // eslint-disable-next-line no-control-regex
  if (!value || /[\u0000-\u001f\u007f\\]/.test(value)) return '/'
  if (value.startsWith('/')) return value.startsWith('//') ? '/' : value
  if (!origin) return '/'
  try {
    const url = new URL(value)
    return url.origin === origin && (url.protocol === 'https:' || url.protocol === 'http:') ? `${url.pathname}${url.search}${url.hash}` || '/' : '/'
  } catch {
    return '/'
  }
}

export function RedirectIfSignedIn({ to }: { to?: string | null }) {
  const { status } = useSession()
  const router = useRouter()
  const decided = useRef(false)

  useEffect(() => {
    if (decided.current || status === 'loading') return
    decided.current = true
    if (status === 'authenticated') router.replace(safeCallbackUrl(to))
  }, [status, to, router])

  return null
}
