import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db/prisma'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { scoreArchetype } from '@/lib/archetype-survey'
import { COMMANDMENTS, type CommandmentSlug } from '@/lib/commandments'
import { careerChanged } from '@/lib/career/server'

// GET /api/archetype - my archetype (the commandment slug kept on the profile), or null
export async function GET() {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const u = await prisma.user.findUnique({ where: { id: session.user.id }, select: { guardianArchetype: true } })
  const slug = u?.guardianArchetype && u.guardianArchetype in COMMANDMENTS ? (u.guardianArchetype as CommandmentSlug) : null
  return NextResponse.json({ success: true, data: { archetype: slug } }, { headers: { 'Cache-Control': 'private, no-store' } })
}

// POST /api/archetype { answers: number[10] } - score the survey here (not in the
// browser) and set the archetype everyone reads: Digital ID, Volition, My Career
export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const rl = await rateLimit(request, { id: `archetype-${session.user.id}`, limit: 20, windowSeconds: 3600 })
  if (!rl.success) return rateLimitResponse(rl.reset)
  const body = await request.json().catch(() => null)
  const result = scoreArchetype(body?.answers)
  if (!result) return NextResponse.json({ success: false, error: 'Answer all ten questions.' }, { status: 400 })
  await prisma.user.update({ where: { id: session.user.id }, data: { guardianArchetype: result.archetype } })
  careerChanged()
  return NextResponse.json({ success: true, data: result })
}
