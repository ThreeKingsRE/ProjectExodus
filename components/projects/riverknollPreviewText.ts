// Prototype only: Stef's new Riverknoll mission and goal (Dec 18), shown on preview builds and in
// local dev, never on the live site. The live text stays in the initiative's data until Stef
// approves; copy it there and delete this file before the text goes live.
export const RIVERKNOLL_MISSION_PREVIEW = 'We are here to design in partnership with you. Things to keep and new ideas from your lived experience. Who better to design housing at RIT than the housed at RIT? Please join to collaborate or follow the journey. Riverknoll Renewal is for you to make ours. It goes nowhere with just me, a fellow RIT Riverknoll Resident.\n\nIt’s our home, our say.'
export const RIVERKNOLL_GOAL_PREVIEW = 'To replace Riverknoll with the same affordability and style of living Riverknoll currently provides. It is an essential personality of campus that shouldn’t just be rebuilt but replaced by a better version of its built essence.'

export function riverknollPreviewText(slug: string | undefined, isPreview: boolean) {
  return slug === 'riverknoll-renewal' && isPreview ? { mission: RIVERKNOLL_MISSION_PREVIEW, goal: RIVERKNOLL_GOAL_PREVIEW } : null
}
