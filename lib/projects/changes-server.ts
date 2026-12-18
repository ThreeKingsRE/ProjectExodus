import { prisma } from '@/lib/db'
import { notifyInitiative } from './notify-server'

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
      // Followers and the team get a note and, unless they turned it off, an email. Decisions email at once;
      // other plan updates email at most once a day per person, so a busy day does not flood anyone.
      notifyInitiative({
        projectId: e.projectId, actorId: e.userId, kind: e.kind === 'DECISION' ? 'DECISION' : 'CHANGE',
        title: e.summary, detail: e.reason, audience: 'followers_and_team',
        anchor: e.kind === 'DECISION' ? '#decisions' : '#change-log', emailOncePerHours: e.kind === 'DECISION' ? undefined : 24,
      })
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
