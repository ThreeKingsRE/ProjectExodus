import { MetadataRoute } from 'next'
import { prisma } from '@/lib/db'
import { isLinkLive } from '@/lib/features'
import { publicProjectWhere } from '@/lib/projects/public-filter'

// Rebuilt at most once a day, so new articles and initiatives appear without a deploy
// and crawlers don't read the database on every visit.
export const revalidate = 86400

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://projxodus.com'

  // Static pages
  const allStaticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/products`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/learn`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/community`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    // /community/forum is members-only for now; add it back when the forum opens to the public
    {
      url: `${baseUrl}/initiatives`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/vendors`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    },
  ]

  // Pages that are switched off (lib/features.ts) stay out of the sitemap
  const staticPages = allStaticPages.filter((p) => isLinkLive(p.url.slice(baseUrl.length) || '/'))

  try {
    // Dynamic product pages
    const products = !isLinkLive('/products') ? [] : await prisma.product.findMany({
      where: { status: 'PUBLISHED' },
      select: { slug: true, updatedAt: true },
    })

    const productPages = products.map((product: any) => ({
      url: `${baseUrl}/products/${product.slug}`,
      lastModified: product.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))

    // Dynamic article pages
    const articles = await prisma.article.findMany({
      where: { status: 'PUBLISHED' },
      select: { slug: true, updatedAt: true },
    })

    const articlePages = articles.map((article: any) => ({
      url: `${baseUrl}/articles/${article.slug}`,
      lastModified: article.updatedAt,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))

    // Dynamic vendor pages
    const vendors = !isLinkLive('/vendors') ? [] : await prisma.vendor.findMany({
      select: { slug: true, updatedAt: true },
    })

    const vendorPages = vendors.map((vendor: any) => ({
      url: `${baseUrl}/vendors/${vendor.slug}`,
      lastModified: vendor.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }))

    // Public initiatives the owner has not hidden
    const projects = await prisma.project.findMany({
      where: await publicProjectWhere(),
      select: { slug: true, updatedAt: true },
    })

    const initiativePages = projects.map((project: { slug: string; updatedAt: Date }) => ({
      url: `${baseUrl}/initiatives/${encodeURIComponent(project.slug)}`,
      lastModified: project.updatedAt,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    }))

    return [...staticPages, ...initiativePages, ...productPages, ...articlePages, ...vendorPages]
  } catch (error) {
    console.error('Error generating sitemap:', error)
    return staticPages
  }
}
