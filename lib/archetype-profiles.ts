// What each archetype means in practice: the "insides" shown on the survey result,
// the Digital ID and the career profile. One entry per commandment.

import type { CommandmentSlug } from './commandments'

export interface ArchetypeProfile {
  /** One line, in the second person */
  motto: string
  /** How this archetype tends to show up on a job or a project */
  atWork: string
  strengths: [string, string, string]
  growth: [string, string]
  /** How they work with other people */
  withOthers: string
  /** The archetype that balances this one well */
  pairsWith: CommandmentSlug
  /** Where this archetype tends to help most on Projxodus */
  onProjxodus: string
}

export const ARCHETYPE_PROFILES: Record<CommandmentSlug, ArchetypeProfile> = {
  stewardship: {
    motto: 'Leave every place better than you found it.',
    atWork: 'You treat the site, the tools and the land as something on loan. You notice runoff, wasted cuts and damaged trees before anyone else does.',
    strengths: ['Protects what can’t speak for itself', 'Plans for the long-term health of a place', 'Takes care of tools, materials and land'],
    growth: ['Can carry too much alone; hand some of it off', 'Can slow a project down guarding every detail'],
    withOthers: 'People trust you with things they care about. You lead by example more than by speeches.',
    pairsWith: 'loyalty',
    onProjxodus: 'Site plans, green space and anything that touches the land around an initiative.',
  },
  biodiversity: {
    motto: 'Strength comes from difference.',
    atWork: 'You pull in people with different trades, backgrounds and ideas, and you mix uses instead of building one thing for one purpose.',
    strengths: ['Brings different people and skills together', 'Spots options others miss', 'Designs for many uses, not one'],
    growth: ['Can open too many options at once; pick a few', 'Can skip the details while chasing the big picture'],
    withOthers: 'You make new people feel welcome and you connect people who should know each other.',
    pairsWith: 'integrity',
    onProjxodus: 'Building teams for an initiative and shaping mixed-use, mixed-income plans.',
  },
  integrity: {
    motto: 'Say what you do, do what you say.',
    atWork: 'Your work matches your word. If you say it’s green, it is; if you promise a date, you keep it or you say why not.',
    strengths: ['Keeps promises and owns mistakes', 'Cuts through greenwashing', 'Earns trust quickly'],
    growth: ['Can be hard on people who fall short; give room to learn', 'Can stall when the perfect option isn’t available'],
    withOthers: 'People come to you for a straight answer. You hold the group to what it said it would do.',
    pairsWith: 'biodiversity',
    onProjxodus: 'Checking claims, holding commitments and reviewing materials and suppliers.',
  },
  rest: {
    motto: 'Rest is where renewal grows.',
    atWork: 'You keep the work at a pace people can keep up. You know tired crews make mistakes and burned-out volunteers don’t come back.',
    strengths: ['Keeps the team healthy for the long haul', 'Plans realistic schedules', 'Makes calm, quiet spaces people love'],
    growth: ['Can hold back when a push is really needed', 'Can be read as slow by people who don’t see the reason'],
    withOthers: 'You notice when someone is running on empty and make room for them.',
    pairsWith: 'legacy',
    onProjxodus: 'Volunteer schedules, shared spaces and wellbeing in housing plans.',
  },
  legacy: {
    motto: 'Carry the past forward while building what’s next.',
    atWork: 'You respect how things were done before and look for the version that lasts. You build for the people who come after you.',
    strengths: ['Learns and passes on old skills', 'Builds things that last for generations', 'Connects history to new ideas'],
    growth: ['Can hold on to “how it’s always been done”', 'Can plan so far ahead that today waits'],
    withOthers: 'You are a natural teacher and the person who remembers why a decision was made.',
    pairsWith: 'rest',
    onProjxodus: 'Exodology lessons, apprenticeships and the history of a place like Riverknoll.',
  },
  sanctity: {
    motto: 'All life is worth protecting.',
    atWork: 'You ask who carries the cost: workers, neighbors, the land. Safety and health come before speed for you.',
    strengths: ['Puts safety and health first', 'Speaks up for people who are left out', 'Sees the full cost of a choice'],
    growth: ['Can take on other people’s problems as your own', 'Can find it hard to accept any risk at all'],
    withOthers: 'People feel safe around you. You are the first to check that everyone is OK.',
    pairsWith: 'sustainability',
    onProjxodus: 'Safety plans, accessibility and making sure plans work for elders and families.',
  },
  loyalty: {
    motto: 'We go further together.',
    atWork: 'You show up for your crew and your neighbors. You build with the people a project is for, not just for them.',
    strengths: ['Shows up when it counts', 'Builds trust in a community', 'Keeps a team together through hard stretches'],
    growth: ['Can say yes to everyone and run out of time', 'Can find it hard to disagree with your own group'],
    withOthers: 'You are the glue. People stay on a project because you are on it.',
    pairsWith: 'stewardship',
    onProjxodus: 'Community outreach, volunteer days and keeping residents part of every decision.',
  },
  equity: {
    motto: 'Everyone gets a fair share.',
    atWork: 'You make sure credit, pay and benefit are shared fairly, and you ask who gets left out when costs go up.',
    strengths: ['Shares credit and pay fairly', 'Designs for people with less', 'Stands up when something is unfair'],
    growth: ['Can turn every choice into a debate about fairness', 'Can overlook what’s practical for what’s right'],
    withOthers: 'You make sure the quiet person gets heard and the new person gets a real chance.',
    pairsWith: 'transparency',
    onProjxodus: 'Rent and cost models, who benefits from an initiative and fair volunteer roles.',
  },
  transparency: {
    motto: 'Sunlight is the best disinfectant.',
    atWork: 'You keep the notes, share the numbers and want everyone to see how decisions are made.',
    strengths: ['Keeps clear records anyone can follow', 'Makes numbers and decisions easy to check', 'Builds trust through openness'],
    growth: ['Can share more than people need right now', 'Can slow things down documenting everything'],
    withOthers: 'People rely on you to know where things stand. You make a group easier to trust from the outside.',
    pairsWith: 'equity',
    onProjxodus: 'Financial models, public updates and the open record of each initiative.',
  },
  sustainability: {
    motto: 'Enough is plenty.',
    atWork: 'You fix before you replace, use what’s on hand and design things that need little to keep running.',
    strengths: ['Wastes nothing', 'Builds for resilience, not excess', 'Finds the simple solution that lasts'],
    growth: ['Can say no to useful upgrades just to save', 'Can expect others to live as lean as you do'],
    withOthers: 'You keep budgets honest and show people they can do more with less.',
    pairsWith: 'sanctity',
    onProjxodus: 'Material lists, reuse plans and keeping building costs low.',
  },
}
