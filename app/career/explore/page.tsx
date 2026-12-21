import type { Metadata } from 'next'
import { auth } from '@/auth'
import { loadPublicRecent, loadRailViewer } from '@/lib/career/server'
import { CareerShell } from '@/components/career/CareerShell'
import { ExploreRail, YouCard } from '@/components/career/CareerRails'
import { Avatar } from '@/components/career/WorkCard'
import Link from 'next/link'
import '@/components/career/career-glass.css'

export const metadata: Metadata = { title: 'Explore · My Career' }

// Explore: the rest of Projxodus, trades, the latest work and the people behind it.
export default async function CareerExplorePage() {
  const session = await auth()
  const [viewer, recent] = await Promise.all([loadRailViewer(session?.user?.id), loadPublicRecent().catch(() => [])])
  const me = viewer ? { id: 'me', name: viewer.name, image: viewer.image, handle: viewer.handle } : null
  const people = [...new Map(recent.filter((p) => p.author).map((p) => [p.author!.id, p.author!])).values()].slice(0, 8)
  return (
    <CareerShell me={me} title="Explore" tab="explore" left={<YouCard viewer={viewer} />} right={null}>
      <ExploreRail recent={recent} />
      {people.length > 0 && (
        <section className="cg-panel cg-panel-sm space-y-2 p-3">
          <p className="px-1 text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">People and businesses posting</p>
          <ul className="grid grid-cols-2 gap-1.5">
            {people.map((p) => (
              <li key={p.id}>
                <Link href={p.handle ? `/career/${p.handle}` : `/profile/${p.id}`} prefetch={false} className="cg-tint flex min-h-12 items-center gap-2 rounded-xl px-2.5 text-xs font-bold">
                  <Avatar p={p} size={28} /> <span className="truncate">{p.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </CareerShell>
  )
}
