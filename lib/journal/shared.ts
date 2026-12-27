/** My Journal: the prompts and shapes shared by the journal page, the API and the lesson reflect box. */

export const JOURNAL_KINDS = ['checkin', 'intention', 'reflection', 'plan', 'note'] as const
export type JournalKind = (typeof JOURNAL_KINDS)[number]

export const MAX_ENTRY = 8000
export const MAX_ENTRIES = 2000
/** The check-in comes round every 15 days */
export const CHECKIN_DAYS = 15

/** An entry is a set of answers to prompts (or one free answer), stored as JSON then encrypted */
export interface JournalAnswers { [prompt: string]: string }

export interface JournalEntryView {
  id: string
  kind: JournalKind
  ref: string | null
  answers: JournalAnswers | null // null when it can't be opened
  createdAt: string
}

/** The honest look (Life Skills chapter 1): where am I, where should I be, what happened */
export const LOOK_PROMPTS = [
  'Where am I right now? My days, money, health and feelings, honestly.',
  'What am I putting off?',
  'Where do I want to be? The life and the person I am working toward.',
  'What happened along the way? The decisions and patterns that brought me here, with no blame.',
]

/** The check-in every 15 days */
export const CHECKIN_PROMPTS = [
  'What did I do that brought me closer to the life I want?',
  'What got in the way?',
  'What will I adjust tomorrow?',
]

/** The three-month plan */
export const PLAN_PROMPTS = [
  'Month 1, clear out: what will I stop doing, and what one small daily habit will I start?',
  'Month 2, build consistency: my morning and evening routine, and three commitments I keep every day.',
  'Month 3, grow: one goal each for money, productivity and personal growth, and how I will raise the challenge.',
]

/** Before and after a chapter */
export const INTENTION_PROMPTS = ['What do I want to get out of this chapter?']
export const REFLECTION_PROMPTS = ['What did I learn?', 'What will I try or change because of it?']

export function cleanAnswers(v: unknown): JournalAnswers | null {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return null
  const out: JournalAnswers = {}
  let total = 0
  for (const [k, raw] of Object.entries(v as Record<string, unknown>).slice(0, 12)) {
    if (typeof raw !== 'string') continue
    const text = raw.replace(/\r\n?/g, '\n').replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim()
    if (!text) continue
    const prompt = k.trim().slice(0, 200)
    total += text.length
    if (total > MAX_ENTRY) return null
    out[prompt] = text
  }
  return Object.keys(out).length ? out : null
}

export function cleanRef(v: unknown): string | null {
  return typeof v === 'string' && /^[a-z0-9-]{1,60}\/[a-z0-9~-]{1,80}$/.test(v) ? v : null
}

/** When the next 15-day check-in comes due, from the newest check-in (or now, if none yet) */
export function nextCheckin(lastCheckin: Date | null, now = new Date()): Date {
  if (!lastCheckin) return now
  return new Date(lastCheckin.getTime() + CHECKIN_DAYS * 86400000)
}
