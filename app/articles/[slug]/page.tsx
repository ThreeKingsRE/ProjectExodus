import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { siteConfig } from '@/lib/metadata'
import { getPublishedArticle } from '@/lib/articles/load-article'
import { extractFootnotes } from '@/lib/article/extractFootnotes'
import { renderArticleBodyHtml } from '@/lib/article/render-body'
import { ArticlePageView } from '@/components/article/ArticlePageView'

// Published articles are the same for every reader, so the page is built once and
// served from cache. It is rebuilt within the hour, and at once when the article or its
// reviews change (lib/articles/revalidate.ts). Signed-in parts (the Edit button, a
// reader's own likes) fill in from the browser. Authors preview drafts at /articles/[slug]/draft.
export const revalidate = 3600

export async function generateStaticParams() {
  return []
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

const getArticle = getPublishedArticle

// Per-article SEO: real OpenGraph and Twitter card metadata so social
// shares render the article's own title / excerpt / cover image instead
// of the generic site-level defaults. Also produces canonical and
// article-time tags that search engines use for freshness signals.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) {
    return { title: 'Article not found' }
  }
  const title = article.title
  const description = (article.excerpt || article.title || '').slice(0, 200)
  const image = article.coverImage || undefined
  const canonical = `${SITE_URL}/articles/${slug}`
  const authorName = article.author?.name || undefined

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      type: 'article',
      url: canonical,
      siteName: siteConfig.name,
      publishedTime: article.publishedAt || undefined,
      modifiedTime: article.updatedAt || article.publishedAt || undefined,
      authors: authorName ? [authorName] : undefined,
      tags: Array.isArray(article.tags)
        ? article.tags.map((t: { tag?: { name?: string } } | string) =>
            typeof t === 'string' ? t : t.tag?.name
          ).filter(Boolean)
        : undefined,
      images: image ? [{ url: image, alt: title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: image ? [image] : undefined,
    },
  }
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = await getArticle(slug)

  if (!article) {
    notFound()
  }

  const bodyHtml = renderArticleBodyHtml(extractFootnotes(article.content || '').body)
  return <ArticlePageView article={article} slug={slug} bodyHtml={bodyHtml} countView />
}
