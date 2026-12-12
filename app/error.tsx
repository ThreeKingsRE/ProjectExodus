'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Leaf } from 'lucide-react'

type Cause = 'checking' | 'database' | 'other'

// Shown instead of a raw crash when a page fails. It asks /api/health once, so the
// "back soon" message appears only when the database really can't be reached.
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const [cause, setCause] = useState<Cause>('checking')

  useEffect(() => {
    console.error(error)
    let alive = true
    fetch('/api/health', { cache: 'no-store' })
      .then(res => { if (alive) setCause(res.ok ? 'other' : 'database') })
      .catch(() => { if (alive) setCause('database') })
    return () => { alive = false }
  }, [error])

  const down = cause === 'database'
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-[var(--foreground)]">
      <div className="max-w-md text-center space-y-5" aria-live="polite">
        <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center">
          <Leaf className="w-8 h-8 text-[var(--primary-foreground)]" aria-hidden />
        </div>
        <h1 className="text-2xl font-bold">
          {cause === 'checking' ? 'One moment' : down ? 'We will be back soon' : 'This page did not load'}
        </h1>
        <p className="text-[var(--muted-foreground)]">
          {cause === 'checking'
            ? 'Checking what went wrong.'
            : down
              ? 'Project Exodus can’t reach its database right now, so initiatives and member pages are paused. Please try again in a few minutes.'
              : 'Something went wrong while loading this page. Please try again.'}
        </p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => reset()} className="px-5 py-2 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] font-medium">
            Try again
          </button>
          <Link href="/" className="px-5 py-2 rounded-lg border border-[var(--border)] font-medium">Home</Link>
        </div>
      </div>
    </div>
  )
}
