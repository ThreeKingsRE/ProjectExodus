'use client'

import { useEffect } from 'react'
import Link from 'next/link'

// Friendly page shown instead of a raw crash when something fails (for example the database being unreachable).
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[var(--background)] text-[var(--foreground)]">
      <div className="max-w-md text-center space-y-5">
        <div className="text-5xl" aria-hidden>🌱</div>
        <h1 className="text-2xl font-bold">We&apos;ll be right back</h1>
        <p className="opacity-80">
          Something on our side hiccuped, and we&apos;re already on it. Your data is safe. Please try again in a few minutes.
        </p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => reset()} className="px-5 py-2 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] font-medium">
            Try again
          </button>
          <Link href="/" className="px-5 py-2 rounded-lg border border-current/30 font-medium">Home</Link>
        </div>
      </div>
    </div>
  )
}
