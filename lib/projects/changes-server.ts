import { prisma } from '@/lib/db'

interface Entry {
  projectId: string; userId: string; kind: 'STORY' | 'FILE' | 'DECISION' | 'SETTING'
  summary: string; reason?: string | null; before?: string | null; after?: string | null; isPublic: boolean
}

/** Record a change. Never blocks the action it describes. When it is public, followers are told. */
export async function logChange(e: Entry): Promise<void> {
  try {
    await prisma.projectChange.create({
      data: { projectId: e.projectId, userId: e.userId, kind: e.kind, summary: e.summary.slice(0, 300), reason: e.reason ?? null, before: e.before?.slice(0, 20000) ?? null, after: e.after?.slice(0, 20000) ?? null, isPublic: e.isPublic },
    })
    if (e.isPublic) {
      const followers: { userId: string }[] = await prisma.projectMember.findMany({ where: { projectId: e.projectId, role: 'VIEWER', userId: { not: e.userId } }, select: { userId: true }, take: 500 })
      if (followers.length) {
        await prisma.projectNotification.createMany({
          data: followers.map(f => ({ projectId: e.projectId, userId: f.userId, type: 'PROJECT_ANNOUNCEMENT' as const, title: e.summary.slice(0, 120), content: e.reason ?? null })),
        })
      }
    }
  } catch (err) {
    console.error('Could not record the change:', err)
  }
}

/** Approvals the owner asked for before a file can go Public (0 = none). */
export function approvalsNeededFrom(layoutConfig: unknown): number {
  const n = Number((layoutConfig as Record<string, unknown> | null)?.approvalsNeeded)
  return Number.isInteger(n) && n > 0 && n <= 10 ? n : 0
}
