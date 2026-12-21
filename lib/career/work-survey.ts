// My Career work survey: a self-assessment of work ethic and quality. Eighteen
// statements, each answered Rarely (1) to Always (5). Three statements per trait,
// one of them worded the other way round (agreeing with it counts against the
// trait), so a careful read matters. A trait's score is the average of its three,
// shown out of 100. The overall rating is the average of all eighteen (after
// turning the reversed ones around), out of 5. The career personality comes from
// the strongest trait (an even, high profile is "The All-Rounder").
// Everything here is self-reported and is labeled that way wherever it shows.
// No Node imports.

export const WORK_SCALE = ['Rarely', 'Sometimes', 'Often', 'Usually', 'Always'] as const

export type WorkTrait = 'craft' | 'reliability' | 'honesty' | 'safety' | 'teamwork' | 'growth'

export interface WorkTraitInfo {
  name: string; personality: string; blurb: string; color: string
  /** What it looks like when this is a strength */
  strength: string
  /** One practical way to grow it */
  grow: string
}

export const WORK_TRAITS: Record<WorkTrait, WorkTraitInfo> = {
  craft: {
    name: 'Craftsmanship', personality: 'The Craftsman', color: '#f59e0b',
    blurb: 'Takes pride in getting it right, down to the details nobody else checks.',
    strength: 'Your finished work holds up to a close look. Clients notice the clean lines and tight joints.',
    grow: 'Before you call a job done, walk it once as the client would and fix the first thing you spot.',
  },
  reliability: {
    name: 'Reliability', personality: 'The Anchor', color: '#3b82f6',
    blurb: 'Shows up, keeps their word, and finishes on the date they gave.',
    strength: 'People plan around you because you do what you said, when you said.',
    grow: 'Give dates with a little room in them, and send a short update the moment one slips.',
  },
  honesty: {
    name: 'Honesty', personality: 'The Straight Shooter', color: '#10b981',
    blurb: 'Tells clients the truth, mistakes included, and bills what was done.',
    strength: 'Clients trust your word and your bill, so they come back and send friends.',
    grow: 'When something goes wrong, tell the client first, with what you’ll do about it.',
  },
  safety: {
    name: 'Safety', personality: 'The Guardian', color: '#ef4444',
    blurb: 'Stops work when it isn’t safe and leaves every site better than they found it.',
    strength: 'Crews go home in one piece when you’re on the job, and the site stays clean.',
    grow: 'Start each day with a two-minute look for hazards, and make it normal to say stop.',
  },
  teamwork: {
    name: 'Teamwork', personality: 'The Mentor', color: '#a855f7',
    blurb: 'Teaches what they know and treats every trade on the site with respect.',
    strength: 'New people learn fast around you, and other trades like working next to you.',
    grow: 'Pick one newer person each month and show them one thing you know well.',
  },
  growth: {
    name: 'Growth', personality: 'The Learner', color: '#14b8a6',
    blurb: 'Always picking up a new skill and asking how to do it better.',
    strength: 'Your work keeps getting better, and you are ready when the job changes.',
    grow: 'After each job, ask one person what you could do better and write it down.',
  },
}

export interface WorkStatement { text: string; trait: WorkTrait; /** Agreeing counts against the trait */ reverse?: boolean }

export const WORK_STATEMENTS: WorkStatement[] = [
  { text: 'I redo a job if it isn’t right, even when nobody would notice.', trait: 'craft' },
  { text: 'I show up when I said I would.', trait: 'reliability' },
  { text: 'I tell the client about a mistake before they find it.', trait: 'honesty' },
  { text: 'I stop work when something is unsafe, even if it slows us down.', trait: 'safety' },
  { text: 'I teach newer people what I know.', trait: 'teamwork' },
  { text: 'I learn a new skill or method every year.', trait: 'growth' },
  { text: 'When I’m behind, I cut corners I wouldn’t want the client to see.', trait: 'craft', reverse: true },
  { text: 'I leave people waiting without letting them know.', trait: 'reliability', reverse: true },
  { text: 'I say a job is done when it isn’t quite.', trait: 'honesty', reverse: true },
  { text: 'I skip safety gear on quick jobs.', trait: 'safety', reverse: true },
  { text: 'I’d rather do it myself than explain it to someone.', trait: 'teamwork', reverse: true },
  { text: 'I keep doing things the way I always have, even when there’s a better way.', trait: 'growth', reverse: true },
  { text: 'I check my work against the plan before I call it done.', trait: 'craft' },
  { text: 'I finish what I start by the date I gave.', trait: 'reliability' },
  { text: 'The hours and materials I bill match what I actually used.', trait: 'honesty' },
  { text: 'I clean up and leave the site safe for the next person.', trait: 'safety' },
  { text: 'I treat every trade and every person on the job with respect.', trait: 'teamwork' },
  { text: 'I ask for feedback on my work and use it.', trait: 'growth' },
]

export interface WorkSurveyResult {
  /** Average of all answers (reversed ones turned around), 1.0–5.0, one decimal */
  rating: number
  personality: string
  blurb: string
  /** Strongest trait, or null for The All-Rounder */
  lead: WorkTrait | null
  /** All six, strongest first, 0–100 */
  traits: { trait: WorkTrait; name: string; score: number; color: string }[]
  takenAt: string | null
}

/** answers[i] is 1–5 for statement i. Null if incomplete or invalid. */
export function validWorkAnswers(answers: unknown): answers is number[] {
  return Array.isArray(answers) && answers.length === WORK_STATEMENTS.length && answers.every((x) => Number.isInteger(x) && x >= 1 && x <= 5)
}

export function scoreWorkSurvey(answers: unknown, takenAt: string | null = null): WorkSurveyResult | null {
  if (!validWorkAnswers(answers)) return null
  const points = answers.map((v, i) => (WORK_STATEMENTS[i].reverse ? 6 - v : v))
  const sums: Record<WorkTrait, number[]> = { craft: [], reliability: [], honesty: [], safety: [], teamwork: [], growth: [] }
  points.forEach((v, i) => sums[WORK_STATEMENTS[i].trait].push(v))
  const order = Object.keys(WORK_TRAITS) as WorkTrait[]
  const traits = order
    .map((t) => {
      const avg = sums[t].reduce((x, y) => x + y, 0) / sums[t].length
      return { trait: t, name: WORK_TRAITS[t].name, score: Math.round(((avg - 1) / 4) * 100), color: WORK_TRAITS[t].color }
    })
    .sort((x, y) => y.score - x.score || order.indexOf(x.trait) - order.indexOf(y.trait))
  const rating = Math.round((points.reduce((x, y) => x + y, 0) / points.length) * 10) / 10
  const even = traits[0].score - traits[traits.length - 1].score <= 10 && rating >= 4.3
  const lead = even ? null : traits[0].trait
  return {
    rating,
    personality: lead ? WORK_TRAITS[lead].personality : 'The All-Rounder',
    blurb: lead ? WORK_TRAITS[lead].blurb : 'Strong across the board: quality, reliability, honesty, safety, teamwork and growth.',
    lead,
    traits,
    takenAt,
  }
}

/** Read what's saved on a career profile: { answers, takenAt } */
export function savedWorkSurvey(json: unknown): WorkSurveyResult | null {
  if (!json || typeof json !== 'object') return null
  const j = json as { answers?: unknown; takenAt?: unknown }
  return scoreWorkSurvey(j.answers, typeof j.takenAt === 'string' ? j.takenAt : null)
}
