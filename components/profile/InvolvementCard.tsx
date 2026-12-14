import Link from 'next/link'
import { CalendarCheck, HandHeart } from 'lucide-react'
import { LEVEL_INFO } from '@/lib/projects/involvement'
import type { ProfileInvolvement } from '@/lib/profile/involvement'

const when = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })

/** Where this person is involved, at what level, and the meetings they attended. */
export function InvolvementCard({ data, isOwnProfile }: { data: ProfileInvolvement; isOwnProfile: boolean }) {
  const active = data.initiatives.filter(i => i.level === 'STAKEHOLDER' || i.level === 'BUILDER')
  const following = data.initiatives.filter(i => i.level === 'FOLLOWER' || i.level === 'VIEWER')
  if (data.initiatives.length === 0 && data.attendedCount === 0 && data.upcoming.length === 0) return null
  return (
    <section aria-label="Initiative involvement" className="rounded-2xl border-4 border-theme-primary/40 bg-[var(--card)] p-4">
      <h2 className="mb-2 flex items-center gap-2 text-sm font-black uppercase tracking-wider text-theme-primary"><HandHeart className="h-5 w-5" aria-hidden="true" /> Initiatives</h2>
      {active.length > 0 && (
        <ul className="space-y-2">
          {active.map(i => (
            <li key={i.slug} className="flex items-center justify-between gap-2 text-sm">
              <Link href={`/community/projects/${i.slug}`} className="min-w-0 truncate font-semibold underline-offset-4 hover:underline">{i.name}</Link>
              <span title={LEVEL_INFO[i.level].blurb} className="shrink-0 rounded-full border border-theme px-2.5 py-0.5 text-xs font-semibold">{LEVEL_INFO[i.level].label}</span>
            </li>
          ))}
        </ul>
      )}
      {following.length > 0 && (
        <p className="mt-2 text-xs text-theme-muted">
          Also follows {following.map((i, n) => <span key={i.slug}>{n > 0 && ', '}<Link href={`/community/projects/${i.slug}`} className="underline underline-offset-4">{i.name}</Link></span>)}
        </p>
      )}
      {(data.attendedCount > 0 || data.upcoming.length > 0) && (
        <div className="mt-3 border-t border-[var(--border)] pt-3">
          <h3 className="flex items-center gap-2 text-sm font-bold"><CalendarCheck className="h-4 w-4" aria-hidden="true" /> Meetings{data.attendedCount > 0 && ` attended: ${data.attendedCount}`}</h3>
          {data.upcoming.length > 0 && (
            <ul className="mt-1 space-y-1 text-xs">
              {data.upcoming.map(m => <li key={m.id}><span className="font-semibold">Going: </span>{m.title} · {when(m.startAt)} · <Link href={`/community/projects/${m.initiative.slug}`} className="underline underline-offset-4">{m.initiative.name}</Link></li>)}
            </ul>
          )}
          {data.attended.length > 0 && (
            <ul className="mt-1 space-y-1 text-xs text-theme-muted">
              {data.attended.map(m => <li key={m.id}>{m.title} · {when(m.startAt)} · {m.initiative.name}</li>)}
            </ul>
          )}
          {isOwnProfile && <Link href="/my/rsvps" className="mt-2 inline-block text-xs font-semibold underline underline-offset-4">My meetings and calendar links</Link>}
        </div>
      )}
    </section>
  )
}
