import { prisma } from '@/lib/db'
import { isCollaborator, isFollower, isManagerAccess, type Access } from './access'
import type { MemberRole } from './files'
import { describeFileLink } from './files'
import { chooseLayout, fullFirst, parseLayout, type HomeCard, type Place } from './home-layout'
import { cardIsFull, isLate, oneLine, sortTodo, type HomeCards, type HomeData, type TodoItem } from './home'
import type { WorkspaceRole } from './workspace-nav'
import { LEVEL_INFO, contributionLevel, pointsToNext, spotsLeft } from './involvement'
import { userPoints } from './involvement-server'
import { isPublicProject } from './public-view'
import { showNewRiverknoll } from './riverknoll-release'
import { normalizeSurveyUrl } from './linked-text'
import { SOCIAL_PLATFORMS, readSocialLinks } from './social-links'

interface Ctx {
  projectId: string
  slug: string
  userId: string
  access: Access
  team: boolean
  manager: boolean
  isPublic: boolean
  layout: Record<string, unknown>
  now: Date
}

export const workspaceRole = (access: Access): WorkspaceRole => (isCollaborator(access) ? 'team' : isFollower(access) ? 'follower' : 'visitor')

const name = (user: { name: string | null } | null | undefined) => user?.name || 'Member'
/** Calendar items this person may see. The same rules as the Calendar and the public meetings list. */
const timelineVisible = (c: Ctx) => (c.team ? {} : { OR: [{ isPublic: true }, ...(c.isPublic ? [{ kind: 'EVENT' as const, isOpen: true }] : [])] })
const fileVisible = (c: Ctx) => (c.manager ? {} : c.team ? { viewAccess: { not: 'DRAFT' as const } } : { viewAccess: { in: ['MEMBERS' as const, 'PUBLIC' as const] } })
const startOfDay = (now: Date) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()))

