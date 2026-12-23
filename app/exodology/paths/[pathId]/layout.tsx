import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { getCourseByPath } from '@/data/exodology-courses'

// The page itself runs in the browser, so its title is set here (from the same data the page shows).
export async function generateMetadata({ params }: { params: Promise<{ pathId: string }> }): Promise<Metadata> {
  const { pathId } = await params
  const course = getCourseByPath(pathId)
  return { title: `${course?.title ?? 'Learning Path'} | Project Exodus` }
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
