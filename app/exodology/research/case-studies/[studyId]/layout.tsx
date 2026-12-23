import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { caseStudies } from '@/data/exodology-case-studies'

// The page itself runs in the browser, so its title is set here (from the same data the page shows).
export async function generateMetadata({ params }: { params: Promise<{ studyId: string }> }): Promise<Metadata> {
  const { studyId } = await params
  const study = caseStudies.find((item) => item.id === studyId)
  return { title: `${study?.title ?? 'Case Study'} | Project Exodus` }
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