/** One small, bounded read per card. Only the cards on a person's own dashboard are ever loaded. */
const LOAD: { [K in HomeCard]: (c: Ctx) => Promise<HomeCards[K]> } = {
  async todo(c) {
    const [tasks, polls, surveys, meetings, requests] = await Promise.all([
      c.team ? prisma.projectTimelineItem.findMany({
        where: { projectId: c.projectId, assigneeIds: { has: c.userId }, status: { not: 'DONE' }, kind: { not: 'EVENT' } },
        orderBy: [{ endAt: { sort: 'asc', nulls: 'last' } }], take: 12, select: { id: true, title: true, startAt: true, endAt: true, allDay: true, status: true },
      }) : [],
      prisma.projectPoll.findMany({
        where: { projectId: c.projectId, closed: false, votes: { none: { userId: c.userId } }, ...(c.team ? {} : { audience: 'FOLLOWERS' }) },
        orderBy: { createdAt: 'desc' }, take: 4, select: { id: true, question: true },
      }),
      prisma.projectSurvey.findMany({
        // Surveys hosted elsewhere are left out: the site can't tell whether someone has answered them.
        where: { projectId: c.projectId, status: 'OPEN', externalUrl: null, OR: [{ closesAt: null }, { closesAt: { gt: c.now } }], responses: { none: { respondentKey: `user:${c.userId}` } } },
        orderBy: { updatedAt: 'desc' }, take: 3, select: { id: true, title: true, closesAt: true },
      }),
      c.isPublic ? prisma.projectTimelineItem.findMany({
        where: { projectId: c.projectId, kind: 'EVENT', isOpen: true, startAt: { gt: c.now, lt: new Date(c.now.getTime() + 21 * 86400000) }, rsvps: { none: { userId: c.userId } } },
        orderBy: { startAt: 'asc' }, take: 3, select: { id: true, title: true, startAt: true, allDay: true },
      }) : [],
      c.manager ? prisma.projectJoinRequest.count({ where: { projectId: c.projectId, status: 'PENDING' } }) : 0,
    ])
    const items: TodoItem[] = [
      ...(requests > 0 ? [{ key: 'requests', kind: 'request' as const, title: requests === 1 ? 'Someone asked to join the team' : `${requests} people asked to join the team`, note: 'Approve or decline', go: { page: 'members' as const } }] : []),
      ...tasks.map((t: { id: string; title: string; startAt: Date | null; endAt: Date | null; allDay: boolean; status: string }) => {
        const due = t.endAt ?? t.startAt
        return { key: `task:${t.id}`, kind: 'task' as const, title: t.title, note: t.status === 'BLOCKED' ? 'Blocked' : t.status === 'IN_PROGRESS' ? 'In progress' : undefined, due: due?.toISOString() ?? null, allDay: t.allDay, overdue: isLate(due, t.allDay, c.now), taskId: t.id, go: { page: 'timeline' as const, item: t.id, on: due?.toISOString().slice(0, 10) } }
      }),
      ...meetings.map((m: { id: string; title: string; startAt: Date | null; allDay: boolean }) => ({ key: `meeting:${m.id}`, kind: 'meeting' as const, title: m.title, note: 'Say if you’re coming', due: m.startAt?.toISOString() ?? null, allDay: m.allDay, go: { page: 'overview' as const, anchor: 'meetings' } })),
      ...surveys.map((s: { id: string; title: string; closesAt: Date | null }) => ({ key: `survey:${s.id}`, kind: 'survey' as const, title: s.title, note: 'Survey to answer', due: s.closesAt?.toISOString() ?? null, go: { page: 'surveys' as const } })),
      ...polls.map((p: { id: string; question: string }) => ({ key: `poll:${p.id}`, kind: 'poll' as const, title: p.question, note: 'Poll to vote on', go: { page: 'overview' as const, anchor: 'get-involved' } })),
    ]
    return { items: sortTodo(items).slice(0, 8) }
  },

  async upcoming(c) {
    const today = startOfDay(c.now)
    const rows = await prisma.projectTimelineItem.findMany({
      where: { projectId: c.projectId, status: { not: 'DONE' }, AND: [timelineVisible(c), { OR: [{ startAt: { gte: today } }, { endAt: { gte: today } }] }] },
      orderBy: [{ startAt: { sort: 'asc', nulls: 'last' } }, { endAt: 'asc' }], take: 5,
      select: { id: true, kind: true, title: true, startAt: true, endAt: true, allDay: true, location: true, isOpen: true, assigneeIds: c.team, rsvps: { where: { userId: c.userId }, select: { id: true }, take: 1 } },
    })
    return {
      items: rows.map((r: any) => {
        const at = (r.startAt ?? r.endAt).toISOString()
        return {
          id: r.id, kind: r.kind, title: r.title, at, allDay: r.allDay, location: r.location, going: r.rsvps.length > 0, mine: c.team && r.assigneeIds.includes(c.userId),
          go: c.team ? { page: 'timeline', item: r.id, on: at.slice(0, 10) } : { page: 'overview', anchor: 'meetings' },
        }
      }),
    }
  },

  async updates(c) {
    const rows = await prisma.socialPost.findMany({
      where: { projectId: c.projectId, visibility: { in: c.team ? ['PUBLIC', 'FOLLOWERS_ONLY', 'PRIVATE'] : ['PUBLIC', 'FOLLOWERS_ONLY'] } },
      orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }], take: 3,
      select: { id: true, title: true, content: true, createdAt: true, isPinned: true, visibility: true, user: { select: { name: true } } },
    })
    return { items: rows.map((p: any) => ({ id: p.id, title: oneLine(p.title || p.content, 90), text: p.title ? oneLine(p.content) : '', by: name(p.user), at: p.createdAt.toISOString(), pinned: p.isPinned, audience: p.visibility })) }
  },

  async discussion(c) {
    const rows = await prisma.projectMessage.findMany({
      where: { projectId: c.projectId, ...(c.team ? {} : { channel: 'PUBLIC' }) }, orderBy: { createdAt: 'desc' }, take: 4,
      select: { id: true, content: true, channel: true, createdAt: true, user: { select: { name: true, image: true } } },
    })
    return { items: rows.map((m: any) => ({ id: m.id, text: oneLine(m.content, 140), by: name(m.user), image: m.user?.image ?? null, at: m.createdAt.toISOString(), channel: m.channel })) }
  },

  async files(c) {
    const where = { projectId: c.projectId, ...fileVisible(c) }
    const [rows, total] = await Promise.all([
      prisma.projectFile.findMany({ where, orderBy: [{ isPinned: 'desc' }, { updatedAt: 'desc' }], take: 6, select: { id: true, title: true, viewUrl: true, section: true, updatedAt: true, isPinned: true } }),
      prisma.projectFile.count({ where }),
    ])
    return {
      total,
      items: rows.map((f: any) => ({
        id: f.id, title: f.title, kind: describeFileLink(f.viewUrl).kind, section: f.section, at: f.updatedAt.toISOString(), pinned: f.isPinned,
        go: c.team ? { page: 'workspace', section: f.section, item: f.id } : { page: 'shared', item: f.id },
      })),
    }
  },

  async progress(c) {
    if (!c.team) return { tasks: { done: 0, total: 0 }, milestones: { done: 0, total: 0 }, late: 0, next: [] }
    const [groups, late, next] = await Promise.all([
      prisma.projectTimelineItem.groupBy({ by: ['kind', 'status'], where: { projectId: c.projectId, kind: { in: ['TASK', 'MILESTONE'] } }, _count: { _all: true } }),
      prisma.projectTimelineItem.count({ where: { projectId: c.projectId, kind: { in: ['TASK', 'MILESTONE'] }, status: { not: 'DONE' }, OR: [{ endAt: { lt: startOfDay(c.now) } }, { endAt: null, startAt: { lt: startOfDay(c.now) } }] } }),
      prisma.projectTimelineItem.findMany({ where: { projectId: c.projectId, kind: 'MILESTONE', status: { not: 'DONE' } }, orderBy: [{ startAt: { sort: 'asc', nulls: 'last' } }], take: 3, select: { id: true, title: true, startAt: true, endAt: true, allDay: true } }),
    ])
    const count = (kind: string) => {
      const rows = (groups as { kind: string; status: string; _count: { _all: number } }[]).filter(g => g.kind === kind)
      return { done: rows.filter(g => g.status === 'DONE').reduce((n, g) => n + g._count._all, 0), total: rows.reduce((n, g) => n + g._count._all, 0) }
    }
    return {
      tasks: count('TASK'), milestones: count('MILESTONE'), late,
      next: next.map((m: any) => { const at = m.endAt ?? m.startAt; return { id: m.id, title: m.title, at: at?.toISOString() ?? null, late: isLate(at, m.allDay, c.now) } }),
    }
  },

  async feedback(c) {
    const [onStory, onItems] = await Promise.all([
      prisma.projectSectionComment.findMany({ where: { projectId: c.projectId }, orderBy: { createdAt: 'desc' }, take: 5, select: { id: true, body: true, createdAt: true, sectionKey: true, sectionTitle: true, user: { select: { name: true } } } }),
      prisma.projectItemComment.findMany({ where: { projectId: c.projectId }, orderBy: { createdAt: 'desc' }, take: 10, select: { id: true, body: true, createdAt: true, targetType: true, targetId: true, user: { select: { name: true } } } }),
    ])
    // A comment shows only when this person may see the file or calendar item it is about.
    const ids = (type: string) => [...new Set(onItems.filter((i: any) => i.targetType === type).map((i: any) => i.targetId as string))] as string[]
    const [fileIds, timelineIds] = [ids('FILE'), ids('TIMELINE_ITEM')]
    const [files, timeline] = await Promise.all([
      fileIds.length ? prisma.projectFile.findMany({ where: { projectId: c.projectId, id: { in: fileIds }, ...fileVisible(c) }, select: { id: true, title: true, section: true } }) : [],
      timelineIds.length ? prisma.projectTimelineItem.findMany({ where: { projectId: c.projectId, id: { in: timelineIds }, ...(c.team ? {} : { isPublic: true }) }, select: { id: true, title: true, startAt: true, endAt: true } }) : [],
    ])
    const about = new Map<string, HomeCards['feedback']['items'][number]['go'] & { title: string }>()
    for (const f of files as any[]) about.set(f.id, { title: f.title, ...(c.team ? { page: 'workspace', section: f.section, item: f.id } : { page: 'shared', item: f.id }) })
    for (const t of timeline as any[]) about.set(t.id, { title: t.title, ...(c.team ? { page: 'timeline', item: t.id, on: (t.startAt ?? t.endAt)?.toISOString().slice(0, 10) } : { page: 'shared', item: t.id }) })
    const rows = [
      ...onStory.map((s: any) => ({ id: s.id, text: oneLine(s.body), by: name(s.user), at: s.createdAt.toISOString(), where: s.sectionTitle, go: { page: 'overview' as const, anchor: `comments-${s.sectionKey}` } })),
      ...onItems.flatMap((i: any) => { const on = about.get(i.targetId); if (!on) return []; const { title, ...go } = on; return [{ id: i.id, text: oneLine(i.body), by: name(i.user), at: i.createdAt.toISOString(), where: title, go }] }),
    ]
    return { items: rows.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 4) }
  },

  async decisions(c) {
    const where = { projectId: c.projectId, ...(c.team ? {} : { isPublic: true }) }
    const [decisions, changes] = await Promise.all([
      prisma.projectDecision.findMany({ where, orderBy: { decidedAt: 'desc' }, take: 4, select: { id: true, title: true, outcome: true, status: true, decidedAt: true } }),
      // Each decision also writes a line in the change log; showing both would say it twice.
      prisma.projectChange.findMany({ where: { ...where, kind: { not: 'DECISION' } }, orderBy: { createdAt: 'desc' }, take: 4, select: { id: true, summary: true, reason: true, createdAt: true } }),
    ])
    const rows: HomeCards['decisions']['items'] = [
      ...decisions.map((d: any) => ({ id: d.id, kind: 'decision' as const, title: d.title, note: oneLine(d.outcome, 120), at: d.decidedAt.toISOString(), status: d.status })),
      ...changes.map((x: any) => ({ id: x.id, kind: 'change' as const, title: oneLine(x.summary, 120), note: x.reason ? oneLine(x.reason, 120) : null, at: x.createdAt.toISOString() })),
    ]
    return { items: rows.sort((a, b) => b.at.localeCompare(a.at)).slice(0, 4) }
  },

  async involved(c) {
    const [polls, needs] = await Promise.all([
      prisma.projectPoll.findMany({ where: { projectId: c.projectId, closed: false, ...(c.team ? {} : { audience: 'FOLLOWERS' }) }, orderBy: { createdAt: 'desc' }, take: 3, select: { id: true, question: true, _count: { select: { votes: true } }, votes: { where: { userId: c.userId }, select: { id: true }, take: 1 } } }),
      prisma.projectVolunteerNeed.findMany({ where: { projectId: c.projectId, closed: false }, orderBy: { createdAt: 'desc' }, take: 3, select: { id: true, title: true, spots: true, _count: { select: { signups: true } }, signups: { where: { userId: c.userId }, select: { id: true }, take: 1 } } }),
    ])
    return {
      polls: polls.map((p: any) => ({ id: p.id, question: p.question, votes: p._count.votes, voted: p.votes.length > 0 })),
      needs: needs.map((n: any) => ({ id: n.id, title: n.title, left: spotsLeft(n, n._count.signups), mine: n.signups.length > 0 })),
    }
  },

  async people(c) {
    const [rows, groups, { points, confirmedDonor }] = await Promise.all([
      prisma.projectMember.findMany({ where: { projectId: c.projectId, role: { not: 'VIEWER' } }, orderBy: { role: 'desc' }, take: 6, select: { id: true, role: true, user: { select: { name: true, image: true } } } }),
      prisma.projectMember.groupBy({ by: ['role'], where: { projectId: c.projectId }, _count: { _all: true } }),
      userPoints(c.projectId, c.userId),
    ])
    const counts = groups as { role: string; _count: { _all: number } }[]
    const level = contributionLevel({ access: c.access, points, confirmedDonor })
    const next = pointsToNext(level, points)
    return {
      items: rows.map((m: any) => ({ id: m.id, name: name(m.user), image: m.user?.image ?? null, role: m.role })),
      total: counts.reduce((n, g) => n + g._count._all, 0), team: counts.filter(g => g.role !== 'VIEWER').reduce((n, g) => n + g._count._all, 0),
      standing: { label: LEVEL_INFO[level].label, blurb: LEVEL_INFO[level].blurb, points, next: next ? { label: LEVEL_INFO[next.level].label, needed: next.needed } : null },
    }
  },

  async links(c) {
    const social = readSocialLinks(c.layout)
    const survey = normalizeSurveyUrl(c.layout.surveyUrl)
    const donate = normalizeSurveyUrl(c.layout.donateUrl)
    return {
      items: [
        // Followers of most initiatives already read the same story on the About page.
        ...(c.isPublic && showNewRiverknoll(c.slug) ? [{ label: 'Public page', href: `/initiatives/${encodeURIComponent(c.slug)}`, outside: false }]
          : c.isPublic && c.team ? [{ label: 'Public page', href: `/initiatives/${encodeURIComponent(c.slug)}?preview=public`, outside: false }] : []),
        ...(survey ? [{ label: 'Take the survey', href: survey, outside: true }] : []),
        ...(donate ? [{ label: 'Donate', href: donate, outside: true }] : []),
        ...SOCIAL_PLATFORMS.flatMap(p => (social[p.id] ? [{ label: p.label, href: social[p.id] as string, outside: true }] : [])),
      ],
    }
  },

  async learning(c) {
    if (!c.team) return { done: 0, total: 0, next: [] }
    const finished = { userId: c.userId, completedAt: { not: null } }
    const [total, done, next] = await Promise.all([
      prisma.projectLearningModule.count({ where: { projectId: c.projectId } }),
      prisma.projectLearningModule.count({ where: { projectId: c.projectId, progress: { some: finished } } }),
      prisma.projectLearningModule.findMany({ where: { projectId: c.projectId, progress: { none: finished } }, orderBy: { order: 'asc' }, take: 3, select: { id: true, title: true } }),
    ])
    return { done, total, next }
  },
}

