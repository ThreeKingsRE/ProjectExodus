import { NextRequest, NextResponse } from 'next/server'
import { randomBytes } from 'crypto'
import { prisma } from '@/lib/db'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { HOME_TOUR_ON } from '@/lib/features'
import { storedQuestions } from '@/lib/projects/surveys-server'
import { isAcceptingResponses, validateAnswers } from '@/lib/projects/surveys'

// The home page's one question for first-timers. Answers are ordinary survey responses on an
// unlisted initiative, so the team reads and downloads them from its Surveys tab. The
// initiative and survey are created by the first answer.

const PROJECT_ID = 'home-community-question-project'
const SURVEY_ID = 'home-community-question'
const SLUG = 'problems-worth-solving'
const LIMIT = 500

const QUESTIONS = [
  { id: 'change', type: 'LONG_TEXT', label: 'If you could change one thing in the community around you, what would it be?', required: true },
  { id: 'why', type: 'LONG_TEXT', label: 'Why?', required: true },
  { id: 'town', type: 'SHORT_TEXT', label: 'Your town', required: false },
]

async function loadOrCreateSurvey() {
  const existing = await prisma.projectSurvey.findUnique({ where: { id: SURVEY_ID } })
  if (existing) return existing

  const team: { id: string; role: string }[] = await prisma.user.findMany({
    where: { role: { in: ['SUPER_ADMIN', 'ADMIN'] } },
    orderBy: { createdAt: 'asc' },
    select: { id: true, role: true },
    take: 10,
  })
  const owner = team.find((u) => u.role === 'SUPER_ADMIN') ?? team[0]
  if (!owner) return null

  const project = (slug: string) => prisma.project.upsert({
    where: { id: PROJECT_ID },
    update: {},
    create: {
      id: PROJECT_ID,
      slug,
      name: 'Problems worth solving',
      description: 'What people would change about the community around them, collected from the home page.',
      visibility: 'UNLISTED',
      layoutConfig: { hideFromPublic: true },
      creatorId: owner.id,
      members: { create: team.map((u) => ({ userId: u.id, role: u.id === owner.id ? 'OWNER' : 'ADMIN' })) },
    },
  })
  // Someone else may already use the plain name.
  await project(SLUG).catch(() => project(`${SLUG}-home`))

  return prisma.projectSurvey.upsert({
    where: { id: SURVEY_ID },
    update: {},
    create: {
      id: SURVEY_ID,
      projectId: PROJECT_ID,
      title: 'One thing you would change',
      questions: QUESTIONS,
      status: 'OPEN',
      audience: 'PUBLIC',
      anonymous: true,
      createdById: owner.id,
    },
  })
}

const notSent = (status: number, error = 'That didn’t send. Your words are still here, so try again in a minute.') =>
  NextResponse.json({ success: false, error }, { status })

export async function POST(request: NextRequest) {
  if (!HOME_TOUR_ON) return notSent(404, 'Not found.')

  const limit = await rateLimit(request, { id: 'community-question', limit: 5, windowSeconds: 3600 })
  if (!limit.success) return rateLimitResponse(limit.reset)

  const body = await request.json().catch(() => null)
  if (!body || typeof body !== 'object') return notSent(400)
  // Honeypot: real visitors never fill it in.
  if (body.website) return NextResponse.json({ success: true })

  // Preview deployments share real data, so they never save.
  if (process.env.VERCEL_ENV === 'preview') return NextResponse.json({ success: true, preview: true })

  const raw: Record<string, unknown> = {}
  for (const q of QUESTIONS) raw[q.id] = typeof body[q.id] === 'string' ? body[q.id].slice(0, LIMIT) : ''

  try {
    const survey = await loadOrCreateSurvey()
    if (!survey) return notSent(503)
    if (!isAcceptingResponses(survey)) return notSent(409, 'We’re not taking answers right now.')
    const answers = validateAnswers(storedQuestions(survey.questions), raw)
    if (!answers.ok) return notSent(400, answers.error)
    // A fresh key each time: someone with two ideas may send both.
    await prisma.projectSurveyResponse.create({
      data: { surveyId: survey.id, respondentKey: `home:${randomBytes(16).toString('hex')}`, answers: answers.data },
    })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error saving a community answer:', error)
    return notSent(500)
  }
}
