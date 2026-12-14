// Ways to get involved: contribution levels, polls and the volunteer board.
// Pure rules and validation; the routes handle storage.

import { isCollaborator, isMemberOrFollower, isManagerAccess, type Access } from './access'

export const LEVELS = ['VIEWER', 'FOLLOWER', 'BUILDER', 'STAKEHOLDER'] as const
export type Level = (typeof LEVELS)[number]

export const LEVEL_INFO: Record<Level, { label: string; blurb: string }> = {
  VIEWER: { label: 'Viewer', blurb: 'Reading along. Follow to vote and join in.' },
  FOLLOWER: { label: 'Follower', blurb: 'Follows the initiative and can vote on polls.' },
  BUILDER: { label: 'Builder', blurb: 'Has contributed work, ideas, time or feedback.' },
  STAKEHOLDER: { label: 'Stakeholder', blurb: 'A confirmed donor or a major contributor.' },
}

/** Points that move someone up. Donations count like work: a confirmed donation makes a Stakeholder at once. */
export const BUILDER_POINTS = 5
export const STAKEHOLDER_POINTS = 25

export function contributionLevel(input: { access: Access; points: number; confirmedDonor: boolean }): Level {
  const { access, points, confirmedDonor } = input
  if (access.isCreator || access.role === 'OWNER' || access.role === 'ADMIN') return 'STAKEHOLDER'
  if (confirmedDonor || points >= STAKEHOLDER_POINTS) return 'STAKEHOLDER'
  if (isCollaborator(access) || points >= BUILDER_POINTS) return 'BUILDER'
  if (isMemberOrFollower(access)) return 'FOLLOWER'
  return 'VIEWER'
}

/** Points still needed for the next level, or null at the top. */
export function pointsToNext(level: Level, points: number): { level: Level; needed: number } | null {
  if (level === 'VIEWER' || level === 'FOLLOWER') return { level: 'BUILDER', needed: Math.max(BUILDER_POINTS - points, 0) }
  if (level === 'BUILDER') return { level: 'STAKEHOLDER', needed: Math.max(STAKEHOLDER_POINTS - points, 0) }
  return null
}

type Result<T> = { ok: true; data: T } | { ok: false; error: string }

export const POLL_AUDIENCES = ['FOLLOWERS', 'TEAM'] as const
export type PollAudience = (typeof POLL_AUDIENCES)[number]

export interface PollInput { question: string; options: string[]; audience: PollAudience }

export function parsePollInput(body: unknown): Result<PollInput> {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Invalid request.' }
  const b = body as Record<string, unknown>
  const question = typeof b.question === 'string' ? b.question.trim() : ''
  if (!question || question.length > 200) return { ok: false, error: 'Write the question (up to 200 characters).' }
  const raw = Array.isArray(b.options) ? b.options : []
  const options = raw.map(o => (typeof o === 'string' ? o.trim() : '')).filter(Boolean)
  if (options.length < 2 || options.length > 8) return { ok: false, error: 'Give between 2 and 8 answers.' }
  if (options.some(o => o.length > 100)) return { ok: false, error: 'Each answer can be up to 100 characters.' }
  if (new Set(options.map(o => o.toLowerCase())).size !== options.length) return { ok: false, error: 'Answers must be different from each other.' }
  const audience = b.audience === undefined ? 'FOLLOWERS' : b.audience
  if (!POLL_AUDIENCES.includes(audience as PollAudience)) return { ok: false, error: 'Choose who can vote.' }
  return { ok: true, data: { question, options, audience: audience as PollAudience } }
}

/** Followers vote on follower polls; only the team votes on team polls. Closed polls take no votes. */
export function canVote(poll: { audience: string; closed: boolean }, access: Access): boolean {
  if (poll.closed || !access.userId) return false
  return poll.audience === 'TEAM' ? isCollaborator(access) : isMemberOrFollower(access)
}

export function tally(optionCount: number, votes: { optionIndex: number }[]): number[] {
  const counts = Array.from({ length: optionCount }, () => 0)
  for (const v of votes) if (v.optionIndex >= 0 && v.optionIndex < optionCount) counts[v.optionIndex]++
  return counts
}

export interface VolunteerInput { title: string; description: string | null; spots: number | null }

export function parseVolunteerInput(body: unknown): Result<VolunteerInput> {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Invalid request.' }
  const b = body as Record<string, unknown>
  const title = typeof b.title === 'string' ? b.title.trim() : ''
  if (!title || title.length > 120) return { ok: false, error: 'Say what you need help with (up to 120 characters).' }
  const description = typeof b.description === 'string' ? b.description.trim() : ''
  if (description.length > 1000) return { ok: false, error: 'The description is too long.' }
  let spots: number | null = null
  if (b.spots !== undefined && b.spots !== null && b.spots !== '') {
    const n = Number(b.spots)
    if (!Number.isInteger(n) || n < 1 || n > 500) return { ok: false, error: 'Spots must be a whole number from 1 to 500, or left empty.' }
    spots = n
  }
  return { ok: true, data: { title, description: description || null, spots } }
}

export const spotsLeft = (need: { spots: number | null }, signedUp: number): number | null =>
  need.spots === null ? null : Math.max(need.spots - signedUp, 0)

export const canManageInvolvement = isManagerAccess
