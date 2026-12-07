import type { Metadata } from 'next'
import { generateMetadata as pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description: 'Send a question, correction or feedback to Project Exodus.',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
