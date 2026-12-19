import type { Metadata } from 'next'
import { generateMetadata as pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Exodology',
  description: 'Exodology is the study and practice of designing ethical exits from systems that no longer serve people or the planet, and building the better alternatives people can move into. It blends architecture, entrepreneurship and philanthropy, and it is done with people, not for them: in the open, as partners. A new field started on Projxodus, with free noncredit courses and certificates of completion.',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
