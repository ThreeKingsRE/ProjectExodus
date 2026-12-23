import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { exodologyStyleGuide } from '@/data/exodology-founding'

// The page itself runs in the browser, so its title is set here (from the same data the page shows).
export const metadata: Metadata = { title: `${exodologyStyleGuide.title} | Project Exodus` }

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
