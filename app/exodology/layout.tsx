import type { Metadata } from 'next'
import { generateMetadata as pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Exodology',
  description: 'Exodology is the study and practice of leaving systems that no longer serve people or the planet, and building better ones with the people they are for. It blends architecture, entrepreneurship, philanthropy and people: design it, pay for it honestly, keep it within reach, and do it in the open, in partnership with the people it serves. It covers housing, food, water and energy. A new field started on Projxodus, with free noncredit courses and certificates of completion.',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
