'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'

type Card = { id: string; title: string; summary?: string; current?: boolean }

/**
 * The preview list, rendered from plain data in one client component. As
 * server elements, a long list crossed React's streaming row budget and the
 * later cards reached the HTML out of order, so readers that don't run
 * scripts saw only a link (for example the v24.4 model card).
 *
 * Groups are collapsible so a long list reads as a short table of contents: the first group
 * is open, the rest show a title and a count. Files are compact rows, not big cards.
 * Closed groups stay in the HTML, so readers without scripts still see everything.
 */
export function FilePreviewList({ slug, groups, compact = false }: { slug: string; groups: [string, Card[]][]; compact?: boolean }) {
  // compact (Riverknoll preview, Stef Dec 21): every group starts closed and rows show short titles only.
  const [openGroups, setOpenGroups] = useState<Set<string>>(() => new Set(compact ? [] : groups.slice(0, 1).map(([name]) => name)))
  const allOpen = openGroups.size === groups.length
  const toggle = (name: string, open: boolean) => setOpenGroups(previous => {
    const next = new Set(previous)
    if (open) next.add(name); else next.delete(name)
    return next
  })
  const inset = compact ? '' : 'px-4'
  const row = (item: Card) => (
              <li key={item.id}>
                <Link href={`/community/projects/${encodeURIComponent(slug)}/preview/${encodeURIComponent(item.id)}`} className={`flex items-center gap-3 ${inset} py-2.5 text-[var(--init-ink)] transition ${compact ? 'pl-4 text-sm hover:text-[var(--init-accink)]' : 'hover:bg-[var(--init-tint)]'}`}>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-2">
                      <span className={compact ? '' : 'font-medium'}>{compact ? item.title.replace(/\s*\(.*?\)/g, '').replace(/:.*$/, '') : item.title}</span>
                      {item.current && <span className={compact ? 'text-xs text-[var(--init-accink)]' : 'rounded-full bg-[var(--init-acc)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--init-on-acc)]'}>Latest</span>}
                    </span>
                    {!compact && item.summary && <span className="mt-0.5 line-clamp-2 block text-xs leading-5 text-[var(--init-mut)]">{item.summary}</span>}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-bold">{compact ? <span className="sr-only">Preview</span> : 'Preview'} <ArrowRight size={14} className={compact ? 'text-[var(--init-mut)]' : ''} aria-hidden="true" /></span>
                </Link>
              </li>
  )
  return <div className="mt-4 sm:mt-6">
    {groups.length > 1 && (
      <div className="mb-2 flex justify-end">
        <button type="button" onClick={() => setOpenGroups(allOpen ? new Set() : new Set(groups.map(([name]) => name)))} className={compact ? 'text-xs text-[var(--init-mut)] underline underline-offset-4 hover:text-[var(--init-ink)]' : 'text-xs font-semibold underline'}>{allOpen ? 'Collapse all' : 'Expand all'}</button>
      </div>
    )}
    <div className={`divide-y divide-[var(--init-line)] ${compact ? 'border-y border-[var(--init-line)]' : 'rounded-2xl border border-[var(--init-line)]'}`}>
      {groups.map(([group, list]) => (
        <details key={group} open={openGroups.has(group)} onToggle={event => toggle(group, event.currentTarget.open)} className="group">
          <summary className={`flex cursor-pointer list-none items-center justify-between gap-3 ${inset} py-3 marker:hidden [&::-webkit-details-marker]:hidden`}>
            <span className={`min-w-0 text-[var(--init-ink)] ${compact ? 'font-medium' : 'font-semibold'}`}>{group}</span>
            <span className="flex shrink-0 items-center gap-2 text-xs text-[var(--init-mut)]">{list.length} {list.length === 1 ? 'file' : 'files'}<ChevronDown size={16} aria-hidden="true" className="transition-transform group-open:rotate-180" /></span>
          </summary>
          {/* compact: the newest file of each group, with its earlier versions folded under it (Stef, Dec 22) */}
          <ul className="divide-y divide-[var(--init-line)] border-t border-[var(--init-line)]">
            {(compact ? list.slice(0, 1) : list).map(item => row(item))}
          </ul>
          {compact && list.length > 1 && <details className="group/older border-t border-[var(--init-line)]">
            <summary className="flex cursor-pointer list-none items-center gap-2 py-2.5 pl-4 text-xs text-[var(--init-mut)] marker:hidden hover:text-[var(--init-ink)] [&::-webkit-details-marker]:hidden">{list.length - 1} earlier {list.length - 1 === 1 ? 'version' : 'versions'}<ChevronDown size={14} aria-hidden="true" className="transition-transform group-open/older:rotate-180" /></summary>
            <ul className="divide-y divide-[var(--init-line)] border-t border-[var(--init-line)]">
              {list.slice(1).map(item => row(item))}
            </ul>
          </details>}
        </details>
      ))}
    </div>
  </div>
}
