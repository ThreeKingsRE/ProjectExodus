// The dashboard's cards and how each person arranges them. Pure rules, shared by the page, the route and the tests.
//
// A layout is a row of places. Each place has a size (wide or not) and holds one card. Moving a card
// swaps it with the card in the other place and leaves the sizes where they are, so a move never
// leaves a hole in the page.

import type { WorkspaceRole } from './workspace-nav'

export const HOME_CARDS = ['todo', 'upcoming', 'updates', 'discussion', 'files', 'progress', 'feedback', 'decisions', 'involved', 'people', 'links', 'learning'] as const
export type HomeCard = (typeof HOME_CARDS)[number]

export const CARD_INFO: Record<HomeCard, { label: string; hint: string; teamOnly?: boolean }> = {
  todo: { label: 'To do', hint: 'Your tasks, polls to answer and requests waiting on you' },
  upcoming: { label: 'Coming up', hint: 'The next meetings, tasks and milestones' },
  updates: { label: 'Updates', hint: 'The newest news posts' },
  discussion: { label: 'Discussion', hint: 'The latest messages' },
  files: { label: 'Files', hint: 'Pinned files first, then the newest' },
  progress: { label: 'Progress', hint: 'Milestones and tasks finished so far', teamOnly: true },
  feedback: { label: 'Feedback', hint: 'New comments on the story, files and calendar' },
  decisions: { label: 'Decisions and changes', hint: 'What was decided and what changed' },
  involved: { label: 'Get involved', hint: 'Open polls and help wanted' },
  people: { label: 'People', hint: 'Who is here, and your level' },
  links: { label: 'Links', hint: 'The public page, survey and social pages' },
  learning: { label: 'Learning', hint: 'Lessons and how far you are', teamOnly: true },
}

export interface Place { id: HomeCard; wide: boolean }

const place = (id: HomeCard, wide = false): Place => ({ id, wide })
const TEAM_START: Place[] = [place('todo', true), place('upcoming'), place('updates'), place('discussion'), place('files'), place('progress'), place('feedback'), place('decisions')]
const FOLLOWER_START: Place[] = [place('updates', true), place('todo'), place('involved'), place('upcoming'), place('files'), place('discussion'), place('decisions', true)]

export const startingLayout = (role: WorkspaceRole): Place[] => (role === 'team' ? TEAM_START : FOLLOWER_START).map(p => ({ ...p }))

export function cardsFor(role: WorkspaceRole): HomeCard[] {
  return HOME_CARDS.filter(id => role === 'team' || !CARD_INFO[id].teamOnly)
}

/** Read a saved or sent layout. Null when it isn't one; unknown or repeated cards are dropped. */
export function parseLayout(raw: unknown): Place[] | null {
  if (!Array.isArray(raw) || raw.length > 50) return null
  const seen = new Set<string>()
  const places: Place[] = []
  for (const item of raw) {
    const id = (item as { id?: unknown } | null)?.id
    if (typeof id !== 'string' || !(HOME_CARDS as readonly string[]).includes(id) || seen.has(id)) continue
    seen.add(id)
    places.push({ id: id as HomeCard, wide: (item as { wide?: unknown }).wide === true })
  }
  return places
}

/** The layout to show: this person's own, else the one the owner set for everyone, else the built-in one. */
export function chooseLayout({ mine, everyone, role }: { mine: unknown; everyone: unknown; role: WorkspaceRole }): Place[] {
  const allowed = new Set(cardsFor(role))
  const pick = parseLayout(mine) ?? parseLayout(everyone)
  return pick ? pick.filter(p => allowed.has(p.id)) : startingLayout(role)
}

/**
 * Until someone arranges the cards, the ones with something to show come first. The empty ones sit
 * together below, where they stay short instead of stretching beside a full card.
 */
export function fullFirst(places: Place[], isFull: (id: HomeCard) => boolean): Place[] {
  const ids = places.map(p => p.id)
  const ordered = [...ids.filter(isFull), ...ids.filter(id => !isFull(id))]
  return places.map((p, i) => ({ ...p, id: ordered[i] }))
}

/** Two cards trade places. Sizes stay with the places. */
export function swapCards(places: Place[], a: HomeCard, b: HomeCard): Place[] {
  if (a === b || !places.some(p => p.id === a) || !places.some(p => p.id === b)) return places
  return places.map(p => (p.id === a ? { ...p, id: b } : p.id === b ? { ...p, id: a } : p))
}

/** Swap with the card before (-1) or after (1), for keyboards and the card menu. */
export function nudgeCard(places: Place[], id: HomeCard, by: -1 | 1): Place[] {
  const other = places[places.findIndex(p => p.id === id) + by]
  return places.some(p => p.id === id) && other ? swapCards(places, id, other.id) : places
}

export const resizeCard = (places: Place[], id: HomeCard): Place[] => places.map(p => (p.id === id ? { ...p, wide: !p.wide } : p))
export const removeCard = (places: Place[], id: HomeCard): Place[] => places.filter(p => p.id !== id)
export const addCard = (places: Place[], id: HomeCard): Place[] => (places.some(p => p.id === id) ? places : [...places, { id, wide: false }])
export const missingCards = (places: Place[], role: WorkspaceRole): HomeCard[] => cardsFor(role).filter(id => !places.some(p => p.id === id))

export const sameLayout = (a: Place[], b: Place[]): boolean => a.length === b.length && a.every((p, i) => p.id === b[i].id && p.wide === b[i].wide)
