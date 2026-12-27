/**
 * Which Life Skills chapter fits a chapter of another book, so every course points to a thinking
 * tool (Stef, Dec 26: weave the skills into all courses). Picked from the chapter's category.
 */
const RULES: [RegExp, string, string][] = [
  [/POLICY|GOVERN|REGULAT|LAW/, 'decision-making', 'Choosing well on purpose'],
  [/FINANC|ECONOM|MARKET|COOPERAT|BUSINESS|CAREER/, 'financial-literacy', 'How money works'],
  [/FUTURE|MASTERCLASS|DESIGN|INNOVAT|TECHNOLOG|PROJECT/, 'where-ideas-come-from', 'Where ideas come from'],
  [/COMMUNIT|EQUITY|JUSTICE|INDIGENOUS|CULTURE|WATERSHED|LANDSCAPE|TRANSBOUNDARY/, 'geography-and-power', 'Geography and power'],
  [/MONITOR|DATA|MEASURE|TEST|ASSESS|CERTIF/, 'cognitive-bias', 'The shortcuts your mind takes'],
  [/EFFICIEN|CONSERV|HABIT|PREVENT|REDUC|HEALTH|WELLNESS/, 'neuroplasticity-habits', 'How habits form'],
  [/COMPOST|SOIL|SEED|GARDEN|URBAN/, 'procrastination', 'Starting small when a job feels big'],
]

export function lifeSkillFor(topic: string, category: string | undefined): { slug: string; name: string } | null {
  if (topic === 'life-skills') return null
  const cat = (category || '').toUpperCase()
  for (const [re, slug, name] of RULES) if (re.test(cat)) return { slug, name }
  return { slug: 'metacognition', name: 'Watching your own thinking' }
}
