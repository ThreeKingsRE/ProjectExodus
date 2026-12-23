import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { publicCache } from '@/lib/http/cache'
import { publicPostsWhere } from '@/lib/projects/public-filter'

export async function GET(request: NextRequest) {
  try {
    // Get posts from the last 30 days
    const thirtyDaysAgo = new Date()
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

    const posts = await prisma.socialPost.findMany({
      where: {
        // Public posts, and public updates from initiatives that are public and not hidden
        ...(await publicPostsWhere()),
        createdAt: { gte: thirtyDaysAgo }
      },
      select: {
        hashtags: true,
        content: true
      },
      // The newest 2,000 posts are plenty to rank the top 10 tags, and keep this read
      // from growing with every post the community writes
      orderBy: { createdAt: 'desc' },
      take: 2000
    })

    // Count hashtags from the hashtags array field
    const hashtagCounts: Record<string, number> = {}

    posts.forEach((post: { hashtags: string[] | null; content: string }) => {
      // Count from hashtags array
      if (post.hashtags && Array.isArray(post.hashtags)) {
        post.hashtags.forEach((tag: string) => {
          const normalizedTag = tag.toLowerCase().startsWith('#') ? tag.toLowerCase() : `#${tag.toLowerCase()}`
          hashtagCounts[normalizedTag] = (hashtagCounts[normalizedTag] || 0) + 1
        })
      }

      // Also extract hashtags from content (in case they weren't stored in the array)
      const contentHashtags = post.content.match(/#\w+/g)
      if (contentHashtags) {
        contentHashtags.forEach((tag: string) => {
          const normalizedTag = tag.toLowerCase()
          // Only count if not already counted from the array
          if (!post.hashtags?.some((h: string) => h.toLowerCase() === normalizedTag || `#${h.toLowerCase()}` === normalizedTag)) {
            hashtagCounts[normalizedTag] = (hashtagCounts[normalizedTag] || 0) + 1
          }
        })
      }
    })

    // Sort by count and get top 10
    const trending = Object.entries(hashtagCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([hashtag, count]) => ({
        hashtag: hashtag.startsWith('#') ? hashtag : `#${hashtag}`,
        count
      }))

    return NextResponse.json({
      success: true,
      data: trending
    }, { headers: publicCache(300) })
  } catch (error) {
    console.error('Error fetching trending hashtags:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch trending hashtags' },
      { status: 500 }
    )
  }
}
