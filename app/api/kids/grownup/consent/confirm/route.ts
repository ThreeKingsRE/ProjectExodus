import { NextRequest } from 'next/server'
import { prisma } from '@/lib/kids/db'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { sendEmail, siteUrl } from '@/lib/email/send'
import { deny, json, sameOrigin } from '@/lib/kids/http'
import { hashToken } from '@/lib/kids/session'
import { buildConsentConfirmedEmail } from '@/lib/kids/notice'

// Step 2: the grown-up opened the emailed link. That proves the inbox; we mark consent and send
// the confirming email (the "plus"), which says how to take consent back.
export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  const rl = await rateLimit(request, { id: 'kids-consent-confirm', limit: 10, windowSeconds: 600 })
  if (!rl.success) return rateLimitResponse(rl.reset)
  const body = await request.json().catch(() => null)
  const token = typeof body?.token === 'string' && body.token.length <= 100 ? body.token : ''
  if (!token) return deny('This link is missing a piece. Open it again from the email.')
  const family = await prisma.kidsFamily.findUnique({
    where: { consentTokenHash: hashToken(token) },
    select: { id: true, status: true, consentExpiresAt: true, guardian: { select: { email: true } } },
  })
  if (!family) return deny('This link was already used or is no longer valid.', 410)
  if (!family.consentExpiresAt || family.consentExpiresAt < new Date()) return deny('This link has run out. Ask for a new one on your Kids page.', 410)
  await prisma.kidsFamily.update({
    where: { id: family.id },
    data: { status: 'ACTIVE', consentGivenAt: new Date(), consentMethod: 'email-plus', consentTokenHash: null, consentExpiresAt: null },
  })
  if (family.guardian.email) {
    await sendEmail({ to: family.guardian.email, ...buildConsentConfirmedEmail(`${siteUrl()}/my/kids`) })
  }
  return json({ success: true })
}
