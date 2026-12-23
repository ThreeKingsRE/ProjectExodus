import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/kids/db'
import { deny, json, requireKid, sameOrigin } from '@/lib/kids/http'
import { clearKidCookie } from '@/lib/kids/signin'
import { isKidsLesson } from '@/lib/kids/content'

// "I finished this lesson!" Saves one star. Only real lessons of real modules are accepted.
export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  const r = await requireKid()
  if ('error' in r) return 'clear' in r && r.clear ? clearKidCookie(r.error as NextResponse) : r.error
  const body = await request.json().catch(() => null)
  const topic = String(body?.topic ?? '').slice(0, 60)
  const moduleSlug = String(body?.moduleSlug ?? '').slice(0, 120)
  const lessonId = String(body?.lessonId ?? '').slice(0, 120)
  if (!isKidsLesson(topic, moduleSlug, lessonId)) return deny('Unknown lesson.')
  await prisma.$transaction([
    prisma.kidLessonProgress.upsert({
      where: { kidId_moduleSlug_lessonId: { kidId: r.kid.id, moduleSlug, lessonId } },
      create: { kidId: r.kid.id, topic, moduleSlug, lessonId },
      update: {},
    }),
    prisma.kidAccount.update({ where: { id: r.kid.id }, data: { lastActiveAt: new Date() } }),
  ])
  return json({ success: true })
}
