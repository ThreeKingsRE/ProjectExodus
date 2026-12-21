'use client'

import { ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export interface OutlineItem {
  id: string
  number?: string
  label: string
  /** Pages or parts inside this section, shown under it like sub-pages. */
  children?: { label: string; href: string; external?: boolean }[]
}
export interface OutlineLink { label: string; href: string; hint?: string }

/**
 * A table of contents for a long initiative page, set in the narrow column beside the story
 * on wide screens (the story keeps two thirds). It works like the tabs in a document: each
 * section is a line, sections with sub-pages open to show them, and the section being read is
 * marked as you scroll. Phones do not show it; they keep the "Jump to a section" row.
 * The column is pinned to the viewport by script because the site's hidden page overflow
 * breaks CSS "sticky".
 */
export function InitiativeOutline({ items, links = [], title = 'On this page' }: { items: OutlineItem[]; links?: OutlineLink[]; title?: string }) {
  const column = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLElement>(null)
  const [active, setActive] = useState(items[0]?.id ?? '')
  const [open, setOpen] = useState<Record<string, boolean>>({})

  // Which section is being read: the last heading that has scrolled above a line near the top.
  useEffect(() => {
    const update = () => {
      let current = items[0]?.id ?? ''
      for (const item of items) {
        const el = document.getElementById(item.id)
        if (el && el.getBoundingClientRect().top <= 140) current = item.id
      }
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [items])

  // Pin the panel while its column is on screen, and let it rest at the column's end.
  useEffect(() => {
    const place = () => {
      const col = column.current
      const box = panel.current
      if (!col || !box) return
      if (window.innerWidth < 1024) { box.style.cssText = ''; return }
      const header = document.querySelector<HTMLElement>('body header')
      const top = Math.round((header ? Math.max(0, header.getBoundingClientRect().bottom) : 0) + 64)
      const c = col.getBoundingClientRect()
      const height = box.offsetHeight
      if (c.top >= top) box.style.cssText = ''
      else if (c.bottom - height <= top) box.style.cssText = `position:absolute;bottom:0;left:0;width:${c.width}px`
      else box.style.cssText = `position:fixed;top:${top}px;left:${Math.round(c.left)}px;width:${Math.round(c.width)}px`
    }
    place()
    window.addEventListener('scroll', place, { passive: true })
    window.addEventListener('resize', place)
    return () => { window.removeEventListener('scroll', place); window.removeEventListener('resize', place) }
  }, [])

  return <div ref={column} className="relative hidden lg:block">
    <nav ref={panel} aria-label={title} className="max-h-[calc(100vh-9rem)] overflow-y-auto rounded-2xl border border-[var(--init-line)] bg-[var(--init-bg)] p-4 shadow-[0_18px_40px_-30px_rgba(59,42,20,0.6)] [scrollbar-width:thin]">
      <p className="mb-2 px-2 text-xs font-bold uppercase tracking-wider text-[var(--init-mut)]">{title}</p>
      {links.length > 0 && <ul className="mb-3 space-y-1 border-b border-[var(--init-line)] pb-3">
        {links.map(link => <li key={link.href}><a href={link.href} title={link.hint} className="block rounded-lg px-2 py-1.5 text-sm font-semibold text-[var(--init-accink)] hover:bg-[var(--init-tint)]">{link.label}</a></li>)}
      </ul>}
      <ol className="space-y-0.5">
        {items.map(item => {
          const isActive = active === item.id
          const kids = item.children ?? []
          const expanded = kids.length > 0 && (open[item.id] ?? isActive)
          return <li key={item.id}>
            <div className={`flex items-center gap-1 rounded-lg ${isActive ? 'bg-[var(--init-pill)]' : 'hover:bg-[var(--init-tint)]'}`}>
              {kids.length > 0
                ? <button type="button" onClick={() => setOpen(o => ({ ...o, [item.id]: !expanded }))} aria-expanded={expanded} aria-label={`${expanded ? 'Hide' : 'Show'} the parts of ${item.label}`} title={expanded ? 'Hide the parts' : 'Show the parts'} className="grid h-8 w-6 shrink-0 place-items-center text-[var(--init-mut)]"><ChevronRight size={14} className={`transition-transform ${expanded ? 'rotate-90' : ''}`} aria-hidden="true" /></button>
                : <span className="w-6 shrink-0" aria-hidden="true" />}
              <a href={`#${item.id}`} aria-current={isActive ? 'location' : undefined} className={`min-w-0 flex-1 py-1.5 pr-2 text-sm leading-5 ${isActive ? 'font-bold text-[var(--init-accink)]' : 'font-medium text-[var(--init-ink)]'}`}>
                <span className="mr-1.5 text-xs text-[var(--init-mut)]">{item.number}</span>{item.label}
              </a>
            </div>
            {expanded && <ul className="ml-3 mt-0.5 space-y-0.5 border-l border-[var(--init-line)] pl-3">
              {kids.map(kid => <li key={kid.href}><a href={kid.href} {...(kid.external ? { target: '_blank', rel: 'noreferrer' } : {})} className="block rounded-md px-2 py-1 text-[13px] leading-5 text-[var(--init-mut)] hover:bg-[var(--init-tint)] hover:text-[var(--init-ink)]">{kid.label}</a></li>)}
            </ul>}
          </li>
        })}
      </ol>
    </nav>
  </div>
}
