// My Career integrity survey: how a person works when nobody is watching and
// when doing right costs them something. Eighteen statements in six categories
// (craft, reliability, honesty, safety, teamwork, growth), each answered Rarely (1)
// to Always (5). Every category has three statements, one of them worded the
// other way round (agreeing with it counts against the category), so a careful
// read matters.
//
// Each category gets an integrity rating out of 5: the average of its three
// answers, with the reversed one turned around (6 − answer), to one decimal.
// The overall integrity rating is the average of all eighteen, out of 5.
// Everything here is self-reported and is labeled that way wherever it shows.
// No Node imports.

export const WORK_SCALE = ['Rarely', 'Sometimes', 'Often', 'Usually', 'Always'] as const

export type WorkTrait = 'craft' | 'reliability' | 'honesty' | 'safety' | 'teamwork' | 'growth'

export interface WorkTraitInfo {
  name: string
  /** What integrity means in this category, in one line */
  means: string
  /** Name for someone whose integrity shows most here */
  personality: string
  color: string
  /** What it looks like when this is strong */
  strength: string
  /** One practical way to raise it */
  grow: string
}

export const WORK_TRAITS: Record<WorkTrait, WorkTraitInfo> = {
  craft: {
    name: 'Craft', personality: 'The Craftsman', color: '#f59e0b',
    means: 'Doing it right when nobody would ever know the difference.',
    strength: 'Your work holds up behind the wall and under the floor, not just where people look.',
    grow: 'Before you call a job done, check the part nobody will see as if the client were standing there.',
  },
  reliability: {
    name: 'Reliability', personality: 'The Anchor', color: '#3b82f6',
    means: 'Keeping your word when a better offer or an easier day comes along.',
    strength: 'People plan around you because you keep your word, even when it costs you.',
    grow: 'Give dates with a little room in them, and tell people the moment one slips.',
  },
  honesty: {
    name: 'Honesty', personality: 'The Straight Shooter', color: '#10b981',
    means: 'Telling the truth about mistakes, money and progress, even when it hurts.',
    strength: 'Clients trust your word and your bill, so they come back and send friends.',
    grow: 'When something goes wrong, tell the client first, along with what you’ll do about it.',
  },
  safety: {
    name: 'Safety', personality: 'The Guardian', color: '#ef4444',
    means: 'Keeping people safe when it slows you down and nobody is checking.',
    strength: 'Crews go home in one piece when you’re on the job, inspector or not.',
    grow: 'Start each day with a two-minute look for hazards, and make it normal to say stop.',
  },
  teamwork: {
    name: 'Teamwork', personality: 'The Mentor', color: '#a855f7',
    means: 'Giving credit, owning your part and treating everyone on the job the same.',
    strength: 'People want to work next to you because you’re fair with credit and blame.',
    grow: 'When something goes wrong, name your own part first, then talk about the fix.',
  },
  growth: {
    name: 'Growth', personality: 'The Learner', color: '#14b8a6',
    means: 'Being honest about what you don’t know yet, and doing something about it.',
    strength: 'You know your limits and keep pushing them, so clients get your best work.',
    grow: 'After each job, ask one person what you could do better and write it down.',
  },
}

export interface WorkStatement { text: string; trait: WorkTrait; /** Agreeing counts against the category */ reverse?: boolean }

