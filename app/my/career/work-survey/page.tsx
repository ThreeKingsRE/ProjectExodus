import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { prisma } from '@/lib/db/prisma'
import { savedWorkSurvey } from '@/lib/career/work-survey'
import WorkSurvey from './WorkSurvey'

export const metadata: Metadata = { title: 'Work survey', robots: { index: false } }

export default async function WorkSurveyPage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/auth/signup?callbackUrl=/my/career/work-survey')
  const p = await prisma.careerProfile.findUnique({ where: { userId: session.user.id }, select: { workSurvey: true, handle: true } })
  return <WorkSurvey current={savedWorkSurvey(p?.workSurvey)} handle={p?.handle ?? null} />
}
