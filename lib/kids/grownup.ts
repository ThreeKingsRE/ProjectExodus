import 'server-only'
import { prisma } from '@/lib/kids/db'
import { kidsCatalog } from './content'
export { cleanNickname, cleanPin, cleanNote, cleanDay, cleanTeacherNote } from './validate'

export const MAX_KIDS = 8
export const MAX_ASSIGNMENTS = 200
export const MAX_NOTES_PER_KID = 500

/** Everything the grown-up's Kids page shows, in one read. */
export async function loadDashboard(guardianId: string) {
  const family = await prisma.kidsFamily.findUnique({
    where: { guardianId },
    select: {
      id: true, familyCode: true, classroomName: true, status: true, consentRequestedAt: true, consentGivenAt: true, consentNoticeVersion: true,
      kids: {
        orderBy: { createdAt: 'asc' },
        select: {
          id: true, nickname: true, gradeBand: true, avatar: true, needsGrownUp: true, lockedUntil: true, lastActiveAt: true, createdAt: true,
          progress: { select: { topic: true, moduleSlug: true, lessonId: true, completedAt: true }, orderBy: { completedAt: 'desc' }, take: 1000 },
          notes: { select: { id: true, body: true, onDay: true, createdAt: true }, orderBy: [{ onDay: 'desc' }, { createdAt: 'desc' }], take: 30 },
        },
      },
      assignments: { orderBy: [{ dueOn: 'asc' }, { createdAt: 'asc' }], select: { id: true, kidId: true, topic: true, moduleSlug: true, note: true, dueOn: true, createdAt: true }, take: MAX_ASSIGNMENTS },
    },
  })
  return { family, catalog: family?.status === 'ACTIVE' ? kidsCatalog() : [] }
}
