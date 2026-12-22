import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { validWeeklyStopToken } from '@/lib/projects/weekly-summary-server'

const page = (heading: string, body = '', status = 200) => new NextResponse(
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Project Exodus</title></head><body style="font-family:Arial,sans-serif;max-width:480px;margin:15vh auto;padding:0 16px;line-height:1.5"><h1 style="font-size:22px">${heading}</h1>${body}<p><a href="/">Back to Project Exodus</a></p></body></html>`,
  { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } },
)

const signed = (request: NextRequest) => {
  const userId = request.nextUrl.searchParams.get('u') ?? ''
  return validWeeklyStopToken(userId, request.nextUrl.searchParams.get('t') ?? '') ? userId : null
}

// The "stop the weekly summary" link. The signed link is the proof, so no sign-in is needed. Opening it only
// asks: mail scanners open every link in a message, and that must not unsubscribe anyone.
export async function GET(request: NextRequest) {
  if (!signed(request)) return page('That link is not valid.', '', 400)
  return page('Stop the weekly summary?', '<p>You will stop getting emails about the initiatives in it. You still follow them.</p><form method="post"><button type="submit" style="padding:10px 16px;background:#2f6b3c;color:#fff;border:0;border-radius:6px;font-size:16px;cursor:pointer">Stop the weekly summary</button></form>')
}

export async function POST(request: NextRequest) {
  const userId = signed(request)
  if (!userId) return page('That link is not valid.', '', 400)
  await prisma.projectMember.updateMany({ where: { userId, emailPrefs: { path: ['delivery'], equals: 'weekly' } }, data: { emailMuted: true } })
  return page('Done. The weekly summary is off.', '<p>You can turn it back on in <a href="/settings">Settings</a>.</p>')
}
