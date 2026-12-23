// What the dashboard's cards hold, and the small rules for putting them together. Pure, no database.

import type { HomeCard, Place } from './home-layout'
import type { WorkspacePage, WorkspaceRole } from './workspace-nav'

/** Where a row on a card leads: a page of the workspace, and optionally a heading or an item on it. */
export interface Go { page: WorkspacePage; anchor?: string; item?: string; section?: string; on?: string; /** Opens the page with a blank form for one of these. */ add?: 'task' | 'event' | 'milestone' }

export type TodoKind = 'task' | 'poll' | 'survey' | 'meeting' | 'request'
export interface TodoItem { key: string; kind: TodoKind; title: string; note?: string; due?: string | null; allDay?: boolean; overdue?: boolean; /** A task this person can tick off here. */ taskId?: string; go: Go }

export interface HomeCards {
  todo: { items: TodoItem[] }
  upcoming: { items: { id: string; kind: 'MILESTONE' | 'TASK' | 'EVENT'; title: string; at: string; allDay: boolean; location: string | null; going: boolean; mine: boolean; go: Go }[] }
  updates: { items: { id: string; title: string; text: string; by: string; at: string; pinned: boolean; audience: string }[] }
  discussion: { items: { id: string; text: string; by: string; image: string | null; at: string; channel: 'PUBLIC' | 'TEAM' }[] }
  files: { items: { id: string; title: string; kind: string; section: string; at: string; pinned: boolean; go: Go }[]; total: number }
  progress: { tasks: { done: number; total: number }; milestones: { done: number; total: number }; late: number; next: { id: string; title: string; at: string | null; late: boolean }[] }
  feedback: { items: { id: string; text: string; by: string; at: string; where: string; go: Go }[] }
  decisions: { items: { id: string; kind: 'decision' | 'change'; title: string; note: string | null; at: string; status?: string }[] }
  involved: { polls: { id: string; question: string; votes: number; voted: boolean }[]; needs: { id: string; title: string; left: number | null; mine: boolean }[] }
  people: { items: { id: string; name: string; image: string | null; role: string }[]; total: number; team: number; standing: { label: string; blurb: string; points: number; next: { label: string; needed: number } | null } }
  links: { items: { label: string; href: string; outside: boolean }[] }
  learning: { done: number; total: number; next: { id: string; title: string }[] }
}

/** Whether a card has anything to show yet. */
export function cardIsFull(cards: Partial<HomeCards>, id: HomeCard): boolean {
  switch (id) {
    case 'progress': return (cards.progress?.tasks.total ?? 0) + (cards.progress?.milestones.total ?? 0) > 0
    case 'involved': return (cards.involved?.polls.length ?? 0) + (cards.involved?.needs.length ?? 0) > 0
    case 'learning': return (cards.learning?.total ?? 0) > 0
    case 'people': return !!cards.people
    default: return (cards[id]?.items.length ?? 0) > 0
  }
}

export type HomeData = { role: WorkspaceRole; layout: Place[]; /** This person has arranged their own. */ custom: boolean; canSetForEveryone: boolean; cards: Partial<HomeCards>; loadedAt: string }
export type CardData<K extends HomeCard> = HomeCards[K]

/** One tidy line of text from a post, message or comment. */
export function oneLine(text: string | null | undefined, max = 160): string {
  const flat = (text ?? '').replace(/\s+/g, ' ').trim()
  return flat.length <= max ? flat : `${flat.slice(0, max - 1).trimEnd()}…`
}

/** All-day items are late only once their whole day has passed. */
export function isLate(due: Date | null | undefined, allDay: boolean, now = new Date()): boolean {
  if (!due) return false
  return allDay ? due.getTime() + 86400000 <= now.getTime() : due.getTime() < now.getTime()
}

/** Late first, then by date, then things with no date. */
export function sortTodo(items: TodoItem[]): TodoItem[] {
  const time = (item: TodoItem) => (item.due ? new Date(item.due).getTime() : Number.MAX_SAFE_INTEGER)
  return [...items].sort((a, b) => Number(!!b.overdue) - Number(!!a.overdue) || time(a) - time(b))
}

export const percent = (done: number, total: number): number => (total > 0 ? Math.round((done / total) * 100) : 0)

/** The address of a place in the workspace, so every row is a real link (new tab, copy, back button). */
export function goHref(go: Go): string {
  const query = new URLSearchParams(go.page === 'home' ? { view: 'workspace' } : { tab: go.page })
  if (go.section) query.set('section', go.section)
  if (go.item) query.set('item', go.item)
  if (go.on) query.set('on', go.on)
  if (go.add) query.set('add', go.add)
  return `?${query}${go.anchor ? `#${go.anchor}` : ''}`
}

const DAY = 86400000
/** "4m", "3h", "2d", then a date. */
export function ago(at: string, now: string, timeZone?: string): string {
  const passed = new Date(now).getTime() - new Date(at).getTime()
  if (passed < 60000) return 'now'
  if (passed < 3600000) return `${Math.floor(passed / 60000)}m`
  if (passed < DAY) return `${Math.floor(passed / 3600000)}h`
  if (passed < 7 * DAY) return `${Math.floor(passed / DAY)}d`
  return dayText(at, { timeZone, now })
}

/** "Jan 8", with the year only when the date is most of a year away. All-day dates are kept in UTC, so they read in UTC. */
export function dayText(at: string, { timeZone, allDay = false, now, weekday = false }: { timeZone?: string; allDay?: boolean; now: string; weekday?: boolean }): string {
  const date = new Date(at)
  const year = Math.abs(date.getTime() - new Date(now).getTime()) > 270 * DAY ? { year: 'numeric' as const } : {}
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(weekday ? { weekday: 'short' as const } : {}), ...year, timeZone: allDay ? 'UTC' : timeZone })
}
export const timeText = (at: string, timeZone?: string): string => new Date(at).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', timeZone })

/** A chat message's time: just the time today, with the date once it is older. */
export function messageTime(value: string | Date, now = new Date()): string {
  const at = new Date(value)
  const time = at.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
  if (at.toDateString() === now.toDateString()) return time
  const year = at.getFullYear() === now.getFullYear() ? undefined : 'numeric' as const
  return `${at.toLocaleDateString([], { month: 'short', day: 'numeric', year })}, ${time}`
}

/** Saving a new message can stamp the two times a moment apart, so only a real gap counts. */
export function wasEdited(message: { createdAt: string | Date; updatedAt?: string | Date | null }): boolean {
  return !!message.updatedAt && new Date(message.updatedAt).getTime() - new Date(message.createdAt).getTime() > 2000
}
