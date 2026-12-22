// My Volition: everything a member does on Projxodus in one call, for the dashboard at
// /my/volition. Initiatives, articles, discussions, My Career work and the business card,
// people, notifications, what is coming up on their calendar, and their goals.
//
// One request reads it all in parallel, so the database wakes once per visit. Learning comes
// from /api/learn/hub, the same source as My Learning, and the network feed and the numbers
// load only when their tab is opened.

import { prisma } from '@/lib/db/prisma'

export type VInitiative = { id: string; name: string; slug: string; status: string; coverImage: string | null; role: string; members: number; updatedAt: string; mine: boolean }
export type VArticle = { id: string; title: string; slug: string; status: string; views: number; readTime: number | null; coverImage: string | null; updatedAt: string; publishedAt: string | null }
export type VPost = { id: string; title: string; excerpt: string; createdAt: string; likes: number; comments: number; where: string | null }
export type VWork = { id: string; title: string; place: string | null; photo: string | null; createdAt: string; pinned: boolean }
export type VNotice = { id: string; title: string; message: string; link: string | null; read: boolean; createdAt: string }
export type VInvite = { id: string; project: string; slug: string; createdAt: string }
export type VTask = { id: string; title: string; project: string; slug: string; due: string | null; status: string }
export type VEvent = { key: string; due: string; label: string; where: string; href: string }
export type VPerson = { id: string; name: string; image: string | null }
export type VGoal = { id: string; name: string; description: string; current: number; target: number }
export type VCard = { handle: string; headline: string | null; trades: string[]; serviceArea: string | null; workCount: number; businesses: number }

export type Volition = {
  firstName: string | null
  user: { id: string; name: string; image: string | null; headline: string | null; location: string | null }
  counts: { followers: number; following: number; initiatives: number; articles: number; posts: number; work: number }
  card: VCard | null
  initiatives: VInitiative[]
  articles: VArticle[]
  posts: VPost[]
  work: VWork[]
  notices: VNotice[]
  unread: number
  invites: VInvite[]
  tasks: VTask[]
  events: VEvent[]
  following: VPerson[]
  goals: VGoal[]
  badges: { name: string; icon: string; earnedAt: string }[]
  fish: { stockScore: number; customization: unknown }
  /** ISO times of everything they did, for the calendar and the streak */
  activity: string[]
  demo?: boolean
}

