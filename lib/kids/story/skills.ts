/**
 * Thinking superpowers: life skills the Willow Bend friends pick up inside their stories, so kids
 * learn them without a separate lesson (Stef, Dec 25 and 26). Each one matches a chapter of the
 * main site's Life Skills book (data/modules/life-skills), where older readers learn it in full.
 */
export type SkillId =
  | 'noticing-thinking' // metacognition
  | 'brain-traps' // cognitive biases
  | 'choosing-well' // decision-making
  | 'starting-small' // procrastination
  | 'practice-grows' // neuroplasticity and habits
  | 'genes-and-habits' // epigenetics (Trailblazers only)
  | 'money-smarts' // financial literacy
  | 'map-thinking' // geography and how places shape choices
  | 'idea-making' // where ideas come from
  | 'look-back-plan' // reflection and planning

export const SKILLS: Record<SkillId, { name: string; emoji: string; kid: string; module: string }> = {
  'noticing-thinking': { name: 'Noticing my thinking', emoji: '🔍', kid: 'Stop and notice what your brain is telling you, then ask if it is right.', module: 'metacognition' },
  'brain-traps': { name: 'Spotting brain traps', emoji: '🪤', kid: 'Brains take shortcuts. Spotting them helps you think again.', module: 'cognitive-bias' },
  'choosing-well': { name: 'Choosing well', emoji: '🧭', kid: 'Think of more than one choice, and what each one would lead to.', module: 'decision-making' },
  'starting-small': { name: 'Starting small', emoji: '🐢', kid: 'When a job feels big, do one tiny first step.', module: 'procrastination' },
  'practice-grows': { name: 'Practice grows my brain', emoji: '🌱', kid: 'Each time you practice, your brain gets better at it.', module: 'neuroplasticity-habits' },
  'genes-and-habits': { name: 'Genes and habits', emoji: '🧬', kid: 'What you are born with matters, and so does what you do every day.', module: 'epigenetics' },
  'money-smarts': { name: 'Money smarts', emoji: '🪙', kid: 'Know what things cost, save some, and plan before you spend.', module: 'financial-literacy' },
  'map-thinking': { name: 'Map thinking', emoji: '🗺️', kid: 'Where a place is helps explain how people live there.', module: 'geography-and-power' },
  'idea-making': { name: 'Making ideas', emoji: '💡', kid: 'Good ideas often come after you learn a lot, then take a break.', module: 'where-ideas-come-from' },
  'look-back-plan': { name: 'Look back, plan ahead', emoji: '📓', kid: 'Look at where you are, where you want to go, and one next step.', module: 'where-am-i' },
}
