'use client'

import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type Card = { id: string; title: string; summary?: string; current?: boolean }

/**
 * The preview cards, rendered from plain data in one client component. As
 * server elements, a long list crossed React's streaming row budget and the
 * later cards reached the HTML out of order, so readers that don't run
 * scripts saw only a link (for example the v24.4 model card).
 */
export function FilePreviewList({ slug, groups }: { slug: string; groups: [string, Card[]][] }) {
  return <div className="mt-4 space-y-5 sm:mt-6 sm:space-y-7">
    {groups.map(([group, list]) => <div key={group}>
      <h3 className="mb-2 text-[var(--init-mut)] sm:mb-3">{group}</h3>
      <ul className="grid gap-2.5 sm:grid-cols-2 sm:gap-3">
        {list.map((item) => <li key={item.id}>
          <Link href={`/community/projects/${encodeURIComponent(slug)}/preview/${encodeURIComponent(item.id)}`} className={`flex h-full flex-col gap-1 rounded-xl border p-3 text-[var(--init-ink)] transition hover:border-[var(--init-acc)] sm:p-4 ${item.current ? 'border-[var(--init-acc)] bg-[var(--init-tint)]' : 'border-[var(--init-line)] bg-[var(--init-bg)]'}`}>
            {item.current && <span className="self-start rounded-full bg-[var(--init-acc)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--init-on-acc)] sm:text-xs">Latest version</span>}
            <span className="font-semibold">{item.title}</span>
            {item.summary && <span className="text-xs leading-5 text-[var(--init-mut)] sm:text-sm">{item.summary}</span>}
            <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-bold">Preview <ArrowRight size={14} aria-hidden="true" /></span>
          </Link>
        </li>)}
      </ul>
    </div>)}
  </div>
}
