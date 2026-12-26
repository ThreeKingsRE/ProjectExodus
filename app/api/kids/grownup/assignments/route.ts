import { NextRequest } from 'next/server'
import { prisma } from '@/lib/kids/db'
import { deny, json, requireGrownUp, sameOrigin } from '@/lib/kids/http'
import { cleanDay, cleanNote, MAX_ASSIGNMENTS } from '@/lib/kids/grownup'
import { isPlannable } from '@/lib/kids/content'

// The homeschool plan: put a lesson module or a Story Library book on one kid's list, or every kid's.
export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  const g = await requireGrownUp(request)
  if ('error' in g) return g.error
  const family = await prisma.kidsFamily.findUnique({ where: { guardianId: g.user.id }, select: { id: true, status: true, _count: { select: { assignments: true } } } })
  if (!family || family.status !== 'ACTIVE') return deny('Please confirm parental consent first.', 403)
  if (family._count.assignments >= MAX_ASSIGNMENTS) return deny('Your plan is full. Remove some finished items first.')
  const body = await request.json().catch(() => null)
  const topic = String(body?.topic ?? '')
  const moduleSlug = String(body?.moduleSlug ?? '')
  if (!isPlannable(topic, moduleSlug)) return deny('Pick a lesson or book from the list.')
  let kidId: string | null = null
  if (body?.kidId) {
    const kid = await prisma.kidAccount.findFirst({ where: { id: String(body.kidId), familyId: family.id }, select: { id: true } })
    if (!kid) return deny('Pick one of your kids.')
    kidId = kid.id
  }
  const a = await prisma.kidAssignment.create({
    data: { familyId: family.id, kidId, topic, moduleSlug, note: cleanNote(body?.note), dueOn: cleanDay(body?.dueOn) },
    select: { id: true },
  })
  return json({ success: true, id: a.id })
}
