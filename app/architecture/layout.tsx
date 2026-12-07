import type { Metadata } from 'next'
import { generateMetadata as pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Architecture',
  description: 'Learn architectural elements such as columns, arches, vaults and façades through drawings, games, quizzes and comparisons.',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
