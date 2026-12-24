import type { Metadata } from 'next'
import './kids.css'
import { A11Y_BOOT_SCRIPT } from '@/lib/kids/a11y'

export const metadata: Metadata = {
  title: { default: 'Projxodus Kids · A learning playground', template: '%s · Projxodus Kids' },
  description: 'A safe learning playground about sun power, water, soil, gardens and green homes, for kids and the grown-ups who learn with them.',
}

export default function KidsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Saved Helpers (text size, contrast, calm mode...) apply before the page shows */}
      <script dangerouslySetInnerHTML={{ __html: A11Y_BOOT_SCRIPT }} />
      <main id="kids-main" tabIndex={-1} className="relative outline-none">{children}</main>
    </>
  )
}
