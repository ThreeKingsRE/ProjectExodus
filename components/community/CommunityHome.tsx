'use client'

// Current Events. The page is cached and the same for every visitor (the look-only
// preview). Once the browser knows the visitor is signed in, it turns the preview
// into the member page and adds the My Career posts that only members can see.

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { CommunityNewspaper } from './CommunityNewspaper'
import type { WorkPost } from '@/components/career/WorkCard'
import type { NewsItem } from '@/lib/news/feeds'

type Stats = { totalMembers: number; activeProjects: number; knowledgeArticles: number; totalArticles: number; totalProjects: number }

export function CommunityHome({ news, careerPosts, communityStats }: { news: NewsItem[]; careerPosts: WorkPost[]; communityStats: Stats }) {
  const { status } = useSession()
  const member = status === 'authenticated'
  const [posts, setPosts] = useState(careerPosts)
  useEffect(() => {
    if (!member) return
    let live = true
    fetch('/api/career/recent').then((r) => r.json()).then((j) => { if (live && j.success) setPosts(j.data) }).catch(() => {})
    return () => { live = false }
  }, [member])
  return <CommunityNewspaper guest={!member} news={news} careerPosts={posts} communityStats={communityStats} />
}
