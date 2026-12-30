import { NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/kids/db'
import { deny, json, requireGrownUp, sameOrigin } from '@/lib/kids/http'
import { cleanNickname, cleanPin, MAX_KIDS } from '@/lib/kids/grownup'
import { isKidAvatar } from '@/lib/kids/avatars'

// Add a kid. Only after consent is confirmed, and only these four things are kept.
export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  const g = await requireGrownUp(request)
  if ('error' in g) return g.error
  const family = await prisma.kidsFamily.findUnique({ where: { guardianId: g.user.id }, select: { id: true, status: true, _count: { select: { kids: true } } } })
  if (!family || family.status !== 'ACTIVE') return deny('Please confirm parental consent first.', 403)
  if (family._count.kids >= MAX_KIDS) return deny(`A family classroom can have up to ${MAX_KIDS} kids.`)
  const body = await request.json().catch(() => null)
  const nickname = cleanNickname(body?.nickname)
  const pin = cleanPin(body?.pin)
  const gradeBand = body?.gradeBand === 'MIDDLE_SCHOOL' ? 'MIDDLE_SCHOOL' : body?.gradeBand === 'ELEMENTARY' ? 'ELEMENTARY' : null
  if (!nickname) return deny('Use a first name or nickname (letters only, up to 20).')
  if (!pin) return deny('The PIN needs exactly 4 numbers.')
  if (!gradeBand) return deny('Pick Sprouts or Trailblazers.')
  if (!isKidAvatar(body?.avatar)) return deny('Pick a picture.')
  const kid = await prisma.kidAccount.create({
    data: { familyId: family.id, nickname, gradeBand, avatar: body.avatar, pinHash: await bcrypt.hash(pin, 10) },
    select: { id: true },
  })
  return json({ success: true, id: kid.id })
}
