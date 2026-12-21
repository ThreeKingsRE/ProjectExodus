'use client'

import { ChevronRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { showConversation } from './ConversationWalk'

export interface OutlineItem {
  id: string
  number?: string
  label: string
  /** Pages or parts inside this section, shown under it like sub-pages. */
  children?: { label: string; href: string; external?: boolean; /** Which conversation card to show, for parts of the conversations. */ card?: number }[]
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
      const top = Math.round((header ? Math.max(0, header.getBoundingClientRect().bottom) : 0) + 84)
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
    <nav ref={panel} aria-label={title} className="max-h-[calc(100vh-10rem)] overflow-y-auto bg-[var(--init-bg)] pr-2 [scrollbar-width:thin]">
      <p className="mb-2 pl-4 text-sm text-[var(--init-mut)]">{title}</p>
      <ol className="border-l border-[var(--init-line)]">
        {items.map(item => {
          const isActive = active === item.id
          const kids = item.children ?? []
          const expanded = kids.length > 0 && (open[item.id] ?? isActive)
          return <li key={item.id}>
            <div className={`-ml-px flex items-start gap-1 border-l-2 pl-4 ${isActive ? '!border-[var(--init-acc)]' : '!border-transparent'}`}>
              <a href={`#${item.id}`} aria-current={isActive ? 'location' : undefined} className={`flex min-w-0 flex-1 gap-2 py-1.5 text-sm leading-5 transition-colors hover:text-[var(--init-ink)] ${isActive ? 'font-semibold text-[var(--init-ink)]' : 'text-[var(--init-mut)]'}`}>
                <span className="w-3 shrink-0 font-normal tabular-nums text-[var(--init-mut)]">{item.number}</span><span className="min-w-0">{item.label}</span>
              </a>
              {kids.length > 0 && <button type="button" onClick={() => setOpen(o => ({ ...o, [item.id]: !expanded }))} aria-expanded={expanded} aria-label={`${expanded ? 'Hide' : 'Show'} the parts of ${item.label}`} title={expanded ? 'Hide the parts' : 'Show the parts'} className="no-min-size grid h-8 w-8 shrink-0 place-items-center text-[var(--init-mut)] hover:text-[var(--init-ink)]"><ChevronRight size={14} className={`transition-transform ${expanded ? 'rotate-90' : ''}`} aria-hidden="true" /></button>}
            </div>
            {expanded && <ul className="mb-1.5 pl-9 pr-8">
              {kids.map(kid => <li key={kid.label}><a href={kid.href} {...(kid.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                onClick={event => { if (kid.card !== undefined && showConversation(kid.card)) event.preventDefault() }}
                className="block py-1 text-[13px] leading-5 text-[var(--init-mut)] transition-colors hover:text-[var(--init-ink)]">{kid.label}</a></li>)}
            </ul>}
          </li>
        })}
      </ol>
      {links.length > 0 && <ul className="mt-5 pl-4">
        {links.map(link => <li key={link.href}><a href={link.href} title={link.hint} className="block py-1 text-sm text-[var(--init-mut)] underline-offset-4 transition-colors hover:text-[var(--init-ink)] hover:underline">{link.label}</a></li>)}
      </ul>}
    </nav>
  </div>
}
