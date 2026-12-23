// EldersDEN in the Riverknoll Renewal layout (Stef, Dec 22): the page keeps the short sections, and the
// long ones fold into a "See the details" section of rows, each opening its own page. Nothing is cut:
// every section of the saved story is either on the page or on one of these pages, word for word.
// The story itself stays in the initiative's data; this only decides where each section shows.

export interface EldersdenDetailPage { id: string; title: string; label: string; text: string }

/** Which saved sections go on which detail page, by the start of each section's title. */
const GROUPS: { id: string; title: string; label: string; sections: RegExp[] }[] = [
  {
    id: 'costs',
    title: 'What one home costs, line by line',
    label: 'What one home costs, line by line',
    sections: [/^CURRENT/i, /^The materials-only base/i, /^Auditing the material list/i],
  },
  {
    id: 'walls',
    title: 'Walls: System 3E or wood frame',
    label: 'Walls: System 3E or wood frame, side by side',
    sections: [/^Walls: System 3E/i, /^50 years of upkeep/i, /^Raising the walls/i, /^Learning System 3E/i, /^Walls alone/i, /^A donated pilot/i],
  },
  {
    id: 'rent-and-care',
    title: 'Your rent, SSI and your caregiver',
    label: 'Your rent, SSI and your caregiver',
    sections: [/^Seniors on SSI/i, /^Caregiver and landlord rules/i],
  },
  {
    id: 'research',
    title: 'What the research says',
    label: 'What the research says',
    sections: [/^What the research says/i],
  },
  {
    id: 'lots-and-codes',
    title: 'Lots, codes and energy',
    label: 'Lots, codes and energy',
    sections: [/^Energy, suppliers and lots/i, /^Codes and landlord basics/i],
  },
  {
    id: 'nonprofit',
    title: 'The nonprofit, funding and what a lawyer checks',
    label: 'The nonprofit, funding and what a lawyer checks',
    sections: [/^Nonprofit, funding and timeline/i, /^What a lawyer checks/i, /^Still to confirm/i],
  },
  {
    id: 'versions',
    title: 'Every version of the plan',
    label: 'Every version of the plan, newest first',
    sections: [/^Every version of the model/i, /^Earlier drafts of this page/i],
  },
]

export const ELDERSDEN_DETAIL_HEADING = 'If you want to see the details'

const detailHref = (id: string) => `/initiatives/eldersden/details/${id}`

/** The closing lines that belong to the whole page, not to the last section (the drawings note and the disclaimer). */
const PAGE_ENDING = /^(Drawings of the base home|This is a working plan)/i

/**
 * Splits the saved story: the page text (short sections, then the rows to the detail pages), the detail
 * pages, and the page's closing lines, which show in small print under the story. Sections nobody listed above stay on the page.
 */
export function splitEldersdenStory(story: string): { page: string; details: EldersdenDetailPage[]; ending: string[] } {
  const paragraphs = story.split(/\n\s*\n/).filter(Boolean)
  const sections: { title: string | null; paragraphs: string[] }[] = []
  const ending: string[] = []
  for (const paragraph of paragraphs) {
    const trimmed = paragraph.trim()
    if (/^## /.test(trimmed) && !trimmed.includes('\n')) sections.push({ title: trimmed.slice(3).trim(), paragraphs: [trimmed] })
    else if (PAGE_ENDING.test(trimmed)) ending.push(trimmed)
    else if (sections.length === 0) sections.push({ title: null, paragraphs: [trimmed] })
    else sections[sections.length - 1].paragraphs.push(trimmed)
  }
  const grouped = new Map<string, string[]>()
  const kept: string[] = []
  for (const section of sections) {
    const group = section.title ? GROUPS.find(g => g.sections.some(test => test.test(section.title as string))) : undefined
    if (group) grouped.set(group.id, [...(grouped.get(group.id) ?? []), ...section.paragraphs])
    else kept.push(...section.paragraphs)
  }
  const details = GROUPS.filter(g => grouped.has(g.id)).map(g => ({ id: g.id, title: g.title, label: g.label, text: (grouped.get(g.id) ?? []).join('\n\n') }))
  const rows = details.map(page => `[${page.label}](${detailHref(page.id)})`).join('\n')
  const page = [
    ...kept,
    ...(details.length ? [`## ${ELDERSDEN_DETAIL_HEADING}`, 'These are the numbers and rules behind the plan. Tap any one for the full details and sources; anything I worked out myself says so.', rows] : []),
  ].join('\n\n')
  return { page, details, ending }
}

export function eldersdenDetailLinks(story: string) {
  return splitEldersdenStory(story).details.map(page => ({ label: page.label, href: detailHref(page.id) }))
}
