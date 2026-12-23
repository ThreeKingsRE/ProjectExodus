import type { Metadata } from 'next'
import Link from 'next/link'
import { BackLink } from '@/components/navigation/BackLink'
import { notFound } from 'next/navigation'
import { RiverknollWalkthrough } from '@/components/projects/RiverknollWalkthrough'
import { initiativeThemeProps } from '@/lib/projects/initiative-theme'

/**
 * PROTOTYPE (preview deployments only). The same Riverknoll motion study as the initiative page,
 * on its own route that needs no database, so it can be reviewed on a phone even when the
 * initiative page can't load its data. Not on the live site until Stef approves.
 */
export const metadata: Metadata = {
  title: 'Riverknoll Renewal · motion prototype',
  robots: { index: false, follow: false },
}

export default function RiverknollWalkthroughPrototype() {
  const allowed = process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development'
  if (!allowed) notFound()
  return <main className="initiative-scope min-h-screen" {...initiativeThemeProps('riverknoll-renewal')}>
    <header className="mx-auto max-w-3xl px-4 pb-4 pt-6 text-center sm:px-8 sm:pt-10">
      <BackLink href="/initiatives/riverknoll-renewal" className="text-xs font-semibold text-[var(--init-mut)] hover:text-[var(--init-ink)] sm:text-sm">← Back</BackLink>
      <h1 className="mt-2 break-words">Riverknoll Renewal</h1>
      <p className="mt-2 text-sm leading-6 text-[var(--init-mut)] sm:text-base">Motion prototype. On the initiative page this sits under the title and cover, and everything already on the page stays below it.</p>
    </header>
    <RiverknollWalkthrough />
    <div className="h-24" />
  </main>
}
