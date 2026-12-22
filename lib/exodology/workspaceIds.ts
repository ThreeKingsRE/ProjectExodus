import type { LearningLevel } from '@/types/learning'

// Ids that let an Exodology course module use the Digital Scroll's notebook,
// shared notes and discussion. Safe to import in the browser (no lesson data).

export const EXODOLOGY_PATH_IDS = ['foundations', 'applied', 'strategic', 'mastery'] as const

/** Exodology courses are written for one reading level; notes and posts are stored at it */
export const EXODOLOGY_LEVEL: LearningLevel = 'UNDERGRADUATE'

const PREFIX = 'exodology-'

/** The topic id shared notes and discussions use for an Exodology course */
export function exodologyTopicId(pathId: string): string {
  return `${PREFIX}${pathId}`
}

/** The course for an Exodology topic id, or null for any other topic */
export function exodologyPathOf(topicId: string): string | null {
  if (!topicId.startsWith(PREFIX)) return null
  const pathId = topicId.slice(PREFIX.length)
  return (EXODOLOGY_PATH_IDS as readonly string[]).includes(pathId) ? pathId : null
}

/** The notebook note key for a course module */
export function moduleNoteKey(moduleId: string): string {
  return `module-${moduleId}-notes`
}
