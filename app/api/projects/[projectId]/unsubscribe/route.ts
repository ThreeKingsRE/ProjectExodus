import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { validUnsubscribeToken } from '@/lib/projects/notify-server'

const page = (message: string, status = 200) => new NextResponse(
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Project Exodus</title></head><body style="font-family:Arial,sans-serif;max-width:480px;margin:15vh auto;padding:0 16px;line-height:1.5"><h1 style="font-size:22px">${message}</h1><p><a href="/">Back to Project Exodus</a></p></body></html>`,
  { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } },
)

// GET - The "stop these emails" link in a notice. The signed link is the proof, so no sign-in is needed.
export async function GET(request: NextRequest, { params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = await params
  const userId = request.nextUrl.searchParams.get('u') ?? ''
  const token = request.nextUrl.searchParams.get('t') ?? ''
  if (!validUnsubscribeToken(projectId, userId, token)) return page('That link is not valid.', 400)
  await prisma.projectMember.updateMany({ where: { projectId, userId }, data: { emailMuted: true } })
  return page('Done. You will not get these emails for this initiative. You can turn them back on from the team view.')
}
