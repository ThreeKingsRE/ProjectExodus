import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { sendEmail } from '@/lib/email/send'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { escapeHtml } from '@/lib/article/contentSecurity'

/**
 * Contact form. Sends the message to the site's admins by email (CONTACT_EMAIL
 * if set, otherwise every ADMIN / SUPER_ADMIN account). Nothing is stored (the schema has no
 * table for contact messages), so when email can't go out the visitor is told plainly that the
 * message was not sent; the form keeps their text so they can try again.
 */
const NOT_SENT = 'Your message was not sent, and it is not saved anywhere. Your text is still in the form, so please try again in a little while.'
const LIMITS = { name: 120, email: 254, subject: 200, message: 5000 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function clean(value: unknown, max: number) {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

async function recipients(): Promise<string[]> {
  const configured = (process.env.CONTACT_EMAIL || '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => EMAIL_RE.test(s))
  if (configured.length) return configured
  const admins = await prisma.user.findMany({
    where: { role: { in: ['ADMIN', 'SUPER_ADMIN'] } },
    select: { email: true },
    take: 10,
  })
  return admins.map((a: { email: string | null }) => a.email).filter((e: string | null): e is string => !!e && EMAIL_RE.test(e))
}

export async function POST(request: NextRequest) {
  const limit = await rateLimit(request, { id: 'contact', limit: 5, windowSeconds: 3600 })
  if (!limit.success) return rateLimitResponse(limit.reset)

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 })
  }

  // Honeypot field: real visitors never fill it in.
  if (clean(body.website, 200)) return NextResponse.json({ success: true })

  const name = clean(body.name, LIMITS.name)
  const email = clean(body.email, LIMITS.email)
  const subject = clean(body.subject, LIMITS.subject)
  const message = clean(body.message, LIMITS.message)

  if (!name || !email || !subject || !message) {
    return NextResponse.json({ success: false, error: 'Please fill in every field.' }, { status: 400 })
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ success: false, error: 'Please enter a valid email address.' }, { status: 400 })
  }

  try {
    const to = await recipients()
    if (!to.length) {
      console.error('[contact] no recipient: set CONTACT_EMAIL or give an account the ADMIN role')
      return NextResponse.json({ success: false, error: NOT_SENT, notSent: true }, { status: 503 })
    }

    const text = `New message from the Projxodus contact form\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}\n`
    const html = `<p><strong>New message from the Projxodus contact form</strong></p>
<p>Name: ${escapeHtml(name)}<br>Email: ${escapeHtml(email)}<br>Subject: ${escapeHtml(subject)}</p>
<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`

    const results = await Promise.all(
      to.map((addr) => sendEmail({ to: addr, subject: `[Contact] ${subject}`, html, text }))
    )
    if (!results.some((r) => r.sent)) {
      console.error('[contact] email provider did not send the message')
      return NextResponse.json({ success: false, error: NOT_SENT, notSent: true }, { status: 503 })
    }
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[contact] failed:', err)
    return NextResponse.json({ success: false, error: NOT_SENT, notSent: true }, { status: 500 })
  }
}
