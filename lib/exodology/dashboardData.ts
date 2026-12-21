import { prisma } from '@/lib/db/prisma'
import { getPathLessonOrder } from '@/lib/exodology/lessons'
import { getModuleAssessment } from '@/lib/exodology/assessments'
import { CERT_REQUIREMENT_IDS } from '@/lib/exodology/requirement-ids'
import type { CertPathId } from '@/lib/exodology/requirements'
import { moduleOf, moduleTitle, pathModules } from '@/lib/exodology/moduleTitles'
import { EXODOLOGY_PATH_IDS, exodologyPathOf } from '@/lib/exodology/workspaceIds'
import { getCourseByPath } from '@/data/exodology-courses'
import { getPathStudyHoursLabel } from '@/lib/exodology/courses'

// Everything the learner's Exodology part of My Learning needs, in one call: each course's progress and
// next step, what to do now, the week's study days, notes, certificates and the streak.
// Only the signed-in learner's own records are read.

const CERT_IDS: Record<CertPathId, string> = {
  foundations: 'exodology-literacy',
  applied: 'exodology-application',
  strategic: 'exodology-stewardship',
}
const CERT_NAMES: Record<CertPathId, string> = {
  foundations: 'Exodological Literacy',
  applied: 'Exodological Application',
  strategic: 'Exodological Stewardship',
}

/** The name to greet: the first word, or the whole name when that word is a title like "Dr." */
export function shortName(name: string | null | undefined): string | null {
  const words = (name ?? '').trim().split(/\s+/).filter(Boolean)
  if (!words.length) return null
  return words[0].endsWith('.') ? words.slice(0, 2).join(' ') : words[0]
}

export type Progress = { pathId: string; lessonId: string; status: string; startedAt: Date | null; completedAt: Date | null; lastAccessedAt: Date }

export type ExodologyInputs = {
  progress: Progress[]
  certs: { certificationId: string; issuedAt: Date }[]
  streak: { currentStreak: number; longestStreak: number; totalLearningDays: number; lastActivityDate: Date | null } | null
  reviewsDue: { pathId: string; lessonId: string; nextReviewDate: Date }[]
  reviewsSoon: { pathId: string; lessonId: string; nextReviewDate: Date }[]
  lessonNotes: { pathId: string; lessonId: string; content: string; updatedAt: Date }[]
  moduleNotes: { topicId: string; moduleKey: string | null; noteKey: string; content: string; updatedAt: Date }[]
  name: string | null
}


/** Read the learner's own Exodology records */
export async function loadExodologyInputs(userId: string): Promise<ExodologyInputs> {
  const now = new Date()
  const weekAhead = new Date(now.getTime() + 7 * 86400000)

  const [progress, certs, streak, reviewsDue, reviewsSoon, lessonNotes, moduleNotes, user] = await Promise.all([
    prisma.exodologyProgress.findMany({
      where: { userId },
      select: { pathId: true, lessonId: true, status: true, startedAt: true, completedAt: true, lastAccessedAt: true },
      orderBy: { lastAccessedAt: 'desc' },
    }) as Promise<Progress[]>,
    prisma.exodologyCertification.findMany({ where: { userId }, select: { certificationId: true, issuedAt: true } }),
    prisma.exodologyStreak.findUnique({ where: { userId }, select: { currentStreak: true, longestStreak: true, totalLearningDays: true, lastActivityDate: true } }),
    prisma.exodologyReview.findMany({ where: { userId, nextReviewDate: { lte: now } }, select: { pathId: true, lessonId: true, nextReviewDate: true }, orderBy: { nextReviewDate: 'asc' }, take: 6 }),
    prisma.exodologyReview.findMany({ where: { userId, nextReviewDate: { gt: now, lte: weekAhead } }, select: { pathId: true, lessonId: true, nextReviewDate: true }, orderBy: { nextReviewDate: 'asc' }, take: 12 }),
    prisma.exodologyNote.findMany({ where: { userId }, select: { pathId: true, lessonId: true, content: true, updatedAt: true }, orderBy: { updatedAt: 'desc' }, take: 4 }),
    prisma.scrollNote.findMany({ where: { userId, topicId: { startsWith: 'exodology-' }, noteKey: { startsWith: 'module-' } }, select: { topicId: true, moduleKey: true, noteKey: true, content: true, updatedAt: true }, orderBy: { updatedAt: 'desc' }, take: 4 }),
    prisma.user.findUnique({ where: { id: userId }, select: { name: true } }),
  ])

  return { progress, certs, streak, reviewsDue, reviewsSoon, lessonNotes, moduleNotes, name: user?.name ?? null }
}

