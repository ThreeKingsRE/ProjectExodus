import { NextRequest } from 'next/server'
import { prisma } from '@/lib/kids/db'
import { deny, json, requireGrownUp, sameOrigin } from '@/lib/kids/http'

type Ctx = { params: Promise<{ id: string }> }

export async function DELETE(request: NextRequest, ctx: Ctx) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  const g = await requireGrownUp(request)
  if ('error' in g) return g.error
  const { id } = await ctx.params
  const r = await prisma.kidAssignment.deleteMany({ where: { id, family: { guardianId: g.user.id } } })
  if (r.count === 0) return deny('Not found.', 404)
  return json({ success: true })
}
