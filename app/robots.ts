import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/metadata'

// Private or per-user areas; they also send noindex, this just saves crawl budget
const privateAreas = ['/api/', '/admin', '/dashboard', '/messages', '/notifications', '/settings', '/my', '/auth/', '/profile/', '/articles/write', '/events/create']

// Member-only pages that only redirect a signed-out visitor to sign in
const memberOnly = ['/community/forum', '/community/feed', '/community/users', '/community/leaderboard', '/fishbowl/personal', '/network/']

// File previews (page images and sheet tabs) of public initiatives. Bots opened them
// about 4,200 times in Dec 10-17, and every visit read the database. People still
// reach them from the initiative page, which stays open to search engines.
// Both addresses: initiatives moved to /initiatives, and the old one still redirects there.
const filePreviews = ['/community/projects/*/preview/', '/initiatives/*/preview/']

// AI and SEO crawlers that made most of the site's traffic (Vercel logs, Nov 24-30;
// MJ12bot, SemrushBot and Lightpanda added after the Dec 1-8 logs, SERankingBacklinksBot
// and DotBot after Dec 22, when they made most of the Meetings visits).
// They may still read the rest of the site; only the ~39,000 Meetings place pages
// are kept from them, since each one is generated on demand. Search engines such
// as Google and Bing keep full access to Meetings.
// A bot that has its own group ignores the '*' group, so the shared lists repeat here.
const heavyCrawlers = ['meta-externalagent', 'GPTBot', 'ClaudeBot', 'Amazonbot', 'AhrefsBot', 'MJ12bot', 'SemrushBot', 'Lightpanda', 'SERankingBacklinksBot', 'DotBot']

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: [...privateAreas, ...memberOnly, ...filePreviews] },
      { userAgent: heavyCrawlers, allow: '/', disallow: [...privateAreas, ...memberOnly, ...filePreviews, '/meetings/'] },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  }
}
