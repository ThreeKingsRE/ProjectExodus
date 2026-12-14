'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { CalendarCheck, Video } from 'lucide-react'
import { formatWhen } from '@/components/projects/meetings/UpcomingMeetings'

interface Item { id: string; title: string; startAt: string; endAt: string | null; allDay: boolean; location: string | null; joinUrl: string | null; provider: string | null; initiative: { name: string; slug: string }; calendar: { google: string; outlook: string; ics: string } }

export default function MyRsvps() {
  const [items, setItems] = useState<Item[] | null>(null)
  useEffect(() => { fetch('/api/me/rsvps').then(r => r.json()).then(d => setItems(d.success ? d.data.meetings : [])).catch(() => setItems([])) }, [])
  const now = Date.now()
  const upcoming = (items ?? []).filter(i => new Date(i.endAt ?? i.startAt).getTime() >= now)
  const past = (items ?? []).filter(i => new Date(i.endAt ?? i.startAt).getTime() < now).reverse()
  return (
    <main className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <h1 className="flex items-center gap-2 text-2xl font-bold"><CalendarCheck aria-hidden="true" /> My meetings</h1>
      <p className="mt-1 text-sm text-theme-muted">Meetings you said you would attend. Each one you show up to counts toward your standing in that initiative.</p>
      {!items ? <p className="mt-6">Loading…</p> : (
        <>
          <Group title="Coming up" items={upcoming} empty="Nothing yet. Find a meeting on an initiative page and press RSVP." />
          {past.length > 0 && <Group title="Attended or past" items={past} empty="" />}
        </>
      )}
    </main>
  )
}

function Group({ title, items, empty }: { title: string; items: Item[]; empty: string }) {
  return (
    <section className="mt-6" aria-label={title}>
      <h2 className="mb-2 text-lg font-bold">{title}</h2>
      {items.length === 0 ? <p className="text-sm text-theme-muted">{empty}</p> : (
        <ul className="space-y-2">
          {items.map(i => (
            <li key={i.id} className="rounded-xl border border-theme p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-theme-muted">{formatWhen(i)}</p>
              <p className="font-semibold">{i.title}</p>
              <Link href={`/community/projects/${i.initiative.slug}`} className="text-sm underline underline-offset-4">{i.initiative.name}</Link>
              <div className="mt-2 flex flex-wrap gap-3 text-sm">
                {i.joinUrl && <a href={i.joinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold underline underline-offset-4"><Video size={14} aria-hidden="true" />Join on {i.provider}</a>}
                <a href={i.calendar.google} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Google</a>
                <a href={i.calendar.outlook} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Outlook</a>
                <a href={i.calendar.ics} className="underline underline-offset-4">Apple (.ics)</a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
