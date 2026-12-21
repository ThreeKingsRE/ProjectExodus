// The Projxodus archetype survey: ten everyday questions, four answers each.
// Every answer leans toward one of the 10 commandments (2 points) and touches a
// second one (1 point). The highest total is the member's archetype; ties go to
// the commandment picked first-choice more often, then to the lower number.
// Each commandment is the first-choice lean of exactly four answers, so all ten
// can be reached. No Node imports: the page and the API both use it.

import { COMMANDMENTS, COMMANDMENT_LIST, type CommandmentSlug } from './commandments'

export interface SurveyAnswer { text: string; lean: CommandmentSlug; touch: CommandmentSlug }
export interface SurveyQuestion { q: string; topic: string; answers: [SurveyAnswer, SurveyAnswer, SurveyAnswer, SurveyAnswer] }

const a = (text: string, lean: CommandmentSlug, touch: CommandmentSlug): SurveyAnswer => ({ text, lean, touch })

export const ARCHETYPE_QUESTIONS: SurveyQuestion[] = [
  { q: 'A vacant lot sits empty on your street. What do you want to do first?', topic: 'Your street', answers: [
    a('Plant it and protect the soil and trees', 'stewardship', 'biodiversity'),
    a('Ask the neighbors what they need there', 'loyalty', 'equity'),
    a('Find out who owns it and why it sits empty', 'transparency', 'integrity'),
    a('Make it a quiet garden people can rest in', 'rest', 'sanctity'),
  ] },
  { q: 'On a team project, you are the one who…', topic: 'Teamwork', answers: [
    a('makes sure everyone gets credit and a fair share', 'equity', 'loyalty'),
    a('keeps the notes and shares every number', 'transparency', 'integrity'),
    a('brings in people with different skills', 'biodiversity', 'equity'),
    a('keeps the work at a pace that lasts', 'rest', 'sustainability'),
  ] },
  { q: 'When you build something, what matters most?', topic: 'Building', answers: [
    a('It lasts and needs little to keep running', 'sustainability', 'stewardship'),
    a('It honors how things were done before, made better', 'legacy', 'integrity'),
    a('It keeps people safe and healthy', 'sanctity', 'stewardship'),
    a('It mixes uses and people instead of one thing', 'biodiversity', 'loyalty'),
  ] },
  { q: 'A company says its product is green. You…', topic: 'Green claims', answers: [
    a('check whether they actually live it', 'integrity', 'transparency'),
    a('ask to see their real numbers', 'transparency', 'equity'),
    a('ask who gets left out if it costs more', 'equity', 'sanctity'),
    a('ask who pays the cost: workers, land or neighbors', 'sanctity', 'stewardship'),
  ] },
  { q: 'Which saying fits you best?', topic: 'Your motto', answers: [
    a('Leave it better than you found it.', 'stewardship', 'legacy'),
    a('Enough is plenty.', 'sustainability', 'rest'),
    a('Say what you do, do what you say.', 'integrity', 'loyalty'),
    a('We go further together.', 'loyalty', 'biodiversity'),
  ] },
  { q: 'A craft your grandparents knew is fading out. You…', topic: 'Tradition', answers: [
    a('learn it and teach it forward', 'legacy', 'loyalty'),
    a('mix it with ideas from other places and cultures', 'biodiversity', 'legacy'),
    a('write it down so anyone can use it', 'transparency', 'legacy'),
    a('protect the land and places it came from', 'stewardship', 'sanctity'),
  ] },
  { q: 'Your week is packed. What time do you protect?', topic: 'Your time', answers: [
    a('Time to rest and reset', 'rest', 'sanctity'),
    a('Time with your community', 'loyalty', 'rest'),
    a('Time outdoors', 'stewardship', 'biodiversity'),
    a('Time on the long-term project', 'legacy', 'sustainability'),
  ] },
  { q: 'A neighbor can’t afford a repair. You…', topic: 'Neighbors', answers: [
    a('organize a fair way for everyone to chip in', 'equity', 'loyalty'),
    a('show up with your tools and help', 'loyalty', 'integrity'),
    a('make sure they’re safe in the meantime', 'sanctity', 'equity'),
    a('fix it with what’s on hand, nothing wasted', 'sustainability', 'stewardship'),
  ] },
  { q: 'What bothers you most?', topic: 'Pet peeves', answers: [
    a('Waste', 'sustainability', 'stewardship'),
    a('Saying one thing and doing another', 'integrity', 'transparency'),
    a('People treated as disposable', 'sanctity', 'equity'),
    a('A culture of burnout', 'rest', 'sanctity'),
  ] },
  { q: 'In 50 years, what do you want people to say about your work?', topic: 'Legacy', answers: [
    a('It’s still standing.', 'legacy', 'sustainability'),
    a('It was fair to everyone.', 'equity', 'integrity'),
    a('It was honest all the way through.', 'integrity', 'transparency'),
    a('It brought life back.', 'biodiversity', 'stewardship'),
  ] },
]

export interface ArchetypeResult {
  archetype: CommandmentSlug
  /** All ten, highest first, with points and a 0–100 share of the top score */
  ranked: { slug: CommandmentSlug; points: number; share: number }[]
}

/** answers[i] is the index (0–3) picked for question i. Null if incomplete or invalid. */
export function scoreArchetype(answers: unknown): ArchetypeResult | null {
  if (!Array.isArray(answers) || answers.length !== ARCHETYPE_QUESTIONS.length) return null
  if (!answers.every((x) => Number.isInteger(x) && x >= 0 && x <= 3)) return null
  const points = Object.fromEntries(COMMANDMENT_LIST.map((c) => [c.id, 0])) as Record<CommandmentSlug, number>
  const firsts = { ...points }
  answers.forEach((pick: number, i) => {
    const ans = ARCHETYPE_QUESTIONS[i].answers[pick]
    points[ans.lean] += 2
    firsts[ans.lean] += 1
    points[ans.touch] += 1
  })
  const order = COMMANDMENT_LIST.map((c) => c.id).sort((x, y) =>
    points[y] - points[x] || firsts[y] - firsts[x] || COMMANDMENTS[x].number - COMMANDMENTS[y].number)
  const top = points[order[0]] || 1
  return { archetype: order[0], ranked: order.map((slug) => ({ slug, points: points[slug], share: Math.round((points[slug] / top) * 100) })) }
}
