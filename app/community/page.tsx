import { Chronicle } from '@/components/community/Chronicle'
import { loadPublicRecentWide } from '@/lib/career/server'
import { getLatestNews } from '@/lib/news/feeds'
import { keepLastGoodPage } from '@/lib/http/cache'

// Current Events is cached for everyone (rebuilt every hour, the same as the headlines).
export const revalidate = 3600

export default async function CommunityPage() {
  const [careerPosts, news] = await Promise.all([loadPublicRecentWide().catch(async (error) => { await keepLastGoodPage(error); return [] }), getLatestNews().catch(() => [])])
  return <Chronicle news={news} careerPosts={careerPosts} />
}
