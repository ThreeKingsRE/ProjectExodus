'use client'

import { PortfolioGrid } from '@/components/career/PortfolioGrid'
import type { WorkPost } from '@/components/career/WorkCard'

export default function TagGrid({ posts, emptyText = 'No work with this tag yet.' }: { posts: WorkPost[]; emptyText?: string }) {
  return <PortfolioGrid posts={posts} showAuthor empty={<p className="cg-panel py-12 text-center text-sm text-[var(--muted-foreground)]">{emptyText}</p>} />
}
