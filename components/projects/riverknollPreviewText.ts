// Prototype only: Stef's new Riverknoll mission and goal (Dec 18), shown on preview builds and in
// local dev, never on the live site. The live text stays in the initiative's data until Stef
// approves; copy it there and delete this file before the text goes live.
export const RIVERKNOLL_MISSION_PREVIEW = 'We are here to design in partnership with you. Things to keep and new ideas from your lived experience. Who better to design housing at RIT than the housed at RIT? Please join to collaborate or follow the journey. Riverknoll Renewal is for you to make ours. It goes nowhere with just me, a fellow RIT Riverknoll Resident.\n\nIt’s our home, our say.'
export const RIVERKNOLL_GOAL_PREVIEW = 'To replace Riverknoll with the same affordability and style of living Riverknoll currently provides. It is an essential personality of campus that shouldn’t just be rebuilt but replaced by a better version of its built essence.'

export function riverknollPreviewText(slug: string | undefined, isPreview: boolean) {
  return slug === 'riverknoll-renewal' && isPreview ? { mission: RIVERKNOLL_MISSION_PREVIEW, goal: RIVERKNOLL_GOAL_PREVIEW } : null
}

// Prototype only: Stef's new "Why I'm working on this" text (Dec 19), preview builds and local dev only.
// Typo fixes: roommates, move-in on short notice, lowercase "emotional support animal", comma after "here at RIT".
export const RIVERKNOLL_WHY_PREVIEW = [
  'I live in Riverknoll right now and without it me and my kitten would have been homeless. My landlord forced me out a week into this semester. I got lucky with placement that was affordable, unfurnished and available for immediate move-in on short notice, not to mention emotional support animal (ESA) accommodation. I moved in a day and found a brand new home with two new roommates I never met. We three and Pearl are a family made through Riverknoll.',
  'My personal and emotional life experience with home and homelessness paired with my goals towards and with my education here at RIT, I felt like I could use my skills and time to serve my fellow residents and students by finding a solution that preserved the nature of Riverknoll on campus. My background in construction, remodeling, entrepreneurship in Saunders and Architecture inspired me to design in my own backyard. Good design includes all stakeholders because designing a building is like designing a business. You are the why.',
]

/** Swap the text paragraphs under "Why I'm working on this" for Stef's new ones, preview only. */
export function riverknollPreviewStory(slug: string | undefined, isPreview: boolean, story: string | null | undefined) {
  if (!story || slug !== 'riverknoll-renewal' || !isPreview) return story
  const paragraphs = story.split(/\n\s*\n/)
  const heading = paragraphs.findIndex(paragraph => /^##\s+Why I[’']m working on this/i.test(paragraph.trim()))
  if (heading === -1) return story
  let end = heading + 1
  while (end < paragraphs.length && paragraphs[end].trim() && !/^(#|\{\{|\||\[)/.test(paragraphs[end].trim())) end++
  if (end === heading + 1) return story
  return [...paragraphs.slice(0, heading + 1), ...RIVERKNOLL_WHY_PREVIEW, ...paragraphs.slice(end)].join('\n\n')
}
