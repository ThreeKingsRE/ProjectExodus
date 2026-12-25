'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { bandFromLevel } from '@/lib/kids/site'
import { useKid } from './useKid'

export interface PlanItem { id: string; kind?: 'lesson' | 'book'; topic: string; moduleSlug: string; title: string; note: string | null; dueOn: string | null; lessons: number; done: number }
export interface DoneItem { topic: string; moduleSlug: string; lessonId: string; completedAt: string }

let planCache: { plan: PlanItem[]; progress: DoneItem[] } | null = null

export function useKidPlan() {
  const me = useKid()
  const [data, setData] = useState(planCache)
  useEffect(() => {
    if (!me?.signedIn || planCache) return
    fetch('/api/kids/plan', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : null))
      .then(d => { if (d?.success) { planCache = { plan: d.plan, progress: d.progress }; setData(planCache) } })
      .catch(() => {})
  }, [me?.signedIn])
  return { me, data }
}

export function forgetKidPlan() { planCache = null }

function dueText(d: string | null) {
  if (!d) return null
  const day = new Date(d)
  return day.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' })
}

/** The list a grown-up made for this kid (homeschool plan). Shows nothing to guests. */
export function KidPlan({ compact = false }: { compact?: boolean }) {
  const { me, data } = useKidPlan()
  if (!me?.signedIn) return null
  const band = bandFromLevel(me.level || 'ELEMENTARY')
  const items = data?.plan ?? []
  const open = items.filter(i => i.kind === 'book' || i.done < i.lessons)
  const show = compact ? open.slice(0, 3) : items
  return (
    <section className="kids-card p-5 sm:p-6">
      <h2 className="text-2xl font-black text-[var(--foreground)]"><span aria-hidden="true">📋 </span>My plan</h2>
      {!data && <p className="mt-2 font-bold text-theme-muted">Loading your plan…</p>}
      {data && items.length === 0 && <p className="mt-2 font-bold text-theme-muted">No plan yet. Pick anything you like on the map! Your grown-up can add lessons for you.</p>}
      {data && items.length > 0 && open.length === 0 && compact && <p className="mt-2 font-bold text-theme-muted">You finished everything on your plan.</p>}
      <ul className="mt-3 space-y-3">
        {show.map(i => {
          const book = i.kind === 'book'
          const finished = !book && i.lessons > 0 && i.done >= i.lessons
          return (
            <li key={i.id}>
              <Link href={book ? `/kids/library/${i.moduleSlug}` : `/kids/learn/${band}/${i.topic}/${i.moduleSlug}`} className="flex items-center gap-3 rounded-2xl bg-[var(--muted)] p-3">
                <span className="text-3xl" aria-hidden="true">{book ? '📚' : finished ? '🏅' : '📖'}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-black text-[var(--foreground)] truncate">{i.title}</span>
                  {i.note && <span className="block text-sm font-semibold text-theme-muted">“{i.note}”</span>}
                  <span className="block text-sm font-bold text-theme-muted">
                    {book ? 'A story to read' : `${Math.min(i.done, i.lessons)} of ${i.lessons} stars`}{dueText(i.dueOn) ? ` · by ${dueText(i.dueOn)}` : ''}
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
      {compact && items.length > 3 && <Link href="/kids/me" className="mt-3 inline-block font-black text-theme-primary">See my whole plan →</Link>}
    </section>
  )
}