/** Made up progress for the preview: partway through EXO 101, just started EXO 201 */
export function exodologyDemoInputs(): ExodologyInputs {
  const now = Date.now()
  const daysAgo = (d: number, h = 0) => new Date(now - d * 86400000 - h * 3600000)
  const f = getPathLessonOrder('foundations')
  const a = getPathLessonOrder('applied')
  const progress: Progress[] = []
  const studyDays = [0, 1, 2, 4, 5, 6, 8, 9, 12, 13, 15, 19, 20]
  f.slice(0, 13).forEach((l, i) => {
    const at = daysAgo(studyDays[Math.min(studyDays.length - 1, 12 - i)] ?? 20, 2)
    progress.push({ pathId: 'foundations', lessonId: l.id, status: 'COMPLETED', startedAt: at, completedAt: at, lastAccessedAt: at })
  })
  for (const m of ['f-m1', 'f-m2']) {
    const at = daysAgo(6)
    progress.push({ pathId: 'foundations', lessonId: `${m}-assessment`, status: 'COMPLETED', startedAt: at, completedAt: at, lastAccessedAt: at })
  }
  progress.push({ pathId: 'foundations', lessonId: f[13].id, status: 'IN_PROGRESS', startedAt: daysAgo(0, 1), completedAt: null, lastAccessedAt: daysAgo(0, 1) })
  progress.push({ pathId: 'applied', lessonId: a[0].id, status: 'COMPLETED', startedAt: daysAgo(3), completedAt: daysAgo(3), lastAccessedAt: daysAgo(3) })
  progress.push({ pathId: 'applied', lessonId: a[1].id, status: 'IN_PROGRESS', startedAt: daysAgo(3), completedAt: null, lastAccessedAt: daysAgo(3) })
  progress.sort((x, y) => y.lastAccessedAt.getTime() - x.lastAccessedAt.getTime())
  return {
    progress,
    certs: [],
    streak: { currentStreak: 3, longestStreak: 5, totalLearningDays: 13, lastActivityDate: daysAgo(0) },
    reviewsDue: [{ pathId: 'foundations', lessonId: f[2].id, nextReviewDate: daysAgo(0, 3) }],
    reviewsSoon: [
      { pathId: 'foundations', lessonId: f[5].id, nextReviewDate: new Date(now + 2 * 86400000) },
      { pathId: 'foundations', lessonId: f[8].id, nextReviewDate: new Date(now + 4 * 86400000) },
    ],
    lessonNotes: [],
    moduleNotes: [
      { topicId: 'exodology-foundations', moduleKey: 'f-m3', noteKey: 'module-f-m3-notes', content: 'Sample note: people leave a system when staying costs more than going. Ask who pays that cost.', updatedAt: daysAgo(0, 1) },
    ],
    name: null,
  }
}