const iso = (d: Date | string | null | undefined) => (d ? new Date(d).toISOString() : null)
const clip = (s: string, n: number) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s)
const plain = (s: string | null | undefined) => (s ?? '').replace(/<[^>]+>/g, ' ').replace(/[#*_>`[\]]/g, '').replace(/\s+/g, ' ').trim()
export const firstNameOf = (name: string | null | undefined) => (name ?? '').trim().split(/\s+/)[0] || null

function goalsFrom(c: { profile: number; profileTarget: number; articles: number; followers: number; created: number }): VGoal[] {
  return [
    { id: 'green-starter', name: 'Green starter', description: 'Complete your profile', current: c.profile, target: c.profileTarget },
    { id: 'knowledge-sharer', name: 'Knowledge sharer', description: 'Write 5 articles', current: c.articles, target: 5 },
    { id: 'project-leader', name: 'Project leader', description: 'Start 3 initiatives', current: c.created, target: 3 },
    { id: 'connector', name: 'Connector', description: 'Reach 100 followers', current: c.followers, target: 100 },
    { id: 'author', name: 'Author', description: 'Write 25 articles', current: c.articles, target: 25 },
    { id: 'super-connector', name: 'Super connector', description: 'Reach 500 followers', current: c.followers, target: 500 },
  ]
}

export async function loadVolition(userId: string): Promise<Volition> {
  const now = new Date()
  const from = new Date(now.getTime() - 45 * 864e5)
  const until = new Date(now.getTime() + 90 * 864e5)
  const inMyInitiatives = { OR: [{ creatorId: userId }, { members: { some: { userId } } }] }

  const [user, projects, articles, posts, work, workCount, notices, unread, invites, timeline, going, following] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: {
        name: true, image: true, headline: true, bio: true, location: true, jobTitle: true, company: true, interests: true, expertise: true,
        stockScore: true, fishCustomization: true,
        _count: { select: { followers: true, following: true, articles: true, createdProjects: true, socialPosts: true } },
        careerProfile: { select: { handle: true, headline: true, trades: true, serviceArea: true } },
        userBadges: { select: { earnedAt: true, badge: { select: { name: true, icon: true } } }, orderBy: { earnedAt: 'desc' }, take: 12 },
      },
    }),
    prisma.project.findMany({
      where: inMyInitiatives,
      select: {
        id: true, name: true, slug: true, status: true, coverImage: true, updatedAt: true, creatorId: true,
        members: { where: { userId }, select: { role: true }, take: 1 },
        _count: { select: { members: true } },
      },
      orderBy: { updatedAt: 'desc' },
      take: 24,
    }),
    prisma.article.findMany({
      where: { authorId: userId },
      select: { id: true, title: true, slug: true, status: true, views: true, readTime: true, coverImage: true, updatedAt: true, publishedAt: true },
      orderBy: { updatedAt: 'desc' },
      take: 24,
    }),
    prisma.socialPost.findMany({
      where: { userId },
      select: { id: true, title: true, content: true, createdAt: true, project: { select: { name: true } }, _count: { select: { likes: true, comments: true } } },
      orderBy: { createdAt: 'desc' },
      take: 24,
    }),
    prisma.careerPost.findMany({
      where: { userId, businessId: null },
      select: { id: true, title: true, place: true, photos: true, createdAt: true, pinned: true },
      orderBy: [{ pinned: 'desc' }, { createdAt: 'desc' }],
      take: 12,
    }),
    prisma.careerPost.count({ where: { userId } }),
    prisma.notification.findMany({ where: { userId }, select: { id: true, title: true, message: true, link: true, read: true, createdAt: true }, orderBy: { createdAt: 'desc' }, take: 6 }),
    prisma.notification.count({ where: { userId, read: false } }),
    prisma.projectInvite.findMany({
      where: { invitedUserId: userId, status: 'PENDING' },
      select: { id: true, createdAt: true, project: { select: { name: true, slug: true } } },
      orderBy: { createdAt: 'desc' },
      take: 6,
    }),
    // Dated items in their initiatives: events and milestones on the calendar, and tasks given to them
    prisma.projectTimelineItem.findMany({
      where: {
        project: inMyInitiatives,
        OR: [
          { kind: { in: ['EVENT', 'MILESTONE'] }, startAt: { gte: from, lte: until } },
          { kind: 'TASK', assigneeIds: { has: userId }, status: { not: 'DONE' } },
        ],
      },
      select: { id: true, kind: true, title: true, startAt: true, endAt: true, status: true, project: { select: { name: true, slug: true } } },
      orderBy: { startAt: 'asc' },
      take: 40,
    }),
    prisma.eventAttendee.findMany({
      where: { userId, status: { in: ['GOING', 'MAYBE'] }, event: { startDate: { gte: from, lte: until } } },
      select: { event: { select: { id: true, title: true, slug: true, startDate: true } } },
      take: 12,
    }),
    prisma.userFollow.findMany({
      where: { followerId: userId },
      select: { following: { select: { id: true, name: true, image: true } } },
      orderBy: { createdAt: 'desc' },
      take: 8,
    }),
  ])

  type ProjectRow = { id: string; name: string; slug: string; status: string; coverImage: string | null; updatedAt: Date; creatorId: string; members: { role: string }[]; _count: { members: number } }
  type ArticleRow = { id: string; title: string; slug: string; status: string; views: number; readTime: number | null; coverImage: string | null; updatedAt: Date; publishedAt: Date | null }
  type PostRow = { id: string; title: string | null; content: string; createdAt: Date; project: { name: string } | null; _count: { likes: number; comments: number } }
  type WorkRow = { id: string; title: string | null; place: string | null; photos: unknown; createdAt: Date; pinned: boolean }
  type NoticeRow = { id: string; title: string; message: string; link: string | null; read: boolean; createdAt: Date }
  type InviteRow = { id: string; createdAt: Date; project: { name: string; slug: string } }
  type TimelineRow = { id: string; kind: string; title: string; startAt: Date | null; endAt: Date | null; status: string; project: { name: string; slug: string } }
  type GoingRow = { event: { id: string; title: string; slug: string; startDate: Date } }
  type FollowRow = { following: { id: string; name: string | null; image: string | null } }
  type BadgeRow = { earnedAt: Date; badge: { name: string; icon: string } }

  const initiatives: VInitiative[] = (projects as ProjectRow[]).map((p) => ({
    id: p.id, name: p.name, slug: p.slug, status: p.status, coverImage: p.coverImage, members: p._count.members, updatedAt: iso(p.updatedAt)!,
    role: p.creatorId === userId ? 'OWNER' : p.members[0]?.role ?? 'CONTRIBUTOR', mine: p.creatorId === userId,
  }))
  const myArticles: VArticle[] = (articles as ArticleRow[]).map((a) => ({ ...a, updatedAt: iso(a.updatedAt)!, publishedAt: iso(a.publishedAt) }))
  const myPosts: VPost[] = (posts as PostRow[]).map((p) => {
    const text = plain(p.content)
    return { id: p.id, title: p.title?.trim() || clip(text, 70) || 'Post', excerpt: clip(text, 140), createdAt: iso(p.createdAt)!, likes: p._count.likes, comments: p._count.comments, where: p.project?.name ?? null }
  })
  const myWork: VWork[] = (work as WorkRow[]).map((w) => {
    const photos = Array.isArray(w.photos) ? (w.photos as { url?: unknown }[]) : []
    const url = photos.find((x) => typeof x?.url === 'string')?.url as string | undefined
    return { id: w.id, title: w.title?.trim() || w.place || 'Work post', place: w.place, photo: url ?? null, createdAt: iso(w.createdAt)!, pinned: w.pinned }
  })

  const rows = timeline as TimelineRow[]
  const tasks: VTask[] = rows.filter((t) => t.kind === 'TASK').map((t) => ({
    id: t.id, title: t.title, project: t.project.name, slug: t.project.slug, due: iso(t.endAt ?? t.startAt), status: t.status,
  }))
  const events: VEvent[] = [
    ...rows.filter((t) => t.kind !== 'TASK' && t.startAt).map((t) => ({
      key: `tl-${t.id}`, due: iso(t.startAt)!, label: t.kind === 'MILESTONE' ? `Milestone: ${t.title}` : t.title, where: t.project.name, href: `/community/projects/${t.project.slug}`,
    })),
    ...tasks.filter((t) => t.due && Date.parse(t.due) >= from.getTime()).map((t) => ({ key: `task-${t.id}`, due: t.due!, label: `Task due: ${t.title}`, where: t.project, href: `/community/projects/${t.slug}` })),
    ...(going as GoingRow[]).map((g) => ({ key: `ev-${g.event.id}`, due: iso(g.event.startDate)!, label: g.event.title, where: 'Event', href: `/events/${g.event.slug}` })),
  ].sort((a, b) => Date.parse(a.due) - Date.parse(b.due))

  const u = user
  const profileFields = u ? [u.name, u.bio, u.headline, u.location, u.image, u.jobTitle, u.company, (u.interests?.length ?? 0) > 0, (u.expertise?.length ?? 0) > 0] : []
  const counts = u?._count ?? { followers: 0, following: 0, articles: 0, createdProjects: 0, socialPosts: 0 }
  const card = u?.careerProfile
    ? { handle: u.careerProfile.handle, headline: u.careerProfile.headline, trades: u.careerProfile.trades ?? [], serviceArea: u.careerProfile.serviceArea, workCount, businesses: 0 }
    : null
  if (card) card.businesses = await prisma.careerBusiness.count({ where: { ownerId: userId } })

  const activity = [
    ...myArticles.map((a) => a.updatedAt),
    ...myPosts.map((p) => p.createdAt),
    ...myWork.map((w) => w.createdAt),
    ...initiatives.filter((i) => i.mine).map((i) => i.updatedAt),
  ]

  return {
    firstName: firstNameOf(u?.name),
    user: { id: userId, name: u?.name || 'Me', image: u?.image ?? null, headline: u?.headline ?? null, location: u?.location ?? null },
    counts: { followers: counts.followers, following: counts.following, initiatives: initiatives.length, articles: counts.articles, posts: counts.socialPosts, work: workCount },
    card,
    initiatives,
    articles: myArticles,
    posts: myPosts,
    work: myWork,
    notices: (notices as NoticeRow[]).map((n) => ({ ...n, createdAt: iso(n.createdAt)! })),
    unread,
    invites: (invites as InviteRow[]).map((i) => ({ id: i.id, project: i.project.name, slug: i.project.slug, createdAt: iso(i.createdAt)! })),
    tasks,
    events,
    following: (following as FollowRow[]).map((f) => ({ id: f.following.id, name: f.following.name || 'Member', image: f.following.image })),
    goals: goalsFrom({ profile: profileFields.filter(Boolean).length, profileTarget: profileFields.length || 9, articles: counts.articles, followers: counts.followers, created: counts.createdProjects }),
    badges: ((u?.userBadges ?? []) as BadgeRow[]).map((b) => ({ name: b.badge.name, icon: b.badge.icon, earnedAt: iso(b.earnedAt)! })),
    fish: { stockScore: u?.stockScore ?? 0, customization: u?.fishCustomization ?? null },
    activity,
  }
}

