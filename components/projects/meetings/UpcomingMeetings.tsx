'use client'

import { useCallback, useEffect, useState } from 'react'
import { CalendarPlus, CalendarCheck, Video, MapPin, Check } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'

export interface MeetingCard {
  id: string; title: string; description: string | null; location: string | null; joinUrl: string | null; provider: string | null
  startAt: string; endAt: string | null; allDay: boolean; going: number
  calendar: { google: string; outlook: string; ics: string }
}

export function formatWhen(m: Pick<MeetingCard, 'startAt' | 'endAt' | 'allDay'>) {
  const start = new Date(m.startAt)
  if (m.allDay) return start.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' })
  return start.toLocaleString(undefined, { weekday: 'long', month: 'long', day: 'numeric', hour: 'numeric', minute: '2-digit' })
}

/** Upcoming public meetings with one-click RSVP. An RSVP lands on the person's own calendar and counts toward their standing. */
export function UpcomingMeetings({ projectId, className = '' }: { projectId: string; className?: string }) {
  const [meetings, setMeetings] = useState<MeetingCard[] | null>(null)
  const [mine, setMine] = useState<Record<string, boolean>>({})
  const [signedIn, setSignedIn] = useState<boolean | null>(null)
  const [busy, setBusy] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback(async () => {
    const res = await fetch(`/api/projects/${projectId}/meetings`)
    const data = await res.json().catch(() => ({}))
    const list: MeetingCard[] = data.success ? data.data.meetings : []
    setMeetings(list)
    let authed = true
    const states = await Promise.all(list.map(async m => {
      const r = await fetch(`/api/projects/${projectId}/timeline/${m.id}/rsvp`)
      if (r.status === 401) { authed = false; return [m.id, false] as const }
      const d = await r.json().catch(() => ({}))
      return [m.id, !!d?.data?.going] as const
    }))
    setSignedIn(list.length ? authed : null)
    setMine(Object.fromEntries(states))
  }, [projectId])
  useEffect(() => { load() }, [load])

  async function toggle(m: MeetingCard) {
    setBusy(m.id); setError(null)
    const going = mine[m.id]
    const res = await fetch(`/api/projects/${projectId}/timeline/${m.id}/rsvp`, { method: going ? 'DELETE' : 'POST' })
    const data = await res.json().catch(() => ({}))
    if (res.ok && data.success) {
      setMine(s => ({ ...s, [m.id]: !going }))
      setMeetings(list => list && list.map(x => x.id === m.id ? { ...x, going: data.data.count } : x))
    } else setError(data.error || 'Could not save your RSVP.')
    setBusy(null)
  }

  if (!meetings || meetings.length === 0) return null
  const signIn = `/auth/signin?callbackUrl=${encodeURIComponent(typeof window === 'undefined' ? '/' : window.location.pathname)}`
  return (
    <section id="meetings" aria-label="Upcoming meetings" className={`scroll-mt-24 border-t border-[var(--init-line,var(--border))] pt-5 ${className}`}>
      <h2 className="mb-1 flex items-center gap-2"><CalendarCheck size={22} aria-hidden="true" /> Upcoming meetings</h2>
      <p className="mb-3 max-w-3xl text-sm text-[var(--init-mut,var(--muted-foreground))]">Open to everyone. RSVP to put it on your calendar. Showing up counts toward your standing here.</p>
      {error && <p role="alert" className="mb-2 rounded-lg bg-red-500/10 px-3 py-2 text-sm">{error}</p>}
      <ul className="grid gap-3 sm:grid-cols-2">
        {meetings.map(m => (
          <li key={m.id} className="flex flex-col gap-2 rounded-2xl border border-[var(--init-line,var(--border))] bg-[var(--init-bg,var(--card))] p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--init-mut,var(--muted-foreground))]">{formatWhen(m)}</p>
            <h3 className="text-base font-bold leading-snug">{m.title}</h3>
            {m.description && <p className="whitespace-pre-wrap text-sm text-[var(--init-mut,var(--muted-foreground))]">{m.description}</p>}
            {m.location && <p className="flex items-center gap-1.5 text-sm"><MapPin size={15} aria-hidden="true" />{m.location}</p>}
            {m.joinUrl && <a href={m.joinUrl} target="_blank" rel="noopener noreferrer" className="flex w-fit items-center gap-1.5 text-sm font-semibold underline underline-offset-4"><Video size={15} aria-hidden="true" />Join on {m.provider ?? 'the meeting link'}</a>}
            <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
              {signedIn === false ? (
                <Hint label="Sign in to RSVP and add this to your calendar"><a href={signIn} className="rounded-full bg-[var(--init-acc,var(--primary))] px-4 py-1.5 text-sm font-semibold text-white">Sign in to RSVP</a></Hint>
              ) : (
                <Hint label={mine[m.id] ? 'You are going. Click to cancel your RSVP.' : 'Add it to your calendar and count yourself in'}>
                  <button type="button" disabled={busy === m.id || signedIn === null} onClick={() => toggle(m)} aria-pressed={!!mine[m.id]}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-semibold ${mine[m.id] ? 'border border-[var(--init-acc,var(--primary))] text-[var(--init-accink,inherit)]' : 'bg-[var(--init-acc,var(--primary))] text-white'}`}>
                    {mine[m.id] ? <><Check size={15} aria-hidden="true" />You’re going</> : 'RSVP'}
                  </button>
                </Hint>
              )}
              <details className="relative">
                <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-full border border-[var(--init-line,var(--border))] px-3 py-1.5 text-sm font-semibold"><CalendarPlus size={15} aria-hidden="true" />Add to calendar</summary>
                <div className="absolute left-0 z-20 mt-1 flex w-56 flex-col text-[var(--init-ink,inherit)] rounded-xl border border-[var(--init-line,var(--border))] bg-[var(--init-bg,var(--card))] p-1 text-sm shadow-lg">
                  <a className="rounded-lg px-3 py-1.5 hover:bg-black/5" href={m.calendar.google} target="_blank" rel="noopener noreferrer">Google Calendar</a>
                  <a className="rounded-lg px-3 py-1.5 hover:bg-black/5" href={m.calendar.outlook} target="_blank" rel="noopener noreferrer">Outlook</a>
                  <a className="rounded-lg px-3 py-1.5 hover:bg-black/5" href={m.calendar.ics}>Apple / other (.ics)</a>
                </div>
              </details>
              <span className="text-xs text-[var(--init-mut,var(--muted-foreground))]">{m.going} going</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
