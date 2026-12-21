import { getExodologyLesson, getPathLessonOrder } from './lessons'

// Practice terms for a course module: the key terms of its lessons, for the
// Digital Scroll's practice activities (Match, Cards, Scramble, Fill In).

export interface PracticeTerm {
  id: string
  term: string
  definition: string
}

const MAX_TERMS = 24

export function getModulePracticeTerms(pathId: string, moduleId: string): PracticeTerm[] {
  const seen = new Set<string>()
  const terms: PracticeTerm[] = []
  for (const { id } of getPathLessonOrder(pathId).filter((l) => l.id.startsWith(`${moduleId}-`))) {
    const keyTerms = (getExodologyLesson(pathId, id) as { keyTerms?: unknown } | undefined)?.keyTerms
    if (!Array.isArray(keyTerms)) continue
    for (const t of keyTerms as { term?: unknown; definition?: unknown }[]) {
      if (typeof t?.term !== 'string' || typeof t?.definition !== 'string') continue
      const key = t.term.trim().toLowerCase()
      if (!key || seen.has(key)) continue
      seen.add(key)
      terms.push({ id: `${moduleId}-t${terms.length + 1}`, term: t.term.trim(), definition: t.definition.trim() })
      if (terms.length >= MAX_TERMS) return terms
    }
  }
  return terms
}
