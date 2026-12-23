import { prisma } from '@/lib/db'
import { existsSync } from 'fs'
import { unlink } from 'fs/promises'
import { join } from 'path'

// One run handles at most this many accounts; the rest wait for the next day's run.
const BATCH = 100

async function removeLocalResume(resume: string | null) {
  if (!resume || !resume.startsWith('/uploads/resumes/')) return
  // Uploads were written under uploads/ (older code looked in public/uploads/). Try both.
  // On Vercel the disk is read-only and the files aren't there, so this is best effort.
  for (const base of [join(process.cwd(), 'public'), process.cwd()]) {
    const path = join(base, resume)
    try {
      if (existsSync(path)) await unlink(path)
    } catch (error) {
      console.error('Could not remove a resume file during purge:', error)
    }
  }
}

export async function purgeScheduledDeletions() {
  const now = new Date()

  const users: { id: string; resume: string | null }[] = await prisma.user.findMany({
    where: {
      deletionStatus: 'REQUESTED',
      deletionScheduledFor: { lte: now },
    },
    select: {
      id: true,
      resume: true,
    },
    take: BATCH,
  })

  let deleted = 0
  let failed = 0

  for (const user of users) {
    try {
      await removeLocalResume(user.resume)
      // deleteMany: an account already removed some other way is not an error, and a
      // request cancelled since the read above is left alone.
      const result = await prisma.user.deleteMany({ where: { id: user.id, deletionStatus: 'REQUESTED' } })
      deleted += result.count
    } catch (error) {
      // One account that can't be deleted must not stop the others
      failed++
      console.error(`Purge failed for account ${user.id}:`, error)
    }
  }

  return { deleted, failed }
}
