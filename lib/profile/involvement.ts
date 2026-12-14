import { prisma } from '@/lib/db'
import { isPublicProject } from '@/lib/projects/public-view'
import { contributionLevel, type Level } from '@/lib/projects/involvement'
import type { MemberRole } from '@/lib/projects/files'

export interface ProfileInitiative { name: string; slug: string; level: Level; points: number }
export interface ProfileMeeting { id: string; title: string; startAt: string; initiative: { name: string; slug: string } }
export interface ProfileInvolvement {
  initiatives: ProfileInitiative[]
  attendedCount: number
  attended: ProfileMeeting[]
  /** Only for the person looking at their own profile. */
  upcoming: ProfileMeeting[]
}

const RANK: Record<Level, number> = { STAKEHOLDER: 0, BUILDER: 1, FOLLOWER: 2, VIEWER: 3 }

/**
 * What a person does in initiatives: their level in each public initiative and the meetings
 * they showed up to. Others see only public initiatives and meetings already held; upcoming RSVPs
 * (someone's plans) are shown only to the person themselves.
 */
export async function loadProfileInvolvement(userId: string, isOwnProfile: boolean): Promise<ProfileInvolvement> {
  const [memberships, contributions, donors, rsvps] = await Promise.all([
    prisma.projectMember.findMany({
      where: { userId },
      select: { role: true, project: { select: { id: true, name: true, slug: true, creatorId: true, visibility: true, layoutConfig: true } } },
      take: 100,
    }),
    prisma.projectContribution.groupBy({ by: ['projectId'], where: { userId }, _sum: { points: true } }),
    prisma.projectContribution.groupBy({ by: ['projectId'], where: { userId, type: 'DONATION_CONFIRMED' }, _count: { _all: true } }),
    prisma.projectTimelineRsvp.findMany({
      where: { userId, item: { startAt: { not: null }, kind: 'EVENT' } },
      orderBy: { item: { startAt: 'desc' } },
      take: 100,
      select: { item: { select: { id: true, title: true, startAt: true, endAt: true, isOpen: true, project: { select: { name: true, slug: true, visibility: true, layoutConfig: true } } } } },
    }),
  ])
  const points = new Map<string, number>(contributions.map((c: { projectId: string; _sum: { points: number | null } }) => [c.projectId, c._sum.points ?? 0]))
  const donated = new Set<string>(donors.map((d: { projectId: string }) => d.projectId))

  const initiatives: ProfileInitiative[] = memberships
    .filter((m: any) => isPublicProject(m.project))
    .map((m: any) => {
      const pts = points.get(m.project.id) ?? 0
      const level = contributionLevel({ access: { userId, role: m.role as MemberRole, isCreator: m.project.creatorId === userId }, points: pts, confirmedDonor: donated.has(m.project.id) })
      return { name: m.project.name as string, slug: m.project.slug as string, level, points: pts }
    })
    .sort((a: ProfileInitiative, b: ProfileInitiative) => RANK[a.level] - RANK[b.level] || b.points - a.points)

  const now = Date.now()
  const shown = rsvps
    .map((r: any) => r.item)
    .filter((i: any) => isPublicProject(i.project) && (i.isOpen || isOwnProfile))
    .map((i: any) => ({ id: i.id as string, title: i.title as string, startAt: new Date(i.startAt).toISOString(), ended: new Date(i.endAt ?? i.startAt).getTime() < now, initiative: { name: i.project.name as string, slug: i.project.slug as string } }))
  const past = shown.filter((i: any) => i.ended)
  const strip = ({ ended: _ended, ...m }: any): ProfileMeeting => m
  return {
    initiatives,
    attendedCount: past.length,
    attended: past.slice(0, 5).map(strip),
    upcoming: isOwnProfile ? shown.filter((i: any) => !i.ended).reverse().slice(0, 5).map(strip) : [],
  }
}
