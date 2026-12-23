'use client'

import Link from 'next/link'
import { Pencil } from 'lucide-react'
import type { loadPortfolio } from '@/lib/career/server'
import { PortfolioGrid } from '@/components/career/PortfolioGrid'
import { ProfileHeader, Tabs } from '@/components/career/ProfileHeader'
import { ReviewQrButton } from '@/components/career/Reviews'

type Data = NonNullable<Awaited<ReturnType<typeof loadPortfolio>>>

export default function PortfolioView({ data, tab }: { data: Data; tab: 'work' | 'tagged' }) {
  const base = `/career/${data.profile.handle}`
  return (
    <>
      <ProfileHeader person={data.person} profile={data.profile} counts={data.counts} related={data.related}
        actions={data.isOwner && <Link href="/my/career" className="cg-btn cg-btn-sm cg-go"><Pencil className="h-3.5 w-3.5" aria-hidden /> Manage</Link>} />
      {data.profile.kind !== 'business' && <Tabs tab={tab} counts={data.counts} hrefs={{ work: base, tagged: `${base}?tab=tagged` }} />}
      {tab === 'work' || data.profile.kind === 'business'
        ? <PortfolioGrid posts={data.work} owner={data.isOwner}
            // your own posts (and the sample posts on test links): the QR code a customer scans to review the job
            renderFooter={(p) => (data.isOwner || p.id.startsWith('sample-')) && (
              <div className="flex justify-center border-t border-[var(--cg-ln)] pt-2"><ReviewQrButton postId={p.id} title={p.title} className="cg-btn w-full !min-h-12" /></div>
            )}
            empty={<p className="cg-panel py-12 text-center text-sm text-[var(--muted-foreground)]">No work posted yet.</p>} />
        : <PortfolioGrid posts={data.tagged} showAuthor empty={<p className="cg-panel py-12 text-center text-sm text-[var(--muted-foreground)]">Not tagged in any work yet.</p>} />}
    </>
  )
}
