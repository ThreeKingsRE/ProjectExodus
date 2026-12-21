/**
 * Where a shared note or discussion post belongs.
 *
 * The Digital Scroll's notes, shared notes and chapter discussions are keyed by
 * a topic id and a module key. Two kinds of topic use them:
 *   - a library book (a CoreTopic id, e.g. "renewable-energy"), whose chapters
 *     are its modules and whose learners are enrolled once they start a chapter
 *   - an Exodology course ("exodology-<pathId>", e.g. "exodology-foundations"),
 *     whose modules are the course modules and whose learners are enrolled once
 *     they open a lesson in that module
 * Exodology courses have one reading level, stored as EXODOLOGY_LEVEL.
 */
import type { Prisma } from '@prisma/client'
import type { CoreTopic } from '@/data/modules'
import { getTopicOutline as getTopic } from '@/lib/learning/topic-outline'
import type { LearningLevel } from '@/types/learning'
import { moduleProgressKeys } from './topicVolumes'
import { getPathModuleIds, type CertPathId } from '@/lib/exodology/requirements'
import { EXODOLOGY_LEVEL, EXODOLOGY_PATH_IDS, exodologyPathOf } from '@/lib/exodology/workspaceIds'

export { EXODOLOGY_LEVEL }

/** The module keys of a topic, or null when the topic is unknown */
function moduleKeysOf(topicId: string): string[] | null {
  const pathId = exodologyPathOf(topicId)
  if (pathId) return getPathModuleIds(pathId as CertPathId)
  const topic = getTopic(topicId as CoreTopic)
  return topic ? moduleProgressKeys(topic.modules) : null
}

/** True when the topic exists and, if a module is given, the module belongs to it */
export function isKnownTopicModule(topicId: string, moduleKey: string | null): boolean {
  const keys = moduleKeysOf(topicId)
  return keys !== null && (moduleKey === null || keys.includes(moduleKey))
}

/** True when a level can be used with this topic (Exodology courses have one level) */
export function isTopicLevel(topicId: string, level: LearningLevel): boolean {
  return exodologyPathOf(topicId) ? level === EXODOLOGY_LEVEL : true
}

/** A user filter: learners enrolled in the module (or anywhere in the topic when no module is given) */
export function enrolledLearners(topicId: string, moduleKey: string | null): Prisma.UserWhereInput {
  const pathId = exodologyPathOf(topicId)
  if (pathId) {
    return {
      exodologyProgress: {
        some: { pathId, ...(moduleKey ? { lessonId: { startsWith: `${moduleKey}-` } } : {}) },
      },
    }
  }
  return { topicModuleProgress: { some: { topicId, ...(moduleKey ? { moduleKey } : {}) } } }
}

export { EXODOLOGY_PATH_IDS }
