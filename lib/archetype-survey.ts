// The Projxodus archetype survey: ten real situations on your own block and in
// your community, four ways to respond to each. It measures two things.
//
// 1. Your archetype. Every answer leans toward one of the 10 commandments
//    (2 points) and touches a second one (1 point). The highest total is the
//    archetype; ties go to the commandment picked as the main lean more often,
//    then to the lower number. Each commandment is the main lean of exactly
//    four answers, so all ten can be reached.
//
// 2. Your Exodologist rating, 0–100. Every answer is also an exit from the
//    situation, and some exits are more ethical than others: 3 points for one
//    that works with the people affected and fixes the cause, 2 for a good step
//    that stops short, 1 for a small or one-sided fix, 0 for one that walks away
//    or makes it worse. Each question has one answer of each kind, and each
//    commandment has one of each across its four answers, so the rating doesn't
//    favour any archetype. The rating is your points out of 30, as a percent.
//    It's meant to rise as people learn, so they can retake it.
//
// No Node imports: the page and the API both use it.

import { COMMANDMENTS, COMMANDMENT_LIST, type CommandmentSlug } from './commandments'

/** quality: how ethical an exit this is, 0–3 (see above) */
export interface SurveyAnswer { text: string; lean: CommandmentSlug; touch: CommandmentSlug; quality: 0 | 1 | 2 | 3 }
export interface SurveyQuestion {
  q: string
  topic: string
  answers: [SurveyAnswer, SurveyAnswer, SurveyAnswer, SurveyAnswer]
  /** Why the strongest answer is the strongest, shown after the result */
  lesson: string
}

const a = (text: string, lean: CommandmentSlug, touch: CommandmentSlug, quality: 0 | 1 | 2 | 3): SurveyAnswer => ({ text, lean, touch, quality })

export const ARCHETYPE_QUESTIONS: SurveyQuestion[] = [
  {
    q: 'An empty lot on your block has sat fenced off and full of trash for three years. What do you do first?', topic: 'Your block',
    answers: [
      a('Look up who owns it in the city records and share it with the block', 'transparency', 'integrity', 2),
      a('Leave it alone. It isn’t yours, and at least it’s quiet', 'rest', 'sanctity', 0),
      a('Knock on doors, find out what neighbors want there, then go to the owner together', 'loyalty', 'equity', 3),
      a('Toss wildflower seeds over the fence and let nature take it back', 'biodiversity', 'stewardship', 1),
    ],
    lesson: 'A lot changes when the people who live around it ask together. Knowing the owner helps, but a block that agrees on what it wants is hard to ignore.',
  },
  {
    q: 'Your landlord is raising rent 30% next spring. The older neighbor next door can’t pay it.', topic: 'Rent',
    answers: [
      a('Help them find a place they can afford nearby, so they keep their doctor and friends', 'sanctity', 'loyalty', 2),
      a('Get the tenants together, learn what the law allows, and meet the landlord as a group', 'equity', 'transparency', 3),
      a('Start looking for your own next place. You can’t fix everyone’s rent', 'sustainability', 'rest', 0),
      a('Tell the landlord to their face that it’s wrong, then pay it yourself', 'integrity', 'transparency', 1),
    ],
    lesson: 'One tenant is easy to raise; a building that knows its rights and speaks together changes the deal for everyone, including the neighbor who can’t afford it.',
  },
  {
    q: 'The creek behind the houses smells after every rain, and kids play in it.', topic: 'Water',
    answers: [
      a('Post about it online to call out the city, then let them handle it', 'integrity', 'transparency', 0),
      a('Organize a cleanup and plant along the banks to slow the runoff', 'stewardship', 'biodiversity', 2),
      a('Get the water tested, share the results with every family and the city, and keep following up', 'transparency', 'sanctity', 3),
      a('Tell the families to keep their kids out of it', 'sanctity', 'loyalty', 1),
    ],
    lesson: 'Facts everyone can see, kept in front of the people who can fix the cause, protect the kids for good. A cleanup helps, and a warning helps today, but the source keeps running.',
  },
  {
    q: 'The family-run corner store says it will close this year. The chain store across town is cheaper.', topic: 'Local shops',
    answers: [
      a('Shop there on purpose and get your neighbors to, even if it costs a bit more', 'loyalty', 'sustainability', 2),
      a('Let it go. Cheaper food at the chain helps families on tight budgets', 'equity', 'sustainability', 0),
      a('Help the owners change what they sell to fit the block now: fresh food, a pickup spot, local makers', 'biodiversity', 'loyalty', 3),
      a('Buy their leftover shelves and freezers so nothing goes to waste', 'sustainability', 'stewardship', 1),
    ],
    lesson: 'Loyal shoppers buy time; a store that changes to meet what the block needs now can stay. Losing it also means a longer, costlier trip for the families with the least.',
  },
  {
    q: 'A developer wants to tear down the old brick building on Main Street for luxury condos.', topic: 'Development',
    answers: [
      a('Ask the city for the plans and post them so everyone can see', 'transparency', 'integrity', 1),
      a('Push to keep the building and fill it with homes and shops people here can afford', 'legacy', 'equity', 3),
      a('Back the developer. They grew up here, and you don’t want to make enemies', 'loyalty', 'rest', 0),
      a('Ask that part of the new homes be kept affordable for people who live here now', 'equity', 'sanctity', 2),
    ],
    lesson: 'Reusing a sound building keeps its history and its embodied carbon, and filling it for the people already here keeps the block theirs. Affordable units in new condos help, but fewer people benefit.',
  },
  {
    q: 'A winter storm knocks out power on your street for two days.', topic: 'Emergencies',
    answers: [
      a('Make your place a warm spot where anyone can come sit, rest and charge a phone', 'rest', 'loyalty', 2),
      a('Check on every older or sick neighbor in person, and get anyone in danger somewhere warm', 'sanctity', 'loyalty', 3),
      a('Run your generator for your own house and keep your doors locked', 'stewardship', 'sustainability', 0),
      a('Post in the neighborhood group to see if anyone needs anything', 'loyalty', 'transparency', 1),
    ],
    lesson: 'The people most at risk in a storm are often the ones who can’t see a post or walk to a warm spot. Going door to door finds them.',
  },
  {
    q: 'The restaurant on the corner throws out trays of good food every night.', topic: 'Food',
    answers: [
      a('Snap photos of the dumpster and post them to shame the owner', 'transparency', 'integrity', 0),
      a('Set up a nightly pickup with the owner and a shelter, so the food feeds people', 'sustainability', 'equity', 3),
      a('Ask them to hand it out to whoever is around at closing', 'equity', 'sanctity', 1),
      a('Start a compost spot on the block for the scraps that can’t be eaten', 'biodiversity', 'stewardship', 2),
    ],
    lesson: 'Working with the owner turns waste into meals every night, for the people who need them most. Shaming them usually ends with a locked dumpster.',
  },
  {
    q: 'A neighbor’s contractor offers 20% off a new porch if they skip the permit and inspection.', topic: 'Building right',
    answers: [
      a('Say nothing. It’s their porch and their money', 'sanctity', 'rest', 0),
      a('Tell your neighbor plainly what could go wrong without an inspection, and help them find an honest builder', 'integrity', 'transparency', 3),
      a('Offer to look it over yourself so at least someone checks it', 'stewardship', 'loyalty', 1),
      a('Show them how the old porches on the street were built to last, and help them do it right', 'legacy', 'stewardship', 2),
    ],
    lesson: 'A porch that fails hurts whoever is standing on it, often a guest or the next family. An honest word and an honest builder protect them.',
  },
  {
    q: 'You’ve run the community garden almost alone for a year, and you’re worn out.', topic: 'Burnout',
    answers: [
      a('Take a real break, and set up a schedule so the work is shared before you come back', 'rest', 'loyalty', 3),
      a('Keep doing it all yourself. New people would do things their own way', 'biodiversity', 'legacy', 0),
      a('Cut the garden down to what a few people can really keep up', 'sustainability', 'stewardship', 2),
      a('Write down everything you know so someone can take over if you quit', 'legacy', 'transparency', 1),
    ],
    lesson: 'A project that runs on one tired person ends when they do. Resting and sharing the work is how the garden outlives the season.',
  },
  {
    q: 'The old school in your neighborhood is closing, and the city plans to tear it down.', topic: 'Legacy',
    answers: [
      a('Save a few bricks and the old sign as keepsakes before it goes', 'legacy', 'rest', 0),
      a('Organize neighbors to push for reusing it: a community center, homes or a clinic', 'stewardship', 'loyalty', 3),
      a('Ask the city to show why reuse isn’t possible, and hold them to what they promised', 'integrity', 'transparency', 2),
      a('Ask that the grounds become a quiet park when it’s gone', 'rest', 'biodiversity', 1),
    ],
    lesson: 'A neighborhood that shows up with a plan for the building has the best chance of keeping it, and what it could become for the people around it.',
  },
]

