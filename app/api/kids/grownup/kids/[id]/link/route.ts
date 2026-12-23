import { NextRequest } from 'next/server'
import { prisma } from '@/lib/kids/db'
import { rateLimitKey, rateLimitResponse } from '@/lib/rate-limit'
import { siteUrl } from '@/lib/email/send'
import { deny, json, requireGrownUp, sameOrigin } from '@/lib/kids/http'
import { newToken } from '@/lib/kids/session'
import { kidsOrigin } from '@/lib/kids/site'

type Ctx = { params: Promise<{ id: string }> }

// "Sign in on this device": a link that works once, for 10 minutes. For kids too young for a PIN.
export async function POST(request: NextRequest, ctx: Ctx) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  const g = await requireGrownUp(request)
  if ('error' in g) return g.error
  const { id } = await ctx.params
  const rl = await rateLimitKey(`kids-link-make:${g.user.id}`, { id: 'kids-link-make', limit: 30, windowSeconds: 3600 })
  if (!rl.success) return rateLimitResponse(rl.reset)
  const kid = await prisma.kidAccount.findFirst({ where: { id, family: { guardianId: g.user.id, status: 'ACTIVE' } }, select: { id: true } })
  if (!kid) return deny('Not found.', 404)
  const { token, hash } = newToken()
  const expiresAt = new Date(Date.now() + 10 * 60_000)
  await prisma.$transaction([
    // Clean up this kid's old links while we're here
    prisma.kidSignInToken.deleteMany({ where: { kidId: kid.id, expiresAt: { lt: new Date() } } }),
    prisma.kidSignInToken.create({ data: { kidId: kid.id, tokenHash: hash, expiresAt } }),
  ])
  const origin = kidsOrigin() || siteUrl()
  return json({ success: true, url: `${origin}/kids/start#t=${token}`, expiresAt })
}
