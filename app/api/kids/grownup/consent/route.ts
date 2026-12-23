import { NextRequest } from 'next/server'
import { prisma } from '@/lib/kids/db'
import { rateLimitKey, rateLimitResponse } from '@/lib/rate-limit'
import { sendEmail, siteUrl } from '@/lib/email/send'
import { deny, json, requireGrownUp, sameOrigin } from '@/lib/kids/http'
import { newFamilyCode, newToken } from '@/lib/kids/session'
import { buildConsentEmail, NOTICE_VERSION, PENDING_CONSENT_DAYS } from '@/lib/kids/notice'
import { kidsUrl } from '@/lib/kids/site'

// Step 1 of parental consent ("email plus", 16 CFR 312.5(b)(2)(vi)): the grown-up has read the
// notice; we email it with a one-time confirm link to their verified address.
export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  const g = await requireGrownUp(request)
  if ('error' in g) return g.error
  const rl = await rateLimitKey(`kids-consent:${g.user.id}`, { id: 'kids-consent', limit: 3, windowSeconds: 3600 })
  if (!rl.success) return rateLimitResponse(rl.reset)
  const body = await request.json().catch(() => null)
  if (body?.readNotice !== true) return deny('Please read the notice first.')
  const classroomName = typeof body?.classroomName === 'string' ? body.classroomName.replace(/\s+/g, ' ').trim().slice(0, 60) || null : null

  const existing = await prisma.kidsFamily.findUnique({ where: { guardianId: g.user.id }, select: { status: true } })
  if (existing?.status === 'ACTIVE') return deny('Your family classroom is already set up.')

  const { token, hash } = newToken()
  const now = new Date()
  const expires = new Date(now.getTime() + PENDING_CONSENT_DAYS * 86400_000)
  const data = { consentTokenHash: hash, consentRequestedAt: now, consentExpiresAt: expires, classroomName, consentNoticeVersion: NOTICE_VERSION }
  if (existing) {
    await prisma.kidsFamily.update({ where: { guardianId: g.user.id }, data })
  } else {
    // Retry on the rare family-code collision
    for (let i = 0; ; i++) {
      try {
        await prisma.kidsFamily.create({ data: { ...data, guardianId: g.user.id, familyCode: newFamilyCode() } })
        break
      } catch (e) {
        if (i >= 3) throw e
      }
    }
  }
  const base = siteUrl()
  const confirmUrl = `${base}/kids/grown-ups/confirm#t=${token}`
  const noticeUrl = kidsUrl('/kids/privacy').startsWith('http') ? kidsUrl('/kids/privacy') : `${base}/kids/privacy`
  const email = buildConsentEmail(confirmUrl, noticeUrl, classroomName)
  const sent = await sendEmail({ to: g.user.email!, ...email })
  // Local development without Resend: print the link so the flow can be tried
  if (!sent.sent && process.env.NODE_ENV !== 'production') console.info('[kids] consent link (dev only):', confirmUrl)
  if (!sent.sent) return deny('We couldn\u2019t send the email just now. Please try again in a few minutes.', 502)
  return json({ success: true, sentTo: g.user.email })
}
