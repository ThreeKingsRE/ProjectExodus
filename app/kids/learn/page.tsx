import { Suspense } from 'react'
import type { Metadata } from 'next'
import { LearnChooser } from '@/components/kids/LearnChooser'

export const metadata: Metadata = { title: 'Explore' }

export default function KidsLearn() {
  return (
    <div className="container mx-auto max-w-4xl px-4 sm:px-6 pt-10 pb-8">
      <h1 className="kids-pop text-center text-4xl sm:text-5xl font-black text-[var(--foreground)]">Pick your explorer badge</h1>
      <p className="mt-3 mb-8 text-center text-lg font-semibold text-theme-muted">Same adventures, two ways to read them. You can switch any time.</p>
      <Suspense fallback={null}>
        <LearnChooser />
      </Suspense>
    </div>
  )
}
