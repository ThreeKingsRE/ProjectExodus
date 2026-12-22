'use client'

/**
 * The month calendar shared by My Volition and My Learning, laid out like the Stystat calendar:
 * a month title with arrows and a today button, the week across the top, rounded day buttons
 * with a dot under any day that has something on it, and the chosen day's list underneath,
 * each item marked with a coloured bar. Recoloured for Projxodus: teal for days you were
 * active, amber for what is coming up.
 */

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { CalendarDays, ChevronLeft, ChevronRight } from 'lucide-react'
import { dayKey, panel, shortDate } from './shared'

export type CalItem = {
  key: string
  /** ISO time */
  at: string
  title: string
  where?: string
  href?: string
  /** Bar colour (any CSS colour) */
  color: string
  /** Something coming up (amber dot), or something you did (teal dot) */
  kind: 'event' | 'done'
  /** Leave out the time for due dates and whole day items */
  allDay?: boolean
}

export const CAL_COLORS = {
  initiative: '#10b981',
  task: '#f59e0b',
  event: '#38bdf8',
  learning: '#8b5cf6',
  article: '#94a3b8',
  post: '#60a5fa',
  career: '#f97316',
}

const time = (iso: string) => new Date(iso).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })

export function MonthCalendar({ items, activeDays, activeLabel = 'Active', emptyActive = 'You were active on this day.' }: {
  items: CalItem[]
  /** Days with activity that has no item of its own (study sessions), as dayKey values */
  activeDays?: Set<string>
  activeLabel?: string
  emptyActive?: string
}) {
  const today = new Date()
  const [offset, setOffset] = useState(0)
  const [sel, setSel] = useState(dayKey(today))

  const byDay = useMemo(() => {
    const m = new Map<string, CalItem[]>()
    for (const x of items) {
      const k = dayKey(new Date(x.at))
      const list = m.get(k) ?? []
      list.push(x)
      m.set(k, list)
    }
    for (const list of m.values()) list.sort((a, b) => (a.allDay === b.allDay ? Date.parse(a.at) - Date.parse(b.at) : a.allDay ? -1 : 1))
    return m
  }, [items])

  const month = new Date(today.getFullYear(), today.getMonth() + offset, 1)
  const start = new Date(month.getFullYear(), month.getMonth(), 1 - month.getDay())
  const weeks = Math.ceil((month.getDay() + new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()) / 7)
  const cells = Array.from({ length: weeks * 7 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i))
  const todayKey = dayKey(today)
  const selDate = (() => { const [y, mo, d] = sel.split('-').map(Number); return new Date(y, mo - 1, d) })()
  const list = byDay.get(sel) ?? []
  const wasActive = activeDays?.has(sel) || list.some((x) => x.kind === 'done')
  const startOfToday = new Date(today.toDateString()).getTime()
  const next = sel === todayKey && list.length === 0 ? items.filter((x) => x.kind === 'event' && Date.parse(x.at) >= startOfToday).sort((a, b) => Date.parse(a.at) - Date.parse(b.at)).slice(0, 3) : []

  const goToday = () => { setOffset(0); setSel(todayKey) }

  return (
    <section aria-label="Calendar" className={`${panel} overflow-hidden`}>
      <div className="flex items-center gap-0.5 px-2 pb-1 pt-2">
        <button type="button" onClick={() => setOffset((o) => o - 1)} aria-label="Previous month" className="no-min-size grid h-10 w-9 place-items-center rounded-full text-[var(--foreground)] hover:bg-[var(--muted)]/60"><ChevronLeft className="h-5 w-5" /></button>
        <h2 className="whitespace-nowrap px-0.5 text-lg font-bold tracking-tight text-[var(--foreground)]">{month.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</h2>
        <button type="button" onClick={() => setOffset((o) => o + 1)} aria-label="Next month" className="no-min-size grid h-10 w-9 place-items-center rounded-full text-[var(--foreground)] hover:bg-[var(--muted)]/60"><ChevronRight className="h-5 w-5" /></button>
        <span className="flex-1" />
        <button type="button" onClick={goToday} aria-label="Today" title="Today" className="no-min-size grid h-10 w-10 place-items-center rounded-full hover:bg-[var(--muted)]/60">
          <span className="grid h-[22px] w-[26px] place-items-center rounded-[5px] border-2 border-[var(--foreground)] text-[11px] font-bold tabular-nums text-[var(--foreground)]">{today.getDate()}</span>
        </button>
      </div>

      <div className="grid grid-cols-7 px-1.5 text-center text-[10.5px] font-semibold tracking-[0.04em] text-[var(--muted-foreground)]">
        {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((d) => <span key={d} className="py-1">{d}</span>)}
      </div>
      <div className="grid grid-cols-7 border-b border-[var(--border)] px-1.5 pb-1.5">
        {cells.map((d) => {
          const k = dayKey(d)
          const other = d.getMonth() !== month.getMonth()
          const day = byDay.get(k) ?? []
          const ev = day.some((x) => x.kind === 'event')
          const done = activeDays?.has(k) || day.some((x) => x.kind === 'done')
          const isSel = k === sel
          return (
            <button
              key={k}
              type="button"
              onClick={() => setSel(k)}
              aria-pressed={isSel}
              aria-label={`${d.toDateString()}${day.length ? `, ${day.length} on the calendar` : ''}`}
              // Colours set inline as well: the site's own button styles would otherwise draw a border on every day
              style={{
                borderColor: !isSel && k === todayKey ? 'var(--foreground)' : 'transparent',
                background: isSel ? 'var(--foreground)' : undefined,
                color: isSel ? 'var(--background)' : undefined,
                boxShadow: 'none',
              }}
              className={`no-min-size mx-[2px] my-px grid min-h-[40px] content-center justify-items-center gap-[3px] rounded-[11px] border-2 border-solid text-[15px] tabular-nums transition-colors ${
                isSel ? 'font-bold'
                  : k === todayKey ? 'bg-transparent text-[var(--foreground)]'
                  : other ? 'bg-transparent text-[var(--muted-foreground)]/45 hover:bg-[var(--muted)]/40'
                  : 'bg-transparent text-[var(--foreground)] hover:bg-[var(--muted)]/40'
              }`}
            >
              <span className="leading-none">{d.getDate()}</span>
              <span className="flex h-[5px] gap-[3px]" aria-hidden="true">
                {done && <i className={`h-[5px] w-[5px] rounded-full ${other ? 'bg-teal-500/40' : isSel ? 'bg-teal-400' : 'bg-teal-500'}`} />}
                {ev && <i className={`h-[5px] w-[5px] rounded-full ${other ? 'bg-amber-500/40' : isSel ? 'bg-amber-400' : 'bg-amber-500'}`} />}
              </span>
            </button>
          )
        })}
      </div>

      <div className="px-3 pb-3 pt-2">
        <p className="px-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">
          {selDate.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>
        {list.length > 0 ? (
          <ul className="mt-1">
            {list.map((x) => {
              const body = (
                <>
                  <span className="absolute bottom-1.5 left-0.5 top-1.5 w-1 rounded-full" style={{ background: x.color }} aria-hidden="true" />
                  <span className="grid min-w-0 flex-1 gap-px">
                    <b className="truncate text-[14px] font-medium leading-snug text-[var(--foreground)]">{x.title}</b>
                    {x.where && <span className="truncate text-xs text-[var(--muted-foreground)]">{x.where}</span>}
                  </span>
                  <span className="flex-none whitespace-nowrap text-right text-[13px] text-[var(--muted-foreground)]">{x.allDay ? (x.kind === 'event' ? 'Due' : 'Done') : time(x.at)}</span>
                </>
              )
              const cls = 'no-min-size relative flex w-full items-start gap-2.5 rounded-lg py-1.5 pl-3.5 pr-1 text-left transition-colors hover:bg-[var(--muted)]/40'
              return <li key={x.key}>{x.href ? <Link href={x.href} className={cls}>{body}</Link> : <div className={cls}>{body}</div>}</li>
            })}
          </ul>
        ) : (
          <p className="px-1 py-2 text-xs text-[var(--muted-foreground)]">{wasActive ? emptyActive : 'Nothing on this day.'}</p>
        )}
        {next.length > 0 && (
          <div className="mt-1 border-t border-[var(--border)] pt-2">
            <p className="px-1 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--muted-foreground)]">Coming up</p>
            <ul className="mt-1">
              {next.map((x) => (
                <li key={x.key}>
                  <Link href={x.href ?? '#'} className="no-min-size relative flex items-start gap-2.5 rounded-lg py-1.5 pl-3.5 pr-1 hover:bg-[var(--muted)]/40">
                    <span className="absolute bottom-1.5 left-0.5 top-1.5 w-1 rounded-full" style={{ background: x.color }} aria-hidden="true" />
                    <span className="grid min-w-0 flex-1 gap-px">
                      <b className="truncate text-[14px] font-medium leading-snug text-[var(--foreground)]">{x.title}</b>
                      {x.where && <span className="truncate text-xs text-[var(--muted-foreground)]">{x.where}</span>}
                    </span>
                    <span className="flex-none whitespace-nowrap text-[13px] text-[var(--muted-foreground)]">{shortDate(x.at)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="mt-2 flex flex-wrap gap-x-3 px-1 text-[10px] text-[var(--muted-foreground)]">
          {(activeDays || items.some((x) => x.kind === 'done')) && <span className="inline-flex items-center gap-1"><span className="h-[5px] w-[5px] rounded-full bg-teal-500" aria-hidden="true" /> {activeLabel}</span>}
          <span className="inline-flex items-center gap-1"><span className="h-[5px] w-[5px] rounded-full bg-amber-500" aria-hidden="true" /> Coming up</span>
          <span className="ml-auto inline-flex items-center gap-1"><CalendarDays className="h-3 w-3" /> Tap a day</span>
        </p>
      </div>
    </section>
  )
}