export const EXODOLOGY_MAX = ARCHETYPE_QUESTIONS.length * 3

/** Words for an Exodologist rating out of 100 */
export function exodologyLevel(rating: number): { name: string; next: string | null } {
  if (rating >= 90) return { name: 'Exodologist', next: null }
  if (rating >= 75) return { name: 'Community builder', next: 'Exodologist at 90' }
  if (rating >= 55) return { name: 'Good neighbor', next: 'Community builder at 75' }
  return { name: 'Getting started', next: 'Good neighbor at 55' }
}

export interface ArchetypeResult {
  archetype: CommandmentSlug
  /** All ten, highest first, with points and a 0–100 share of the top score */
  ranked: { slug: CommandmentSlug; points: number; share: number }[]
  /** Exodologist rating: how ethical the chosen exits were, 0–100 */
  exodology: { points: number; max: number; rating: number; level: string; next: string | null }
}

/** answers[i] is the index (0–3) picked for question i. Null if incomplete or invalid. */
export function scoreArchetype(answers: unknown): ArchetypeResult | null {
  if (!Array.isArray(answers) || answers.length !== ARCHETYPE_QUESTIONS.length) return null
  if (!answers.every((x) => Number.isInteger(x) && x >= 0 && x <= 3)) return null
  const points = Object.fromEntries(COMMANDMENT_LIST.map((c) => [c.id, 0])) as Record<CommandmentSlug, number>
  const firsts = { ...points }
  let quality = 0
  answers.forEach((pick: number, i) => {
    const ans = ARCHETYPE_QUESTIONS[i].answers[pick]
    points[ans.lean] += 2
    firsts[ans.lean] += 1
    points[ans.touch] += 1
    quality += ans.quality
  })
  const order = COMMANDMENT_LIST.map((c) => c.id).sort((x, y) =>
    points[y] - points[x] || firsts[y] - firsts[x] || COMMANDMENTS[x].number - COMMANDMENTS[y].number)
  const top = points[order[0]] || 1
  const rating = Math.round((quality / EXODOLOGY_MAX) * 100)
  const level = exodologyLevel(rating)
  return {
    archetype: order[0],
    ranked: order.map((slug) => ({ slug, points: points[slug], share: Math.round((points[slug] / top) * 100) })),
    exodology: { points: quality, max: EXODOLOGY_MAX, rating, level: level.name, next: level.next },
  }
}
