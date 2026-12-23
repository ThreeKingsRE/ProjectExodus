import { NextRequest } from 'next/server'
import { prisma } from '@/lib/kids/db'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { deny, json, sameOrigin } from '@/lib/kids/http'
import { normalizeFamilyCode } from '@/lib/kids/session'

// Step 1 of a kid's sign-in: the family code shows that family's kids (picture and nickname only).
export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  const rl = await rateLimit(request, { id: 'kids-family-code', limit: 15, windowSeconds: 600 })
  if (!rl.success) return rateLimitResponse(rl.reset)
  const body = await request.json().catch(() => null)
  const code = normalizeFamilyCode(body?.familyCode)
  if (!code) return deny('That code needs 8 letters and numbers. Ask your grown-up!')
  const family = await prisma.kidsFamily.findUnique({
    where: { familyCode: code },
    select: { status: true, kids: { select: { id: true, nickname: true, avatar: true }, orderBy: { createdAt: 'asc' } } },
  })
  if (!family || family.status !== 'ACTIVE' || family.kids.length === 0) {
    return deny('We couldn\u2019t find that code. Check it with your grown-up!', 404)
  }
  return json({ success: true, kids: family.kids })
}
