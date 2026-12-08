import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/metadata'

// Private or per-user areas; they also send noindex, this just saves crawl budget
const privateAreas = ['/api/', '/admin', '/dashboard', '/messages', '/notifications', '/settings', '/my', '/auth/', '/profile/', '/articles/write', '/events/create']

// Member-only pages that only redirect a signed-out visitor to sign in
const memberOnly = ['/community/forum', '/community/feed', '/community/users', '/community/leaderboard', '/fishbowl/personal', '/network/']

// AI and SEO crawlers that made most of the site's traffic (Vercel logs, Nov 24-30;
// MJ12bot, SemrushBot and Lightpanda added after the Dec 1-8 logs).
// They may still read the rest of the site; only the ~39,000 Meetings place pages
// are kept from them, since each one is generated on demand. Search engines such
// as Google and Bing keep full access to Meetings.
// A bot that has its own group ignores the '*' group, so the shared lists repeat here.
const heavyCrawlers = ['meta-externalagent', 'GPTBot', 'ClaudeBot', 'Amazonbot', 'AhrefsBot', 'MJ12bot', 'SemrushBot', 'Lightpanda']

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: [...privateAreas, ...memberOnly] },
      { userAgent: heavyCrawlers, allow: '/', disallow: [...privateAreas, ...memberOnly, '/meetings/'] },
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  }
}
