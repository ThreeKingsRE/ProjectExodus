import { NextRequest } from 'next/server'
import { prisma } from '@/lib/kids/db'
import { deny, json, requireGrownUp, sameOrigin } from '@/lib/kids/http'
import { loadDashboard } from '@/lib/kids/grownup'

export async function GET(request: NextRequest) {
  const g = await requireGrownUp(request)
  if ('error' in g) return g.error
  return json({ success: true, ...(await loadDashboard(g.user.id)) })
}

// Take back consent: deletes the family classroom, every kid, their progress and the plan.
export async function DELETE(request: NextRequest) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  const g = await requireGrownUp(request)
  if ('error' in g) return g.error
  await prisma.kidsFamily.deleteMany({ where: { guardianId: g.user.id } })
  return json({ success: true })
}
