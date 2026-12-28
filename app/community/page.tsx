import { prisma } from '@/lib/db'
import { CommunityHome } from '@/components/community/CommunityHome'
import { Chronicle } from '@/components/community/Chronicle'
import { loadPublicRecentWide } from '@/lib/career/server'
import { getLatestNews } from '@/lib/news/feeds'
import { keepLastGoodPage } from '@/lib/http/cache'

// Current Events is cached for everyone (rebuilt every hour, the same as the headlines). Members see their extra My Career posts in the browser.
export const revalidate = 3600

// Public counts only (no member names, since the page is the same for every visitor)
async function getGuestData() {
  try {
    const [totalMembers, activeProjects, knowledgeArticles, totalArticles, totalProjects] = await prisma.$transaction([
      prisma.user.count(),
      prisma.project.count({ where: { status: { in: ['ACTIVE', 'PLANNING'] } } }),
      prisma.article.count({ where: { status: 'PUBLISHED' } }),
      prisma.article.count(),
      prisma.project.count(),
    ])
    return { communityStats: { totalMembers, activeProjects, knowledgeArticles, totalArticles, totalProjects } }
  } catch (error) {
    console.error('Error fetching guest community data:', error)
    await keepLastGoodPage(error)
    return { communityStats: { totalMembers: 0, activeProjects: 0, knowledgeArticles: 0, totalArticles: 0, totalProjects: 0 } }
  }
}

export default async function CommunityPage() {
  const [guest, careerPosts, news] = await Promise.all([getGuestData(), loadPublicRecentWide().catch(() => []), getLatestNews().catch(() => [])])
  // The newspaper redesign: preview builds and local development only, until Stef says yes.
  if (process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development') return <Chronicle news={news} careerPosts={careerPosts} />
  return <CommunityHome news={news} careerPosts={careerPosts} communityStats={guest.communityStats} />
}
