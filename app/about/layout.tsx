import type { Metadata } from 'next'
import { generateMetadata as pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description: 'What Project Exodus is: a student-run volunteer project with sustainability lessons, the Exodology learning path and community initiatives. What exists today and what is still a plan.',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
