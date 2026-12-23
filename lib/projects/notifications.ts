import { prisma } from '@/lib/db'

// In-app notification switches for one initiative. They are stored as the opt-in columns on
// ProjectMember (notifyDiscussions, notifyResearch, notifyUpdates, notifyMentions). Email
// choices live separately (emailMuted and emailPrefs, see lib/projects/email-prefs.ts).

export type ProjectNotificationPref = 'DISCUSSIONS' | 'RESEARCH' | 'UPDATES' | 'MENTIONS'

type PrefColumn = 'notifyDiscussions' | 'notifyResearch' | 'notifyUpdates' | 'notifyMentions'

const COLUMN: Record<ProjectNotificationPref, PrefColumn> = {
  DISCUSSIONS: 'notifyDiscussions',
  RESEARCH: 'notifyResearch',
  UPDATES: 'notifyUpdates',
  MENTIONS: 'notifyMentions',
}

export const NOTIFICATION_PREF_SELECT = {
  notifyDiscussions: true,
  notifyResearch: true,
  notifyUpdates: true,
  notifyMentions: true,
} as const

type PrefRow = Record<PrefColumn, boolean>

/** The saved switches as { discussions: true, ... } (keys are the lower-case type names). */
export function readNotificationPreferences(row: PrefRow): Record<string, boolean> {
  return Object.fromEntries(
    (Object.keys(COLUMN) as ProjectNotificationPref[]).map((type) => [type.toLowerCase(), !!row[COLUMN[type]]])
  )
}

/**
 * Update the user's switches for one initiative. Accepts { discussions?, research?, updates?, mentions? };
 * unknown keys and non-boolean values are ignored. Returns false when the user isn't a member.
 */
export async function updateNotificationPreferences(
  projectId: string,
  userId: string,
  preferences: Record<string, unknown>
): Promise<boolean> {
  const data: Partial<PrefRow> = {}
  for (const type of Object.keys(COLUMN) as ProjectNotificationPref[]) {
    const value = preferences[type.toLowerCase()]
    if (typeof value === 'boolean') data[COLUMN[type]] = value
  }
  try {
    // updateMany: no row (not a member) is a plain false, not a thrown error
    const result = await prisma.projectMember.updateMany({
      where: { projectId, userId },
      data,
    })
    return result.count > 0
  } catch (error) {
    console.error('Error updating notification preferences:', error)
    return false
  }
}

/**
 * Available notification types for the preferences UI
 */
export function getNotificationTypes(): {
  type: ProjectNotificationPref
  label: string
  description: string
  defaultEnabled: boolean
}[] {
  return [
    {
      type: 'DISCUSSIONS',
      label: 'Discussions',
      description: 'New discussions and replies in this initiative',
      defaultEnabled: false,
    },
    {
      type: 'RESEARCH',
      label: 'Research',
      description: 'New research and comments on research',
      defaultEnabled: false,
    },
    {
      type: 'UPDATES',
      label: 'Initiative updates',
      description: 'Updates and milestones from the team',
      defaultEnabled: false,
    },
    {
      type: 'MENTIONS',
      label: 'Mentions',
      description: 'When someone mentions you',
      defaultEnabled: true,
    },
  ]
}
