import type { Metadata } from 'next'
import { generateMetadata as pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Press',
  description: 'Basic facts about Project Exodus for journalists, and how to get in touch.',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
