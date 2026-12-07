import type { Metadata } from 'next'
import { generateMetadata as pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Volunteer',
  description: 'Volunteer with Project Exodus. There are no paid jobs; this page explains how unpaid collaborators help with code, lessons, research and design.',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
