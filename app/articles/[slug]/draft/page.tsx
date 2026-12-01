import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { auth } from '@/auth'
import { loadArticle, shapeArticle } from '@/lib/articles/load-article'
import { extractFootnotes } from '@/lib/article/extractFootnotes'
import { renderArticleBodyHtml } from '@/lib/article/render-body'
import { ArticlePageView } from '@/components/article/ArticlePageView'

// An author's preview of their own unpublished article. The public article page is
// cached and only shows published articles, so drafts are read here, per request.
export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Draft preview',
  robots: { index: false, follow: false },
}

export default async function ArticleDraftPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [article, session] = await Promise.all([loadArticle(slug), auth()])
  if (!article) notFound()
  if (article.status === 'PUBLISHED') redirect(`/articles/${slug}`)
  if (!session?.user?.id || session.user.id !== article.authorId) notFound()

  const shaped = JSON.parse(JSON.stringify(await shapeArticle(article)))
  const bodyHtml = renderArticleBodyHtml(extractFootnotes(shaped.content || '').body)
  return <ArticlePageView article={shaped} slug={slug} bodyHtml={bodyHtml} />
}