/* ------------------------------------------------------------------ */
/* The look-only preview (preview deployments only). Everything here    */
/* is made up: no real people, initiatives or posts.                    */
/* ------------------------------------------------------------------ */

export function volitionDemo(): Volition {
  const now = Date.now()
  const ago = (days: number, hours = 0) => new Date(now - days * 864e5 - hours * 36e5).toISOString()
  const ahead = (days: number, hour = 18) => {
    const d = new Date(now + days * 864e5)
    d.setHours(hour, 0, 0, 0)
    return d.toISOString()
  }
  const initiatives: VInitiative[] = [
    { id: 'd-i1', name: 'Neighborhood Tool Library', slug: 'demo-tool-library', status: 'ACTIVE', coverImage: null, role: 'OWNER', members: 14, updatedAt: ago(0, 3), mine: true },
    { id: 'd-i2', name: 'Rain Gardens on Elm Street', slug: 'demo-rain-gardens', status: 'PLANNING', coverImage: null, role: 'CONTRIBUTOR', members: 9, updatedAt: ago(2), mine: false },
    { id: 'd-i3', name: 'Corner Lot Community Fridge', slug: 'demo-community-fridge', status: 'COMPLETED', coverImage: null, role: 'MODERATOR', members: 22, updatedAt: ago(20), mine: false },
  ]
  const articles: VArticle[] = [
    { id: 'd-a1', title: 'What a shared tool shed taught our block', slug: 'demo-shared-tool-shed', status: 'PUBLISHED', views: 312, readTime: 6, coverImage: null, updatedAt: ago(4), publishedAt: ago(4) },
    { id: 'd-a2', title: 'Pricing a rain garden with salvaged stone', slug: 'demo-rain-garden-stone', status: 'DRAFT', views: 0, readTime: 4, coverImage: null, updatedAt: ago(1), publishedAt: null },
    { id: 'd-a3', title: 'Five questions to ask before you start an initiative', slug: 'demo-five-questions', status: 'PUBLISHED', views: 1048, readTime: 8, coverImage: null, updatedAt: ago(16), publishedAt: ago(16) },
  ]
  const posts: VPost[] = [
    { id: 'd-p1', title: 'Who has a spare post hole digger?', excerpt: 'We are setting the fence for the tool library this Saturday and need one more digger.', createdAt: ago(0, 6), likes: 7, comments: 5, where: 'Neighborhood Tool Library' },
    { id: 'd-p2', title: 'Notes from the rain garden walk', excerpt: 'Three spots drain well enough. The corner by the bus stop floods, so we skip it for now.', createdAt: ago(3), likes: 12, comments: 3, where: 'Rain Gardens on Elm Street' },
    { id: 'd-p3', title: 'Volunteer hours this month', excerpt: 'Thank you everyone. We logged more hours than any month this year.', createdAt: ago(9), likes: 21, comments: 8, where: null },
  ]
  const work: VWork[] = [
    { id: 'd-w1', title: 'Rebuilt a back porch with reclaimed decking', place: 'Rochester, NY', photo: null, createdAt: ago(6), pinned: true },
    { id: 'd-w2', title: 'Framed shelving for the tool library', place: 'Rochester, NY', photo: null, createdAt: ago(11), pinned: false },
  ]
  const activity = [0, 1, 2, 3, 4, 6, 7, 9, 11, 12, 13, 16, 18, 20, 23, 24].map((d) => ago(d, 2))
  return {
    firstName: null,
    user: { id: 'demo', name: 'Demo member', image: null, headline: 'Builder and neighbor', location: 'Rochester, NY' },
    counts: { followers: 48, following: 31, initiatives: initiatives.length, articles: articles.length, posts: 17, work: work.length },
    card: { handle: 'demo-member', headline: 'Carpentry and small repairs', trades: ['carpentry', 'decking', 'shelving'], serviceArea: 'Rochester, NY', workCount: work.length, businesses: 0 },
    initiatives,
    articles,
    posts,
    work,
    notices: [
      { id: 'd-n1', title: 'New comment', message: 'Someone replied to your post about the post hole digger.', link: null, read: false, createdAt: ago(0, 2) },
      { id: 'd-n2', title: 'New follower', message: 'A member from Rain Gardens on Elm Street started following you.', link: null, read: false, createdAt: ago(1) },
      { id: 'd-n3', title: 'Initiative update', message: 'Corner Lot Community Fridge marked its last milestone done.', link: null, read: true, createdAt: ago(5) },
    ],
    unread: 2,
    invites: [{ id: 'd-inv1', project: 'Pocket Park Cleanup', slug: 'demo-pocket-park', createdAt: ago(1) }],
    tasks: [
      { id: 'd-t1', title: 'Order hinges for the tool shed doors', project: 'Neighborhood Tool Library', slug: 'demo-tool-library', due: ahead(2, 12), status: 'TODO' },
      { id: 'd-t2', title: 'Map the downspouts on Elm Street', project: 'Rain Gardens on Elm Street', slug: 'demo-rain-gardens', due: ahead(6, 12), status: 'IN_PROGRESS' },
    ],
    events: [
      { key: 'd-e1', due: ahead(3), label: 'Fence build day', where: 'Neighborhood Tool Library', href: '/community/projects' },
      { key: 'd-e2', due: ahead(9), label: 'Milestone: Shed open to members', where: 'Neighborhood Tool Library', href: '/community/projects' },
      { key: 'd-e3', due: ahead(12, 17), label: 'Rain garden planting', where: 'Rain Gardens on Elm Street', href: '/community/projects' },
    ],
    following: [
      { id: 'd-f1', name: 'Avery', image: null }, { id: 'd-f2', name: 'Jordan', image: null }, { id: 'd-f3', name: 'Sam', image: null },
      { id: 'd-f4', name: 'Riley', image: null }, { id: 'd-f5', name: 'Casey', image: null },
    ],
    goals: goalsFrom({ profile: 7, profileTarget: 9, articles: 3, followers: 48, created: 1 }),
    badges: [{ name: 'First Initiative', icon: '🚀', earnedAt: ago(30) }],
    fish: { stockScore: 34, customization: null },
    activity,
    demo: true,
  }
}