async function loadCards(c: Ctx, cards: HomeCard[]): Promise<Partial<HomeCards>> {
  const loaded = await Promise.all(cards.map(async id => {
    try { return [id, await LOAD[id](c)] as const }
    catch (error) { console.error(`Dashboard card "${id}" failed:`, error); return null } // One broken card never takes the page down.
  }))
  return Object.fromEntries(loaded.filter((row): row is NonNullable<typeof row> => row !== null)) as Partial<HomeCards>
}

/** Who is asking, their saved layout and the initiative's settings, in one read. */
async function readContext(where: { id: string } | { slug: string }, userId: string) {
  const project = await prisma.project.findUnique({
    where, select: { id: true, slug: true, creatorId: true, visibility: true, layoutConfig: true, members: { where: { userId }, select: { role: true, layoutPreferences: true }, take: 1 } },
  })
  if (!project) return null
  const member = project.members[0] as { role: string; layoutPreferences: unknown } | undefined
  const access: Access = { userId, role: (member?.role as MemberRole | undefined) ?? null, isCreator: project.creatorId === userId }
  const layout = (project.layoutConfig ?? {}) as Record<string, unknown>
  const role = workspaceRole(access)
  const ctx: Ctx = { projectId: project.id, slug: project.slug, userId, access, team: role === 'team', manager: isManagerAccess(access), isPublic: isPublicProject(project), layout, now: new Date() }
  return { ctx, role, member, mine: (member?.layoutPreferences as { home?: unknown } | null | undefined)?.home }
}

