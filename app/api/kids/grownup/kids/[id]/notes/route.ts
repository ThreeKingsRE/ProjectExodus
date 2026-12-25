import { NextRequest } from 'next/server'
import { prisma } from '@/lib/kids/db'
import { deny, json, requireGrownUp, sameOrigin } from '@/lib/kids/http'
import { cleanDay, cleanTeacherNote, MAX_NOTES_PER_KID } from '@/lib/kids/grownup'

type Ctx = { params: Promise<{ id: string }> }

// A grown-up's private teaching note about one of their own kids. Kids never see these.
export async function POST(request: NextRequest, { params }: Ctx) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  const g = await requireGrownUp(request)
  if ('error' in g) return g.error
  const { id } = await params
  const kid = await prisma.kidAccount.findFirst({
    where: { id, family: { guardianId: g.user.id, status: 'ACTIVE' } },
    select: { id: true, familyId: true, _count: { select: { notes: true } } },
  })
  if (!kid) return deny('Not found.', 404)
  if (kid._count.notes >= MAX_NOTES_PER_KID) return deny('This kid has a lot of notes. Delete some old ones first.')
  const body = await request.json().catch(() => null)
  const text = cleanTeacherNote(body?.body)
  if (!text) return deny('Write a note first.')
  const onDay = cleanDay(body?.onDay) || new Date(new Date().toISOString().slice(0, 10) + 'T00:00:00Z')
  const n = await prisma.kidNote.create({ data: { familyId: kid.familyId, kidId: kid.id, body: text, onDay }, select: { id: true } })
  return json({ success: true, id: n.id })
}
