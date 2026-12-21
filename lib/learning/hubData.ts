import { prisma } from '@/lib/db/prisma'
import { LIBRARY_MODULE_TITLES } from '@/lib/learning/library-module-titles'
import { BOOK_OUTCOMES, BOOK_PITCHES } from '@/lib/learning/bookPitches'
import { ELEMENT_SUMMARIES } from '@/data/architecture/summary'

// The parts of My Learning outside Exodology: the library books (Digital Scroll), Architecture
// practice, Structural Engineering and the articles being read. Only the learner's own records.

// Structural Engineering keeps no saved progress, so the hub only names its size. Counted from
// lib/architecture/structuralComparisonSets.ts (that file pulls in drawing components, which a
// server route should not load). Update if sets are added.
const STRUCTURAL = { sets: 8, elements: 49 }

const LIBRARY_IDS = LIBRARY_MODULE_TITLES.map((b) => b.id as string)
const DAY = 86400000

/* ---------------- Library ---------------- */

type ModuleRow = { topicId: string; moduleKey: string; practiceCompleted: boolean; quizAttempts: number; bestQuizScore: number | null; quizPassed: boolean; completedAt: Date | null; createdAt: Date; updatedAt: Date }
type NoteRow = { topicId: string; moduleKey: string | null; noteKey: string; content: string; updatedAt: Date }
export type LibraryInputs = { modules: ModuleRow[]; notes: NoteRow[] }

export async function loadLibraryInputs(userId: string): Promise<LibraryInputs> {
  const [modules, notes] = await Promise.all([
    prisma.topicModuleProgress.findMany({
      where: { userId },
      select: { topicId: true, moduleKey: true, practiceCompleted: true, quizAttempts: true, bestQuizScore: true, quizPassed: true, completedAt: true, createdAt: true, updatedAt: true },
      orderBy: { updatedAt: 'desc' },
      take: 400,
    }),
    prisma.scrollNote.findMany({
      where: { userId, topicId: { in: LIBRARY_IDS } },
      select: { topicId: true, moduleKey: true, noteKey: true, content: true, updatedAt: true },
      orderBy: { updatedAt: 'desc' },
      take: 4,
    }),
  ])
  return { modules, notes }
}

export function buildLibrary({ modules, notes }: LibraryInputs) {
  const since = new Date(Date.now() - 35 * DAY)
  const titleOf = (topicId: string, key: string | null) =>
    LIBRARY_MODULE_TITLES.find((b) => b.id === topicId)?.modules.find(([k]) => k === key)?.[1] ?? null

  const books = LIBRARY_MODULE_TITLES.map((b) => {
    const mine = modules.filter((m) => m.topicId === b.id)
    const passed = new Set(mine.filter((m) => m.quizPassed).map((m) => m.moduleKey))
    const completed = b.modules.filter(([k]) => passed.has(k)).length
    // Next: the module last touched and not passed yet, else the first one not passed
    const open = mine.find((m) => !m.quizPassed && b.modules.some(([k]) => k === m.moduleKey))
    const nextKey = open?.moduleKey ?? b.modules.find(([k]) => !passed.has(k))?.[0] ?? null
    const index = nextKey ? b.modules.findIndex(([k]) => k === nextKey) : -1
    return {
      id: b.id,
      title: b.title,
      modules: b.modules.length,
      completed,
      started: mine.length > 0,
      lastAt: mine[0]?.updatedAt ?? null,
      activity: mine.flatMap((m) => [m.updatedAt, m.completedAt, m.createdAt]).filter((d): d is Date => Boolean(d) && (d as Date) >= since).map((d) => d.toISOString()).slice(0, 200),
      next: nextKey ? { key: nextKey, number: index + 1, title: titleOf(b.id, nextKey) ?? '' } : null,
      about: BOOK_PITCHES[b.id]?.HIGH_SCHOOL ?? '',
      outcomes: BOOK_OUTCOMES[b.id]?.HIGH_SCHOOL ?? [],
      // Every module with where the learner stands, for the book's Content tab
      moduleList: b.modules.map(([key, title], i) => {
        const row = mine.find((m) => m.moduleKey === key)
        return { number: i + 1, key, title, passed: passed.has(key), practiced: Boolean(row?.practiceCompleted), attempts: row?.quizAttempts ?? 0, best: row?.bestQuizScore ?? null, current: key === nextKey }
      }),
    }
  })

  // Quizzes waiting: practice done (that unlocks the quiz) or tried and not passed yet
  const todo = modules
    .filter((m) => !m.quizPassed && (m.practiceCompleted || m.quizAttempts > 0) && titleOf(m.topicId, m.moduleKey))
    .slice(0, 4)
    .map((m) => ({
      bookId: m.topicId,
      book: LIBRARY_MODULE_TITLES.find((b) => b.id === m.topicId)?.title ?? '',
      key: m.moduleKey,
      title: titleOf(m.topicId, m.moduleKey) ?? '',
      retry: m.quizAttempts > 0,
      bestScore: m.bestQuizScore,
    }))

  const activity = modules
    .flatMap((m) => [m.updatedAt, m.completedAt, m.createdAt])
    .filter((d): d is Date => Boolean(d) && (d as Date) >= since)
    .map((d) => d.toISOString())
    .slice(0, 300)

  const libraryNotes = notes
    .filter((n) => n.content.trim())
    .map((n) => ({
      bookId: n.topicId,
      book: LIBRARY_MODULE_TITLES.find((b) => b.id === n.topicId)?.title ?? '',
      title: titleOf(n.topicId, n.moduleKey) ?? LIBRARY_MODULE_TITLES.find((b) => b.id === n.topicId)?.title ?? 'Library note',
      excerpt: n.content.slice(0, 160),
      updatedAt: n.updatedAt,
    }))

  return { books, todo, notes: libraryNotes, activity }
}

