import { NextRequest, NextResponse } from 'next/server'
import { sendReminders } from '@/lib/meetings/server'
import { sendInitiativeMeetingReminders } from '@/lib/projects/meeting-reminders-server'
import { isCronAuthorized } from '@/lib/http/cron-auth'

export const maxDuration = 300

// Morning reminders for members who opted in, independent of calendar imports.
export async function GET(request: NextRequest) {
  if (!isCronAuthorized(request.headers.get('authorization'))) {
    return NextResponse.json({ success: false, error: 'Not allowed.' }, { status: 401 })
  }
  const reminders = await sendReminders()
  // Initiative meetings people RSVPed to. A failure here must not hide the result above.
  const initiatives = await sendInitiativeMeetingReminders().catch((error) => {
    console.error('Initiative meeting reminders failed:', error)
    return null
  })
  return NextResponse.json({ success: true, reminders, initiatives })
}
