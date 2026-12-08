import type { Metadata } from 'next'
import MeetingsHome from '@/components/meetings/MeetingsHome'

export const metadata: Metadata = {
  title: 'Meetings',
  description: 'Government meetings added by Project Exodus members: schedules, how to join, and the agendas, minutes and recordings after. Find your town, follow it, and add the meetings you know about.',
}

export default function MeetingsPage() {
  return <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]"><MeetingsHome /></div>
}
