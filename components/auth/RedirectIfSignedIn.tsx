'use client'

// Sends a visitor who is already signed in away from the sign-in and sign-up
// pages. The proxy used to do this, which meant it ran on every /auth hit,
// most of them from crawlers. It decides once, when the session first loads,
// so a sign-in made on the page itself keeps its own redirect.

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'

/** Only same-site paths, never another site ("//host" or "https://...") */
export function safeCallbackUrl(value: string | null | undefined) {
  return value && value.startsWith('/') && !value.startsWith('//') && !value.startsWith('/\\') ? value : '/'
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
