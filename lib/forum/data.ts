import { unstable_cache, revalidateTag } from 'next/cache'
import { prisma } from '@/lib/db'

// The forum is read far more than it is written, so every read below is cached
// under the 'forum' tag and only refreshed when someone posts, replies or likes.
export const FORUM_TAG = 'forum'
const forumPostTag = (id: string) => `forum-post:${id}`

// Starter round tables, created once the first time the forum is opened with no
// categories. Edit this list to change them before the forum goes live.
export const STARTER_CATEGORIES = [
  { slug: 'introductions', name: 'Introductions', icon: '👋', description: 'Say hello, share what brought you here and what you hope to build.' },
  { slug: 'exodology', name: 'Exodology', icon: '📜', description: 'Questions and ideas from the Exodology lessons and capstones.' },
  { slug: 'housing-and-community', name: 'Housing and Community', icon: '🏘️', description: 'Affordable housing, neighborhoods and how communities get built.' },
  { slug: 'sustainable-design', name: 'Sustainable Design', icon: '🌿', description: 'Materials, energy, building systems and design that lasts.' },
  { slug: 'projects-and-collaboration', name: 'Projects and Collaboration', icon: '🤝', description: 'Find collaborators and talk through projects in progress.' },
  { slug: 'general', name: 'General', icon: '💬', description: 'Anything else worth a round table.' },
] as const

const authorSelect = { id: true, name: true, image: true } as const

// lib/db exports the client untyped, so the shapes these reads return are spelled out here.
// Dates arrive as strings once cached.
export type ForumAuthor = { id: string; name: string | null; image: string | null }
export type ForumCategoryRow = {
  id: string
  name: string
  slug: string
  description: string | null
  icon: string | null
  order: number
  _count: { posts: number }
}
export type ForumPostListItem = {
  id: string
  title: string
  pinned: boolean
  createdAt: string | Date
  user: ForumAuthor
  _count: { replies: number; likes: number }
}
export type ForumReplyRow = {
  id: string
  content: string
  parentId: string | null
  createdAt: string | Date
  user: ForumAuthor
  _count: { likes: number }
}
export type ForumPostDetail = {
  id: string
  title: string
  content: string
  pinned: boolean
  locked: boolean
  createdAt: string | Date
  user: ForumAuthor
  category: { id: string; name: string; slug: string }
  replies: ForumReplyRow[]
  _count: { replies: number; likes: number }
}

async function ensureStarterCategories() {
  const count = await prisma.forumCategory.count()
  if (count > 0) return
  await prisma.forumCategory.createMany({
    data: STARTER_CATEGORIES.map((c, order) => ({ ...c, order })),
    skipDuplicates: true,
  })
}

export const getForumCategories = unstable_cache(
  async (): Promise<ForumCategoryRow[]> => {
    await ensureStarterCategories()
    return prisma.forumCategory.findMany({
      orderBy: [{ order: 'asc' }, { name: 'asc' }],
      include: { _count: { select: { posts: true } } },
    })
  },
  ['forum-categories'],
  { tags: [FORUM_TAG], revalidate: 3600 },
)

export const getForumCategory = unstable_cache(
  async (slug: string): Promise<{ category: ForumCategoryRow; posts: ForumPostListItem[] } | null> => {
    const category: ForumCategoryRow | null = await prisma.forumCategory.findUnique({
      where: { slug },
      include: { _count: { select: { posts: true } } },
    })
    if (!category) return null
    const posts: ForumPostListItem[] = await prisma.forumPost.findMany({
      where: { categoryId: category.id },
      select: {
        id: true,
        title: true,
        pinned: true,
        createdAt: true,
        user: { select: authorSelect },
        _count: { select: { replies: true, likes: true } },
      },
      orderBy: [{ pinned: 'desc' }, { createdAt: 'desc' }],
      take: 100,
    })
    return { category, posts }
  },
  ['forum-category'],
  { tags: [FORUM_TAG], revalidate: 3600 },
)

export function getForumPost(id: string): Promise<ForumPostDetail | null> {
  return unstable_cache(
    (): Promise<ForumPostDetail | null> =>
      prisma.forumPost.findUnique({
        where: { id },
        include: {
          user: { select: authorSelect },
          category: { select: { id: true, name: true, slug: true } },
          replies: {
            include: {
              user: { select: authorSelect },
              _count: { select: { likes: true } },
            },
            orderBy: { createdAt: 'asc' },
            take: 500,
          },
          _count: { select: { replies: true, likes: true } },
        },
      }),
    ['forum-post', id],
    { tags: [FORUM_TAG, forumPostTag(id)], revalidate: 3600 },
  )()
}

/** Call after any forum write so the cached pages show it. */
export function refreshForum(postId?: string) {
  if (postId) revalidateTag(forumPostTag(postId), { expire: 0 })
  revalidateTag(FORUM_TAG, { expire: 0 })
}