export function libraryDemoInputs(): LibraryInputs {
  const now = Date.now()
  const ago = (d: number, h = 0) => new Date(now - d * DAY - h * 3600000)
  const rows: ModuleRow[] = []
  const book = (id: string) => LIBRARY_MODULE_TITLES.find((b) => b.id === id)!.modules
  book('renewable-energy').slice(0, 7).forEach(([k], i) => {
    const at = ago(18 - i * 2, 3)
    rows.push({ topicId: 'renewable-energy', moduleKey: k, practiceCompleted: true, quizAttempts: 1, bestQuizScore: 90, quizPassed: true, completedAt: at, createdAt: at, updatedAt: at })
  })
  const re8 = book('renewable-energy')[7][0]
  rows.push({ topicId: 'renewable-energy', moduleKey: re8, practiceCompleted: true, quizAttempts: 0, bestQuizScore: null, quizPassed: false, completedAt: null, createdAt: ago(1, 4), updatedAt: ago(0, 5) })
  book('green-building').slice(0, 2).forEach(([k], i) => {
    const at = ago(10 - i * 3)
    rows.push({ topicId: 'green-building', moduleKey: k, practiceCompleted: true, quizAttempts: 1, bestQuizScore: 85, quizPassed: true, completedAt: at, createdAt: at, updatedAt: at })
  })
  const gb3 = book('green-building')[2][0]
  rows.push({ topicId: 'green-building', moduleKey: gb3, practiceCompleted: true, quizAttempts: 1, bestQuizScore: 60, quizPassed: false, completedAt: null, createdAt: ago(2), updatedAt: ago(2) })
  rows.sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
  return {
    modules: rows,
    notes: [{ topicId: 'renewable-energy', moduleKey: re8, noteKey: `${re8}-note`, content: 'Sample note: a battery only helps if it charges when power is cheap and clean.', updatedAt: ago(0, 5) }],
  }
}

/* ---------------- Architecture and Structural Engineering ---------------- */

export type ArchitectureInputs = {
  progress: { totalXp: number; totalGamesPlayed: number; overallAccuracy: number | null; updatedAt: Date } | null
  sessions: { gameMode: string; startedAt: Date }[]
}

