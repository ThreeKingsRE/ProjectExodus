import { NextRequest, NextResponse } from 'next/server'
import { deny, sameOrigin } from '@/lib/kids/http'
import { clearKidCookie } from '@/lib/kids/signin'

export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return deny('Not allowed.', 403)
  return clearKidCookie(NextResponse.json({ success: true }, { headers: { 'Cache-Control': 'no-store' } }))
}
