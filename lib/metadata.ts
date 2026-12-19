import { Metadata } from 'next'

export const siteConfig = {
  name: 'Project Exodus',
  description: 'A student run volunteer project. Free sustainability lessons, the Exodology learning path, community initiatives such as the Riverknoll Renewal proposal, and public discussions.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://projxodus.com',
  // Link-preview pictures come from each page's own opengraph-image route (a screenshot of
  // that page, see lib/link-previews), so the helper below sets no image unless asked to.
  keywords: [
    'sustainability',
    'exodology',
    'renewable energy',
    'water systems',
    'sustainable living',
    'environmental impact',
    'carbon footprint',
    'green technology',
    'sustainable materials',
    'community projects',
  ],
}

export function generateMetadata({
  title,
  description,
  image,
  path,
  noIndex = false,
  type = 'website',
  publishedTime,
  authors,
  keywords,
}: {
  title?: string
  description?: string
  /** Overrides the page's own screenshot. Leave out to use it. */
  image?: string
  /** The page's own path, e.g. '/community'. Sets og:url; leave out when the metadata is shared by a whole section. */
  path?: string
  noIndex?: boolean
  type?: 'website' | 'article'
  publishedTime?: string
  authors?: string[]
  keywords?: string[]
}): Metadata {
  const metaTitle = title
    ? `${title} | ${siteConfig.name}`
    : siteConfig.name

  const metaDescription = description || siteConfig.description
  const metaKeywords = keywords || siteConfig.keywords

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: metaKeywords,
    authors: authors ? authors.map(name => ({ name })) : [{ name: 'Project Exodus' }],
    openGraph: {
      type,
      locale: 'en_US',
      // og:url must be the page's own address: Facebook and others show the og:url page's preview,
      // so the old home-page address here made every link preview as the home page.
      ...(path ? { url: new URL(path, siteConfig.url).toString() } : {}),
      title: metaTitle,
      description: metaDescription,
      siteName: siteConfig.name,
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: metaTitle }] } : {}),
      ...(type === 'article' && publishedTime
        ? {
            publishedTime,
          }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: metaTitle,
      description: metaDescription,
      ...(image ? { images: [image] } : {}),
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    ...(noIndex ? { metadataBase: null } : { metadataBase: new URL(siteConfig.url) }),
  }
}