export async function loadArchitectureInputs(userId: string): Promise<ArchitectureInputs> {
  const progress = await prisma.architectureProgress.findUnique({
    where: { userId },
    select: { id: true, totalXp: true, totalGamesPlayed: true, overallAccuracy: true, updatedAt: true },
  })
  if (!progress) return { progress: null, sessions: [] }
  const sessions = await prisma.architectureGameSession.findMany({
    where: { progressId: progress.id, startedAt: { gte: new Date(Date.now() - 35 * DAY) } },
    select: { gameMode: true, startedAt: true },
    orderBy: { startedAt: 'desc' },
    take: 100,
  })
  const { id: _id, ...rest } = progress
  return { progress: rest, sessions }
}

/** What the games record: games played, points (XP) and how often answers were right */
export function buildArchitecture({ progress, sessions }: ArchitectureInputs) {
  return {
    started: Boolean(progress && progress.totalGamesPlayed > 0),
    xp: progress?.totalXp ?? 0,
    games: progress?.totalGamesPlayed ?? 0,
    accuracy: progress?.overallAccuracy != null ? Math.round(progress.overallAccuracy) : null,
    elements: ELEMENT_SUMMARIES.length,
    lastPlayedAt: sessions[0]?.startedAt ?? (progress && progress.totalGamesPlayed > 0 ? progress.updatedAt : null),
    activity: sessions.map((s) => s.startedAt.toISOString()),
    structural: STRUCTURAL,
  }
}

export function architectureDemoInputs(): ArchitectureInputs {
  const now = Date.now()
  const ago = (d: number) => new Date(now - d * DAY - 2 * 3600000)
  return {
    progress: { totalXp: 840, totalGamesPlayed: 12, overallAccuracy: 78, updatedAt: ago(1) },
    sessions: [1, 4, 5, 9, 11, 16].map((d) => ({ gameMode: 'FLASHCARD', startedAt: ago(d) })),
  }
}

/* ---------------- Articles ---------------- */

export type ArticleInputs = {
  reading: { slug: string; title: string; scrollProgress: number; updatedAt: Date }[]
  finished: number
  activity: Date[]
}

export async function loadArticleInputs(userId: string): Promise<ArticleInputs> {
  const since = new Date(Date.now() - 35 * DAY)
  const [rows, finished, recent] = await Promise.all([
    prisma.articleReadingProgress.findMany({
      where: { userId, completed: false, scrollProgress: { gte: 5 }, article: { status: 'PUBLISHED' } },
      select: { scrollProgress: true, updatedAt: true, article: { select: { slug: true, title: true } } },
      orderBy: { updatedAt: 'desc' },
      take: 3,
    }),
    prisma.articleReadingProgress.count({ where: { userId, completed: true } }),
    prisma.articleReadingProgress.findMany({ where: { userId, updatedAt: { gte: since } }, select: { updatedAt: true }, take: 100 }),
  ])
  return {
    reading: rows.map((r: { scrollProgress: number; updatedAt: Date; article: { slug: string; title: string } }) => ({ slug: r.article.slug, title: r.article.title, scrollProgress: r.scrollProgress, updatedAt: r.updatedAt })),
    finished,
    activity: recent.map((r: { updatedAt: Date }) => r.updatedAt),
  }
}

/** For the preview: two real published articles, shown partly read (their titles are public) */
export async function articleDemoInputs(): Promise<ArticleInputs> {
  try {
    const rows = await prisma.article.findMany({ where: { status: 'PUBLISHED' }, select: { slug: true, title: true }, orderBy: { publishedAt: 'desc' }, take: 2 })
    const now = Date.now()
    return {
      reading: rows.map((r: { slug: string; title: string }, i: number) => ({ ...r, scrollProgress: i === 0 ? 40 : 15, updatedAt: new Date(now - (i + 1) * 30 * 3600000) })),
      finished: 3,
      activity: [new Date(now - 30 * 3600000), new Date(now - 7 * DAY)],
    }
  } catch {
    return { reading: [], finished: 0, activity: [] }
  }
}

export function buildArticles({ reading, finished, activity }: ArticleInputs) {
  return {
    reading: reading.map((r) => ({ ...r, scrollProgress: Math.round(r.scrollProgress) })),
    finished,
    activity: activity.map((d) => d.toISOString()),
  }
}