/** The whole dashboard for one person, or just the named cards. Null when they are not a member or follower. */
export async function loadHome(where: { id: string } | { slug: string }, userId: string, only?: HomeCard[]): Promise<HomeData | null> {
  const found = await readContext(where, userId)
  if (!found || found.role === 'visitor') return null
  const { ctx, role, mine } = found
  const everyone = (ctx.layout.homeLayout as { team?: unknown; follower?: unknown } | undefined)?.[role]
  const chosen = chooseLayout({ mine, everyone, role })
  const cards = await loadCards(ctx, only ?? chosen.map(p => p.id))
  const arranged = !!(parseLayout(mine) ?? parseLayout(everyone))
  const layout = arranged || only ? chosen : fullFirst(chosen, id => cardIsFull(cards, id))
  return { role, layout, custom: parseLayout(mine) !== null, canSetForEveryone: ctx.manager, cards, loadedAt: ctx.now.toISOString() }
}

export type SaveResult = 'saved' | 'not-found' | 'forbidden' | 'no-place'

/** Keep a person's arrangement (null clears it), or set the starting one for the whole team. */
export async function saveHomeLayout(projectId: string, userId: string, places: Place[] | null, forEveryone: boolean): Promise<SaveResult> {
  const found = await readContext({ id: projectId }, userId)
  if (!found || found.role === 'visitor') return 'not-found'
  const { ctx, member } = found
  if (forEveryone) {
    if (!ctx.manager) return 'forbidden'
    const saved = (ctx.layout.homeLayout ?? {}) as Record<string, unknown>
    await prisma.project.update({ where: { id: projectId }, data: { layoutConfig: { ...ctx.layout, homeLayout: { ...saved, team: places } } as object }, select: { id: true } })
    return 'saved'
  }
  if (!member) return 'no-place' // An owner without a member row: the browser keeps the layout instead.
  const { home: _old, ...rest } = (member.layoutPreferences ?? {}) as Record<string, unknown>
  await prisma.projectMember.update({ where: { projectId_userId: { projectId, userId } }, data: { layoutPreferences: (places ? { ...rest, home: places } : rest) as object }, select: { id: true } })
  return 'saved'
}