/** Made up network activity and numbers for the preview */
export function volitionDemoExtras() {
  const now = Date.now()
  const ago = (h: number) => new Date(now - h * 36e5).toISOString()
  return {
    network: [
      { id: 'd-x1', type: 'article', title: 'How we split a bulk lumber order six ways', author: { name: 'Avery', image: null }, createdAt: ago(3), href: '/articles' },
      { id: 'd-x2', type: 'project', title: 'Pocket Park Cleanup', author: { name: 'Jordan', image: null }, createdAt: ago(20), href: '/community/projects' },
      { id: 'd-x3', type: 'post', title: 'Looking for two more hands on Saturday', author: { name: 'Sam', image: null }, createdAt: ago(30), href: '/community/discussions' },
      { id: 'd-x4', type: 'follower', title: 'Riley started following you', author: { name: 'Riley', image: null }, createdAt: ago(52), href: '/community' },
    ],
    analytics: {
      articles: { total: 3, published: 2, drafts: 1, totalViews: 1360, totalLikes: 41 },
      projects: { total: 3, created: 1, memberOf: 3 },
      posts: { total: 17, totalLikes: 96 },
      connections: { followers: 48, following: 31, mutual: 19 },
      learning: { modulesStarted: 6, modulesCompleted: 2, totalProgress: 41 },
      engagement: { last7days: { articleViews: 84, newFollowers: 3, postLikes: 19 }, last30days: { articleViews: 402, newFollowers: 11, postLikes: 63 } },
      stockScore: 34,
    },
  }
}
