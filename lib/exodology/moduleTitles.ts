// Module titles for every Exodology course, in order, as the course pages show them.
// Copied from app/exodology/paths/[pathId]/page.tsx so the dashboard and other light pages
// can name a module without loading the course page's data. Keep the two in step.

export interface ModuleTitle { id: string; week: number; title: string; subtitle: string }

export const MODULE_TITLES: ModuleTitle[] = [
  { id: "f-m1", week: 1, title: "Introduction to Exodology", subtitle: "Defining the Discipline" },
  { id: "f-m2", week: 1, title: "Exit vs Reform vs Collapse", subtitle: "Understanding the Spectrum" },
  { id: "f-m3", week: 2, title: "Why People Leave Systems", subtitle: "Understanding Exit Motivations" },
  { id: "f-m4", week: 2, title: "Historical and Modern Exoduses", subtitle: "Learning from the Past" },
  { id: "f-m5", week: 3, title: "Food System Failures", subtitle: "Case Study: Agriculture" },
  { id: "f-m6", week: 3, title: "Water System Failures", subtitle: "Case Study: Water Access" },
  { id: "f-m7", week: 4, title: "Energy System Failures", subtitle: "Case Study: Power and Grid" },
  { id: "f-m8", week: 4, title: "Ethics of Exit", subtitle: "Responsibility and Departure" },
  { id: "f-m9", week: 5, title: "Barriers to Exit", subtitle: "Psychological and Cultural Lock in" },
  { id: "f-m10", week: 5, title: "When Not to Exit", subtitle: "Strategic Patience" },
  { id: "f-m11", week: 6, title: "Foundations Synthesis", subtitle: "Integration and Assessment" },
  { id: "a-m1", week: 1, title: "Mapping Dependencies", subtitle: "System Analysis for Exit" },
  { id: "a-m2", week: 1, title: "Decentralized Food Systems", subtitle: "Designing Food Autonomy" },
  { id: "a-m3", week: 2, title: "Water Autonomy", subtitle: "Designing Water Independence" },
  { id: "a-m4", week: 3, title: "Energy Microgrids", subtitle: "Designing Energy Independence" },
  { id: "a-m5", week: 4, title: "Hybrid Systems", subtitle: "Managing Partial Exits" },
  { id: "a-m6", week: 5, title: "Failure Modes", subtitle: "Anticipating and Preventing Failure" },
  { id: "a-m7", week: 6, title: "Measuring Autonomy", subtitle: "Quantifying Independence" },
  { id: "a-m8", week: 7, title: "Community Scale Application", subtitle: "Advising Real Projects" },
  { id: "a-m9", week: 8, title: "Applied Synthesis", subtitle: "Integration and Assessment" },
  { id: "s-m1", week: 1, title: "Exodology at Scale", subtitle: "Regional and National Transitions" },
  { id: "s-m2", week: 2, title: "Policy and Governance", subtitle: "Working Within and Beyond Systems" },
  { id: "s-m3", week: 3, title: "Equity and Justice", subtitle: "Fair Transitions" },
  { id: "s-m4", week: 4, title: "Risk and Backlash", subtitle: "Managing Resistance" },
  { id: "s-m5", week: 5, title: "Mass Transitions", subtitle: "Scaling Without Collapse" },
  { id: "s-m6", week: 6, title: "Exit Compatible Institutions", subtitle: "Designing for Departure" },
  { id: "s-m7", week: 7, title: "Long term Stewardship", subtitle: "Sustaining Transitions" },
  { id: "s-m8", week: 8, title: "Strategic Integration", subtitle: "Connecting All Elements" },
  { id: "s-m9", week: 9, title: "Capstone Preparation", subtitle: "Planning Your Transition Design" },
  { id: "s-m10", week: 10, title: "Capstone Project", subtitle: "Complete Transition Plan" },
  { id: "m-m1", week: 1, title: "Pick the Project", subtitle: "Team, Coach and Weekly Rhythm" },
  { id: "m-m2", week: 2, title: "Learning Plan", subtitle: "Research, Not Advocacy" },
  { id: "m-m3", week: 3, title: "Listening in the Field", subtitle: "Interviews, Surveys and Ethics" },
  { id: "m-m4", week: 5, title: "Working with Evidence", subtitle: "Sources, Claims and Weekly Updates" },
  { id: "m-m5", week: 7, title: "Midpoint Report", subtitle: "What Held Up and What Changed" },
  { id: "m-m6", week: 9, title: "Design with Residents", subtitle: "Design Sessions" },
  { id: "m-m7", week: 11, title: "Stewardship Proposal", subtitle: "Need, People, Design, Budget, Governance, Risks" },
  { id: "m-m8", week: 14, title: "Community Showcase", subtitle: "Present, Write and Publish" },
]

const BY_ID = new Map(MODULE_TITLES.map((m) => [m.id, m]))

/** A module's title by id (f-m1, a-m3 ...), or undefined */
export function moduleTitle(moduleId: string): ModuleTitle | undefined {
  return BY_ID.get(moduleId)
}

/** The module id a lesson or progress id belongs to: f-m3-l2 -> f-m3 */
export function moduleOf(id: string): string {
  return id.split('-').slice(0, 2).join('-')
}

/** A path's modules, in order */
export function pathModules(pathId: string): ModuleTitle[] {
  const prefix = ({ foundations: 'f-', applied: 'a-', strategic: 's-', mastery: 'm-' } as Record<string, string>)[pathId]
  return prefix ? MODULE_TITLES.filter((m) => m.id.startsWith(prefix)) : []
}
