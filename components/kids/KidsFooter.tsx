import Link from 'next/link'
import { GrownUpsLink } from './GrownUpsLink'

export function KidsFooter() {
  return (
    <footer className="relative mt-16 border-t-4 border-dashed border-[var(--border)] bg-[var(--card)]/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-8 text-center">
        <p className="text-lg font-black text-[var(--foreground)]">🌍 A learning playground for curious kids</p>
        <p className="mt-1 text-sm font-semibold text-theme-muted">No ads. No chats. No strangers. Just you, your grown-ups and big ideas.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm font-bold">
          <Link href="/kids/grown-ups" className="text-theme-primary hover:underline">For grown-ups</Link>
          <Link href="/kids/accessibility" className="text-theme-primary hover:underline">Accessibility</Link>
          <Link href="/kids/privacy" className="text-theme-primary hover:underline">Kids&apos; privacy notice</Link>
          <GrownUpsLink className="text-theme-primary hover:underline">Grown-up sign in</GrownUpsLink>
        </div>
      </div>
    </footer>
  )
}
