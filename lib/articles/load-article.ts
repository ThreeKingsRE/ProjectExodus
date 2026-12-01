import { cache } from 'react'
import { prisma } from '@/lib/db'
import { resolveArticleContent } from '@/lib/article/contentStorage'

// One place that loads an article the way the article page shows it. Used by
// GET /api/articles/[slug] (which adds the reader's own likes and serves drafts to
// their author) and by the cached article page, which only shows published articles.

const articleInclude = {
    category: true,
    author: {
      select: {
        id: true,
        name: true,
        image: true,
        bio: true,
        headline: true,
        location: true,
        phone: true,
        showPhone: true,
        showEmail: true,
        interests: true,
        expertise: true,
        guardianArchetype: true,
        declaration: true,
        // Used by the published article's minimal author card to
        // render the user's fishbowl fish as the default avatar
        // when they don't have a profile image set.
        stockScore: true,
        fishCustomization: true,
        _count: {
          select: {
            followers: true,
            following: true,
            projectMemberships: true,
            articles: true,
            createdProjects: true,
          }
        }
      },
    },
    tags: {
      include: {
        tag: true,
      },
    },
    comments: {
      where: {
        parentId: null, // Only top-level comments
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        replies: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                image: true,
              },
            },
          },
          orderBy: {
            createdAt: 'asc',
          },
          take: 10,
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 30,
    },
    peerReviews: {
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        _count: {
          select: { likes: true }
        }
      },
      orderBy: {
        createdAt: 'desc',
      },
    },
    references: {
      orderBy: {
        order: 'asc',
      },
    },
  } as const

export function loadArticle(slug: string) {
  return prisma.article.findUnique({ where: { slug }, include: articleInclude })
}

type LoadedArticle = NonNullable<Awaited<ReturnType<typeof loadArticle>>>

/** The shape the page renders: body resolved from storage, like counts, and the author's private fields hidden. */
export async function shapeArticle(article: LoadedArticle, likedReviewIds: Set<string> = new Set()) {
  const peerReviews = article.peerReviews.map((review: { id: string; _count?: { likes: number } } & Record<string, unknown>) => ({
    ...review,
    likeCount: review._count?.likes || 0,
    liked: likedReviewIds.has(review.id),
    _count: undefined,
  }))
  const content = await resolveArticleContent(article)
  return {
    ...article,
    content,
    peerReviews,
    author: {
      ...article.author,
      email: article.author.showEmail ? article.author.email : undefined,
      phone: article.author.showPhone ? article.author.phone : undefined,
      showEmail: undefined,
      showPhone: undefined,
    },
  }
}

/**
 * A published article exactly as GET /api/articles/[slug] returns it to a signed-out
 * reader (dates as strings), or null. Shared by generateMetadata and the page.
 */
export const getPublishedArticle = cache(async (slug: string) => {
  const article = await loadArticle(slug)
  if (!article || article.status !== 'PUBLISHED') return null
  return JSON.parse(JSON.stringify(await shapeArticle(article)))
})
