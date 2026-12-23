// The new workspace's tabs, with the pages under each one. Pure rules, shared by the page and the tests.
// Page ids are the same ones the old tabs used, so every saved link (?tab=documents) still opens.

export const WORKSPACE_PAGES = ['home', 'overview', 'updates', 'shared', 'discussions', 'surveys', 'workspace', 'timeline', 'documents', 'learning', 'research', 'members', 'settings'] as const
export type WorkspacePage = (typeof WORKSPACE_PAGES)[number]

/** team: collaborators and owners. follower: follows but is not on the team. visitor: signed in, not following. */
export type WorkspaceRole = 'team' | 'follower' | 'visitor'

interface PageInfo { id: WorkspacePage; label: string; hint: string; for: readonly WorkspaceRole[] }
export type AreaId = 'home' | 'files' | 'calendar' | 'discuss' | 'people' | 'learn' | 'about'
export interface Area { id: AreaId; label: string; pages: PageInfo[] }

const EVERYONE = ['team', 'follower', 'visitor'] as const
const MEMBERS = ['team', 'follower'] as const
const TEAM = ['team'] as const

const AREAS: Area[] = [
  { id: 'home', label: 'Home', pages: [{ id: 'home', label: 'Home', hint: 'Your dashboard for this initiative', for: MEMBERS }] },
  {
    id: 'files', label: 'Files', pages: [
      { id: 'workspace', label: 'Team files', hint: 'Pitch, financials, designs and everything else the team links', for: TEAM },
      { id: 'documents', label: 'Documents', hint: 'Pages the team writes together', for: TEAM },
      { id: 'research', label: 'Research', hint: 'Articles and findings worth keeping', for: TEAM },
      { id: 'shared', label: 'Shared', hint: 'What followers can see and comment on', for: MEMBERS },
    ],
  },
  { id: 'calendar', label: 'Calendar', pages: [{ id: 'timeline', label: 'Calendar', hint: 'Meetings, tasks and milestones', for: TEAM }] },
  {
    id: 'discuss', label: 'Discuss', pages: [
      { id: 'discussions', label: 'Discussion', hint: 'Talk with the team and followers', for: MEMBERS },
      { id: 'updates', label: 'Updates', hint: 'News posts about the initiative', for: EVERYONE },
      { id: 'surveys', label: 'Surveys', hint: 'Questions with full answers', for: MEMBERS },
    ],
  },
  { id: 'people', label: 'People', pages: [{ id: 'members', label: 'People', hint: 'Who is on the team and who follows', for: EVERYONE }] },
  { id: 'learn', label: 'Learn', pages: [{ id: 'learning', label: 'Learn', hint: 'Lessons for people joining the team', for: TEAM }] },
  { id: 'about', label: 'About', pages: [{ id: 'overview', label: 'About', hint: 'The story, decisions, polls and help wanted', for: EVERYONE }] },
]

/** The tabs this person gets, each with only the pages they may open. A tab with nothing in it is left out, and Learn waits for a first lesson. */
export function areasFor(role: WorkspaceRole, lessons = true): Area[] {
  return AREAS.filter(area => lessons || area.id !== 'learn').map(area => ({ ...area, pages: area.pages.filter(page => page.for.includes(role)) })).filter(area => area.pages.length > 0)
}

/** Which tab a page sits under. Settings has its own button, so it sits under none. */
export function areaOf(page: WorkspacePage): AreaId | null {
  return AREAS.find(area => area.pages.some(p => p.id === page))?.id ?? null
}

export function canOpen(page: WorkspacePage, role: WorkspaceRole): boolean {
  if (page === 'settings') return role !== 'visitor' // everyone has their own email choices
  return AREAS.some(area => area.pages.some(p => p.id === page && p.for.includes(role)))
}

/** The page to open first: what the link asked for, otherwise the dashboard, or the story for people who don't follow yet. */
export function firstPage(asked: string | null | undefined, role: WorkspaceRole): WorkspacePage {
  const wanted = asked === 'mindmaps' ? 'workspace' : asked // old mind map links open the files
  // A page someone may not see still opens: it explains how to get access.
  if (wanted && wanted !== 'home' && (WORKSPACE_PAGES as readonly string[]).includes(wanted)) return wanted as WorkspacePage
  return role === 'visitor' ? 'overview' : 'home'
}

/** Emails and notices link to these headings, which all live on the About page. */
export const ABOUT_ANCHORS = ['meetings', 'get-involved', 'decisions', 'change-log'] as const
export function isAboutAnchor(hash: string): boolean {
  const id = hash.replace(/^#/, '')
  return (ABOUT_ANCHORS as readonly string[]).includes(id) || /^comments-[a-z0-9-]+$/.test(id)
}
