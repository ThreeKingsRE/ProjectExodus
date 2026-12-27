import type { Metadata } from 'next'
import { KidsBack } from '@/components/kids/KidsBack'
import { GrowBook } from '@/components/kids/GrowBook'

export const metadata: Metadata = { title: 'My Grow Book', robots: { index: false } }

export default function GrowBookPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 sm:px-6 pt-8 pb-8">
      <KidsBack fallback="/kids/me" />
      <h1 className="mt-6 text-3xl sm:text-4xl font-black text-[var(--foreground)]">My Grow Book</h1>
      <p className="mt-2 mb-6 text-lg font-semibold text-theme-muted">Your goals, what you learned, and your next small step.</p>
      <GrowBook />
    </div>
  )
}