/** Mixed so the categories take turns: the first six, then the reversed six, then the last six */
export const WORK_STATEMENTS: WorkStatement[] = [
  { text: 'I redo a job if it isn’t right, even when nobody would notice.', trait: 'craft' },
  { text: 'I keep a date I promised, even when a better-paying job comes up.', trait: 'reliability' },
  { text: 'I tell the client about a mistake before they find it, even if it costs me.', trait: 'honesty' },
  { text: 'I stop work when something is unsafe, even if it slows us down or costs me money.', trait: 'safety' },
  { text: 'I give credit to the person who did the work, even when I could take it myself.', trait: 'teamwork' },
  { text: 'I tell a client when a job is beyond my skills, instead of guessing my way through it.', trait: 'growth' },
  { text: 'When I’m behind, I cut corners I wouldn’t want the client to see.', trait: 'craft', reverse: true },
  { text: 'I take on more than I can finish and let the client find out late.', trait: 'reliability', reverse: true },
  { text: 'I say a job is done when it isn’t quite.', trait: 'honesty', reverse: true },
  { text: 'I skip a safety step on a quick job when nobody’s looking.', trait: 'safety', reverse: true },
  { text: 'I let someone else take the blame when a problem was partly mine.', trait: 'teamwork', reverse: true },
  { text: 'I keep doing it the way I always have, even after I learn there’s a better way.', trait: 'growth', reverse: true },
  { text: 'I do the work that gets covered up as carefully as the work people will see.', trait: 'craft' },
  { text: 'When I can’t make it, I tell people before they have to chase me.', trait: 'reliability' },
  { text: 'The hours and materials I bill match what I actually used, even when nobody would check.', trait: 'honesty' },
  { text: 'I follow the safety rules when no boss or inspector is around.', trait: 'safety' },
  { text: 'I treat the newest helper with the same respect as the client.', trait: 'teamwork' },
  { text: 'I ask for honest feedback on my work and change how I work because of it.', trait: 'growth' },
]

/** Words for a rating out of 5 */
export function integrityLevel(rating: number): string {
  if (rating >= 4.5) return 'Rock solid'
  if (rating >= 3.8) return 'Strong'
  if (rating >= 3) return 'Mixed'
  return 'Needs work'
}

export interface WorkSurveyResult {
  /** Overall integrity rating: the average of all answers (reversed ones turned around), 1.0–5.0, one decimal */
  rating: number
  /** Words for the overall rating */
  level: string
  /** Where their integrity shows most, e.g. "The Craftsman"; "The All-Rounder" if all six are close and high */
  personality: string
  blurb: string
  /** Strongest category, or null for The All-Rounder */
  lead: WorkTrait | null
  /** All six, strongest first: integrity rating out of 5, the same as 0–100 for bars, and words */
  traits: { trait: WorkTrait; name: string; rating: number; score: number; level: string; color: string }[]
  takenAt: string | null
}

/** answers[i] is 1–5 for statement i. Null if incomplete or invalid. */
export function validWorkAnswers(answers: unknown): answers is number[] {
  return Array.isArray(answers) && answers.length === WORK_STATEMENTS.length && answers.every((x) => Number.isInteger(x) && x >= 1 && x <= 5)
}

const oneDecimal = (n: number) => Math.round(n * 10) / 10

export function scoreWorkSurvey(answers: unknown, takenAt: string | null = null): WorkSurveyResult | null {
  if (!validWorkAnswers(answers)) return null
  const points = answers.map((v, i) => (WORK_STATEMENTS[i].reverse ? 6 - v : v))
  const sums: Record<WorkTrait, number[]> = { craft: [], reliability: [], honesty: [], safety: [], teamwork: [], growth: [] }
  points.forEach((v, i) => sums[WORK_STATEMENTS[i].trait].push(v))
  const order = Object.keys(WORK_TRAITS) as WorkTrait[]
  const traits = order
    .map((t) => {
      const avg = sums[t].reduce((x, y) => x + y, 0) / sums[t].length
      const rating = oneDecimal(avg)
      return { trait: t, name: WORK_TRAITS[t].name, rating, score: Math.round(((avg - 1) / 4) * 100), level: integrityLevel(rating), color: WORK_TRAITS[t].color }
    })
    .sort((x, y) => y.score - x.score || order.indexOf(x.trait) - order.indexOf(y.trait))
  const rating = oneDecimal(points.reduce((x, y) => x + y, 0) / points.length)
  const even = traits[0].score - traits[traits.length - 1].score <= 10 && rating >= 4.3
  const lead = even ? null : traits[0].trait
  return {
    rating,
    level: integrityLevel(rating),
    personality: lead ? WORK_TRAITS[lead].personality : 'The All-Rounder',
    blurb: lead ? `Integrity shows most in ${WORK_TRAITS[lead].name.toLowerCase()}: ${WORK_TRAITS[lead].means.charAt(0).toLowerCase()}${WORK_TRAITS[lead].means.slice(1)}` : 'Integrity shows evenly across all six: craft, reliability, honesty, safety, teamwork and growth.',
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
