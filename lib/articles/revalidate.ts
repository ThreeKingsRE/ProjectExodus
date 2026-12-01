import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/db'

// The article page is cached (app/articles/[slug]/page.tsx). Call this after anything
// that changes what the page shows: the article itself, or its reviews and comments.
export function revalidateArticle(slug: string | null | undefined) {
  if (!slug) return
  try {
    revalidatePath(`/articles/${slug}`)
  } catch {
    /* not in a request (scripts, tests) */
  }
}

export async function revalidateArticleById(articleId: string | null | undefined) {
  if (!articleId) return
  const article = await prisma.article.findUnique({ where: { id: articleId }, select: { slug: true } }).catch(() => null)
  revalidateArticle(article?.slug)
}
