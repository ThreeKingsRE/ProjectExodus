import type { Metadata } from 'next'
import './kids.css'

export const metadata: Metadata = {
  title: { default: 'Projxodus Kids · A learning playground', template: '%s · Projxodus Kids' },
  description: 'A safe learning playground about sun power, water, soil, gardens and green homes, for kids and the grown-ups who learn with them.',
}

export default function KidsLayout({ children }: { children: React.ReactNode }) {
  return <main className="relative">{children}</main>
}
