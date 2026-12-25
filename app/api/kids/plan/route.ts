import { NextResponse } from 'next/server'
import { prisma } from '@/lib/kids/db'
import { json, requireKid } from '@/lib/kids/http'
import { clearKidCookie } from '@/lib/kids/signin'
import { findKidsModule, LIBRARY_TOPIC, kidsLessonIds } from '@/lib/kids/content'
import { getKidsBook } from '@/data/kids-library'

// The kid's own plan (what their parent put on their list) and what they've finished.
export async function GET() {
  const r = await requireKid()
  if ('error' in r) return 'clear' in r && r.clear ? clearKidCookie(r.error as NextResponse) : r.error
  const [assignments, progress] = await Promise.all([
    prisma.kidAssignment.findMany({
      where: { familyId: r.kid.familyId, OR: [{ kidId: r.kid.id }, { kidId: null }] },
      select: { id: true, topic: true, moduleSlug: true, note: true, dueOn: true },
      orderBy: [{ dueOn: 'asc' }, { createdAt: 'asc' }],
      take: 50,
    }),
    prisma.kidLessonProgress.findMany({
      where: { kidId: r.kid.id },
      select: { topic: true, moduleSlug: true, lessonId: true, completedAt: true },
      orderBy: { completedAt: 'desc' },
      take: 2000,
    }),
  ])
  const plan = assignments.map(a => {
    if (a.topic === LIBRARY_TOPIC) {
      // A book to read: no stars to count, so it shows as a story on the kid's plan
      return { ...a, kind: 'book' as const, title: getKidsBook(a.moduleSlug)?.title ?? a.moduleSlug, lessons: 0, done: 0 }
    }
    const m = findKidsModule(a.topic, a.moduleSlug)
    const ids = m ? kidsLessonIds(a.topic, m) : []
    const done = progress.filter(p => p.moduleSlug === a.moduleSlug && ids.includes(p.lessonId)).length
    return { ...a, kind: 'lesson' as const, title: m?.title ?? a.moduleSlug, lessons: ids.length, done }
  })
  return json({ success: true, plan, progress })
}
