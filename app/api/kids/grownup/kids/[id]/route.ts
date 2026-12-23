import { NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from '@/lib/kids/db'
import { deny, json, requireGrownUp, sameOrigin } from '@/lib/kids/http'
import { cleanNickname, cleanPin } from '@/lib/kids/grownup'
import { isKidAvatar } from '@/lib/kids/avatars'

type Ctx = { params: Promise<{ id: string }> }

async function ownKid(guardianId: string, id: string) {
  return prisma.kidAccount.findFirst({ where: { id, family: { guardianId } }, select: { id: true } })
}

// Change a kid: nickname, picture, level, a new PIN, wake a napping sign-in, or sign out everywhere.
export async function PATCH(request: NextRequest, ctx: Ctx) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  const g = await requireGrownUp(request)
  if ('error' in g) return g.error
  const { id } = await ctx.params
  if (!(await ownKid(g.user.id, id))) return deny('Not found.', 404)
  const body = await request.json().catch(() => ({}))
  const data: Record<string, unknown> = {}
  if (body.nickname !== undefined) {
    const n = cleanNickname(body.nickname)
    if (!n) return deny('Use a first name or nickname (letters only, up to 20).')
    data.nickname = n
  }
  if (body.avatar !== undefined) {
    if (!isKidAvatar(body.avatar)) return deny('Pick a picture.')
    data.avatar = body.avatar
  }
  if (body.gradeBand !== undefined) {
    if (body.gradeBand !== 'ELEMENTARY' && body.gradeBand !== 'MIDDLE_SCHOOL') return deny('Pick Sprouts or Trailblazers.')
    data.gradeBand = body.gradeBand
  }
  if (body.pin !== undefined) {
    const pin = cleanPin(body.pin)
    if (!pin) return deny('The PIN needs exactly 4 numbers.')
    data.pinHash = await bcrypt.hash(pin, 10)
    data.failedPinCount = 0
    data.lockedUntil = null
    data.needsGrownUp = false
  }
  if (body.unlock === true) Object.assign(data, { failedPinCount: 0, lockedUntil: null, needsGrownUp: false })
  // Any change to who they are, a new PIN, or "sign out everywhere" ends their sessions
  if (body.signOutEverywhere === true || data.pinHash || data.nickname || data.avatar || data.gradeBand) {
    data.sessionVersion = { increment: 1 }
  }
  if (Object.keys(data).length === 0) return deny('Nothing to change.')
  await prisma.kidAccount.update({ where: { id }, data })
  return json({ success: true })
}

// Delete a kid and everything kept about them.
export async function DELETE(request: NextRequest, ctx: Ctx) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  const g = await requireGrownUp(request)
  if ('error' in g) return g.error
  const { id } = await ctx.params
  if (!(await ownKid(g.user.id, id))) return deny('Not found.', 404)
  await prisma.kidAccount.delete({ where: { id } })
  return json({ success: true })
}
