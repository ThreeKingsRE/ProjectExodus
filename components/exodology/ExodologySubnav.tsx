'use client'

/**
 * The bar at the top of every Exodology reading and reference page: where you are, and the
 * places a learner moves between, like the navbar of a campus learning system.
 * It scrolls sideways on phones instead of wrapping.
 */

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight } from 'lucide-react'

const PLACES = [
  { href: '/exodology#classroom', match: '/exodology/paths', label: 'Classroom' },
  { href: '/exodology/dashboard', match: '/exodology/dashboard', label: 'My Exodology' },
  { href: '/exodology/certifications', match: '/exodology/certifications', label: 'Certificates' },
  { href: '/exodology/research', match: '/exodology/research', label: 'Library' },
  { href: '/exodology/glossary', match: '/exodology/glossary', label: 'Glossary' },
  { href: '/exodology/community/discussions', match: '/exodology/community', label: 'Community' },
]

export default function ExodologySubnav({ title }: { title: string }) {
  const pathname = usePathname() ?? ''
  return (
    <div className="border-b border-[var(--border)] print:hidden" style={{ background: 'color-mix(in srgb, var(--card) 70%, transparent)' }}>
      <div className="container mx-auto flex flex-col gap-1 px-4 py-2 sm:flex-row sm:items-center sm:gap-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-xs text-[var(--muted-foreground)]">
          <Link href="/exodology" className="no-min-size flex-none text-[var(--muted-foreground)] hover:text-[var(--foreground)]">Exodology</Link>
          <ChevronRight className="h-3 w-3 flex-none" />
          <span className="truncate text-[var(--foreground)]" aria-current="page">{title}</span>
        </nav>
        <nav aria-label="Exodology" className="-mx-2 flex gap-0.5 overflow-x-auto [scrollbar-width:none] sm:ml-auto sm:mx-0 [&::-webkit-scrollbar]:hidden">
          {PLACES.map((p) => {
            const on = pathname.startsWith(p.match)
            return (
              <Link
                key={p.href}
                href={p.href}
                aria-current={on ? 'page' : undefined}
                className={`no-min-size flex-none rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${on ? 'bg-[var(--muted)]/70 text-[var(--foreground)]' : 'text-[var(--muted-foreground)] hover:bg-[var(--muted)]/50 hover:text-[var(--foreground)]'}`}
              >
                {p.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
