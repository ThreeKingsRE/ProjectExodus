import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { loadPublicRecent } from '@/lib/career/server'
import CareerDashboard from './CareerDashboard'

export const metadata: Metadata = { title: 'My Career', robots: { index: false } }

export default async function MyCareerPage({ searchParams }: { searchParams: Promise<{ view?: string; post?: string }> }) {
  const sp = await searchParams
  const session = await auth()
  if (!session?.user?.id) redirect('/auth/signup?callbackUrl=/my/career')
  const recent = await loadPublicRecent().catch(() => [])
  return <CareerDashboard recent={recent} initialView={sp.view === 'page' ? 'page' : 'feed'} focusPost={sp.post === '1'} />
}
