// My Career work survey: a self-assessment of work ethic and quality. Twelve
// statements, each answered Rarely (1) to Always (5). Two statements per trait;
// a trait's score is the average of its two, shown out of 100. The overall
// rating is the average of all twelve, out of 5. The career personality comes
// from the strongest trait (an even, high profile is "The All-Rounder").
// Everything here is self-reported and is labeled that way wherever it shows.
// No Node imports.

export const WORK_SCALE = ['Rarely', 'Sometimes', 'Often', 'Usually', 'Always'] as const

export type WorkTrait = 'craft' | 'reliability' | 'honesty' | 'safety' | 'teamwork' | 'growth'

export const WORK_TRAITS: Record<WorkTrait, { name: string; personality: string; blurb: string; color: string }> = {
  craft: { name: 'Craftsmanship', personality: 'The Craftsman', blurb: 'Takes pride in getting it right, down to the details nobody else checks.', color: '#f59e0b' },
  reliability: { name: 'Reliability', personality: 'The Anchor', blurb: 'Shows up, keeps their word, and finishes on the date they gave.', color: '#3b82f6' },
  honesty: { name: 'Honesty', personality: 'The Straight Shooter', blurb: 'Tells clients the truth, mistakes included, and bills what was done.', color: '#10b981' },
  safety: { name: 'Safety', personality: 'The Guardian', blurb: 'Stops work when it isn’t safe and leaves every site better than they found it.', color: '#ef4444' },
  teamwork: { name: 'Teamwork', personality: 'The Mentor', blurb: 'Teaches what they know and treats every trade on the site with respect.', color: '#a855f7' },
  growth: { name: 'Growth', personality: 'The Learner', blurb: 'Always picking up a new skill and asking how to do it better.', color: '#14b8a6' },
}

export const WORK_STATEMENTS: { text: string; trait: WorkTrait }[] = [
  { text: 'I redo a job if it isn’t right, even when nobody would notice.', trait: 'craft' },
  { text: 'I check my work against the plan before I call it done.', trait: 'craft' },
  { text: 'I show up when I said I would.', trait: 'reliability' },
  { text: 'I finish what I start by the date I gave.', trait: 'reliability' },
  { text: 'I tell the client about a mistake before they find it.', trait: 'honesty' },
  { text: 'The hours and materials I bill match what I actually used.', trait: 'honesty' },
  { text: 'I stop work when something is unsafe, even if it slows us down.', trait: 'safety' },
  { text: 'I clean up and leave the site safe for the next person.', trait: 'safety' },
  { text: 'I teach newer people what I know.', trait: 'teamwork' },
  { text: 'I treat every trade and every person on the job with respect.', trait: 'teamwork' },
  { text: 'I learn a new skill or method every year.', trait: 'growth' },
  { text: 'I ask for feedback on my work and use it.', trait: 'growth' },
]

export interface WorkSurveyResult {
  /** Average of all answers, 1.0–5.0, one decimal */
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
  const sums: Record<WorkTrait, number[]> = { craft: [], reliability: [], honesty: [], safety: [], teamwork: [], growth: [] }
  answers.forEach((v, i) => sums[WORK_STATEMENTS[i].trait].push(v))
  const order = Object.keys(WORK_TRAITS) as WorkTrait[]
  const traits = order
    .map((t) => {
      const avg = sums[t].reduce((x, y) => x + y, 0) / sums[t].length
      return { trait: t, name: WORK_TRAITS[t].name, score: Math.round(((avg - 1) / 4) * 100), color: WORK_TRAITS[t].color }
    })
    .sort((x, y) => y.score - x.score || order.indexOf(x.trait) - order.indexOf(y.trait))
  const rating = Math.round((answers.reduce((x, y) => x + y, 0) / answers.length) * 10) / 10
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
