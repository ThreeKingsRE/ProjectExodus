import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/db/prisma'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { scoreWorkSurvey, validWorkAnswers } from '@/lib/career/work-survey'
import { careerChanged, getOrCreateProfile } from '@/lib/career/server'

// POST /api/career/work-survey { answers: number[12] } - save my self-reported work
// survey on my career profile. Taking it again replaces the old answers.
export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const rl = await rateLimit(request, { id: `work-survey-${session.user.id}`, limit: 20, windowSeconds: 3600 })
  if (!rl.success) return rateLimitResponse(rl.reset)
  const body = await request.json().catch(() => null)
  const answers = body?.answers
  if (!validWorkAnswers(answers)) return NextResponse.json({ success: false, error: 'Answer all eighteen statements.' }, { status: 400 })
  const profile = await getOrCreateProfile(session.user.id, session.user.name)
  const takenAt = new Date().toISOString()
  await prisma.careerProfile.update({ where: { id: profile.id }, data: { workSurvey: { answers, takenAt } } })
  careerChanged()
  return NextResponse.json({ success: true, data: scoreWorkSurvey(answers, takenAt) })
}

// DELETE /api/career/work-survey - take my survey result off my profile
export async function DELETE() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  await prisma.careerProfile.updateMany({ where: { userId: session.user.id }, data: { workSurvey: Prisma.DbNull } })
  careerChanged()
  return NextResponse.json({ success: true })
}
