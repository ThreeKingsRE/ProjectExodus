import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth } from '@/auth'
import { prisma } from '@/lib/db/prisma'
import { COMMANDMENTS, type CommandmentSlug } from '@/lib/commandments'
import ArchetypeSurvey from './ArchetypeSurvey'

export const metadata: Metadata = { title: 'Your Projxodus archetype', robots: { index: false } }

export default async function ArchetypePage() {
  const session = await auth()
  if (!session?.user?.id) redirect('/auth/signup?callbackUrl=/my/archetype')
  const u = await prisma.user.findUnique({ where: { id: session.user.id }, select: { guardianArchetype: true } })
  const current = u?.guardianArchetype && u.guardianArchetype in COMMANDMENTS ? (u.guardianArchetype as CommandmentSlug) : null
  return <ArchetypeSurvey current={current} />
}
