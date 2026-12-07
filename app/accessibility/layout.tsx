import type { Metadata } from 'next'
import { generateMetadata as pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Accessibility',
  description: 'What Project Exodus does for accessibility, what it has not done yet, and how to report a problem.',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