export function buildExodology({ progress, certs, streak, reviewsDue, reviewsSoon, lessonNotes, moduleNotes, name }: ExodologyInputs) {
  const now = new Date()
  const since = new Date(now.getTime() - 35 * 86400000)
  const done = new Set(progress.filter((p) => p.status === 'COMPLETED').map((p) => `${p.pathId}:${p.lessonId}`))
  const opened = new Set(progress.map((p) => `${p.pathId}:${p.lessonId}`))
  const titles = new Map<string, string>()
  const orders: Record<string, { id: string; title: string }[]> = {}
  for (const pathId of EXODOLOGY_PATH_IDS) {
    orders[pathId] = getPathLessonOrder(pathId)
    for (const l of orders[pathId]) titles.set(`${pathId}:${l.id}`, l.title)
  }
  const lessonTitle = (pathId: string, lessonId: string) => titles.get(`${pathId}:${lessonId}`) ?? null
  const lessonRef = (pathId: string, lessonId: string) => {
    const mod = moduleTitle(moduleOf(lessonId))
    return {
      pathId,
      lessonId,
      title: lessonTitle(pathId, lessonId),
      moduleId: moduleOf(lessonId),
      moduleTitle: mod?.title ?? null,
      code: getCourseByPath(pathId)?.code ?? null,
    }
  }

  // Each course: progress, the next lesson, and its module checks
  const courses = EXODOLOGY_PATH_IDS.map((pathId) => {
    const order = orders[pathId]
    const mine = progress.filter((p) => p.pathId === pathId)
    const completed = order.filter((l) => done.has(`${pathId}:${l.id}`)).length
    const next = order.find((l) => !done.has(`${pathId}:${l.id}`))
    const modules = pathModules(pathId).map((m) => {
      const lessons = order.filter((l) => moduleOf(l.id) === m.id)
      const lessonsDone = lessons.filter((l) => done.has(`${pathId}:${l.id}`)).length
      const hasCheck = Boolean(getModuleAssessment(m.id))
      return {
        id: m.id,
        week: m.week,
        title: m.title,
        lessons: lessons.length,
        lessonsDone,
        hasCheck,
        checkPassed: hasCheck && done.has(`${pathId}:${m.id}-assessment`),
        // The module's lessons, for the course's Content tab
        lessonList: lessons.map((l) => ({ id: l.id, title: l.title, done: done.has(`${pathId}:${l.id}`), opened: opened.has(`${pathId}:${l.id}`) })),
      }
    })
    const current = next ? modules.find((m) => m.id === moduleOf(next.id)) : undefined
    const course = getCourseByPath(pathId)
    return {
      pathId,
      code: course?.code ?? '',
      title: course?.title ?? pathId,
      level: course?.level ?? '',
      pillar: course?.pillar ?? '',
      prerequisite: course?.prerequisite ?? '',
      credential: course?.credential ?? '',
      outcomes: course?.outcomes ?? [],
      studyTime: getPathStudyHoursLabel(pathId as CertPathId),
      lessons: order.length,
      completed,
      started: mine.length > 0,
      lastAccessedAt: mine[0]?.lastAccessedAt ?? null,
      // This course's study days, for its own calendar
      activity: mine
        .flatMap((p) => [p.lastAccessedAt, p.completedAt, p.startedAt])
        .filter((d): d is Date => Boolean(d) && (d as Date) >= since)
        .map((d) => d.toISOString())
        .slice(0, 200),
      next: next ? lessonRef(pathId, next.id) : null,
      currentModule: current ? { id: current.id, title: current.title, week: current.week } : null,
      modules,
    }
  })

  // Where to pick up: the last lesson touched, or the next one after it if it is finished
  const last = progress.find((p) => !p.lessonId.endsWith('-assessment') && lessonTitle(p.pathId, p.lessonId))
  let resume: ReturnType<typeof lessonRef> & { status: string; at: Date } | null = null
  if (last) {
    if (last.status === 'COMPLETED') {
      const course = courses.find((c) => c.pathId === last.pathId)
      if (course?.next) resume = { ...course.next, status: 'NEXT', at: last.lastAccessedAt }
    } else {
      resume = { ...lessonRef(last.pathId, last.lessonId), status: last.status, at: last.lastAccessedAt }
    }
  }

  // What to do now: reviews due, module checks you are ready for, lessons left half done
  const todo: { kind: 'review' | 'check' | 'lesson'; pathId: string; code: string | null; id: string; title: string; moduleTitle: string | null; due?: Date }[] = []
  for (const r of reviewsDue) {
    const ref = lessonRef(r.pathId, r.lessonId)
    if (ref.title) todo.push({ kind: 'review', pathId: r.pathId, code: ref.code, id: r.lessonId, title: ref.title, moduleTitle: ref.moduleTitle, due: r.nextReviewDate })
  }
  for (const c of courses) {
    for (const m of c.modules) {
      if (m.hasCheck && !m.checkPassed && m.lessons > 0 && m.lessonsDone === m.lessons) {
        todo.push({ kind: 'check', pathId: c.pathId, code: c.code, id: m.id, title: `${m.title} module check`, moduleTitle: m.title })
      }
    }
  }
  for (const p of progress.filter((x) => x.status === 'IN_PROGRESS' && !x.lessonId.endsWith('-assessment')).slice(0, 3)) {
    const ref = lessonRef(p.pathId, p.lessonId)
    if (ref.title) todo.push({ kind: 'lesson', pathId: p.pathId, code: ref.code, id: p.lessonId, title: ref.title, moduleTitle: ref.moduleTitle })
  }

  // Coming up this week: the reviews already scheduled
  const upcoming = reviewsSoon
    .map((r) => ({ ...lessonRef(r.pathId, r.lessonId), due: r.nextReviewDate }))
    .filter((r) => r.title)

  // Study days: when lessons were opened or finished, for the calendar strip (bucketed by the browser)
  const activity = progress
    .flatMap((p) => [p.lastAccessedAt, p.completedAt, p.startedAt])
    .filter((d): d is Date => Boolean(d) && (d as Date) >= since)
    .map((d) => d.toISOString())
    .slice(0, 400)

  // Notes: the module notebooks and lesson notes, newest first
  const notes = [
    ...moduleNotes.map((n) => {
      const pathId = exodologyPathOf(n.topicId) ?? ''
      const moduleId = n.moduleKey ?? n.noteKey.replace(/^module-/, '').replace(/-notes$/, '')
      return { kind: 'module' as const, pathId, moduleId, lessonId: null as string | null, title: moduleTitle(moduleId)?.title ?? 'Module notebook', excerpt: n.content.slice(0, 160), updatedAt: n.updatedAt }
    }),
    ...lessonNotes.map((n) => ({ kind: 'lesson' as const, pathId: n.pathId, moduleId: moduleOf(n.lessonId), lessonId: n.lessonId as string | null, title: lessonTitle(n.pathId, n.lessonId) ?? 'Lesson note', excerpt: n.content.slice(0, 160), updatedAt: n.updatedAt })),
  ]
    .filter((n) => n.excerpt.trim())
    .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
    .slice(0, 4)

  // Certificates for 101 to 301
  const certificates = (Object.keys(CERT_IDS) as CertPathId[]).map((pathId) => {
    const required = CERT_REQUIREMENT_IDS[pathId]
    const completed = required.filter((id) => done.has(`${pathId}:${id}`)).length
    const earned = certs.find((c) => c.certificationId === CERT_IDS[pathId])
    return {
      pathId,
      code: getCourseByPath(pathId)?.code ?? '',
      name: CERT_NAMES[pathId],
      completed,
      required: required.length,
      ready: completed === required.length && !earned,
      earnedAt: earned?.issuedAt ?? null,
    }
  })

  return {
    firstName: shortName(name),
    resume,
    courses,
    todo: todo.slice(0, 8),
    upcoming,
    activity,
    notes,
    certificates,
    streak: streak ?? { currentStreak: 0, longestStreak: 0, totalLearningDays: 0, lastActivityDate: null },
  }
}
