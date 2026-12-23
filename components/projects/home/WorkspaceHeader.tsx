'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { BackLink } from '@/components/navigation/BackLink'
import { BookOpen, CalendarRange, ChevronLeft, Compass, FolderOpen, Home, MessageSquare, MoreHorizontal, Settings, Users, type LucideIcon } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'
import { areaOf, areasFor, type AreaId, type WorkspacePage, type WorkspaceRole } from '@/lib/projects/workspace-nav'
import type { Go } from '@/lib/projects/home'
import { GoLink } from './HomeCards'

const AREA_ICON: Record<AreaId, LucideIcon> = { home: Home, files: FolderOpen, calendar: CalendarRange, discuss: MessageSquare, people: Users, learn: BookOpen, about: Compass }

export interface MenuItem { label: string; hint?: string; onSelect?: () => void; href?: string; danger?: boolean; checked?: boolean }

/** The initiative's own menu: everything an owner used to have as a row of buttons, one tap away. */
function ManageMenu({ items }: { items: MenuItem[] }) {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!open) return
    const outside = (event: PointerEvent) => { if (!box.current?.contains(event.target as Node)) setOpen(false) }
    const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { setOpen(false); button.current?.focus() } }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', escape)
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape) }
  }, [open])
  const line = 'no-min-size flex min-h-11 w-full flex-col items-start justify-center rounded-lg px-3 py-1.5 text-left text-sm font-medium transition-colors hover:bg-[var(--init-tint)]'
  return <div ref={box} className="relative">
    <Hint label="Edit, public page and more" side="bottom" className={open ? '[&>span]:hidden' : ''}><button ref={button} type="button" aria-expanded={open} onClick={() => setOpen(on => !on)} className="no-min-size inline-flex h-9 items-center gap-1.5 rounded-lg border border-[var(--init-line)] bg-[var(--init-bg)] px-3 text-[13px] font-medium hover:border-[var(--init-mut)]"><MoreHorizontal className="h-4 w-4" aria-hidden="true" />Manage</button></Hint>
    {open && <div className="absolute right-0 top-full z-40 mt-2 w-64 !max-w-[calc(100vw-2rem)] rounded-xl border border-[var(--init-line)] bg-[var(--init-bg)] p-1.5 shadow-xl">
      <ul>{items.map(item => {
        const text = <><span className={`flex w-full items-center justify-between gap-3 ${item.danger ? 'text-red-600' : ''}`}>{item.label}{item.checked !== undefined && <span className="text-xs font-normal text-[var(--init-mut)]">{item.checked ? 'On' : 'Off'}</span>}</span>{item.hint && <span className="text-xs font-normal leading-4 text-[var(--init-mut)]">{item.hint}</span>}</>
        return <li key={item.label} className={item.danger ? 'mt-1 border-t border-[var(--init-line)] pt-1' : ''}>{item.href
          ? <a href={item.href} className={`${line} !text-[var(--init-ink)]`}>{text}</a>
          : <button type="button" {...(item.checked !== undefined ? { role: 'switch', 'aria-checked': item.checked } : {})} onClick={() => { item.onSelect?.(); if (item.checked === undefined) setOpen(false) }} className={line}>{text}</button>}</li>
      })}</ul>
    </div>}
  </div>
}

/** Name, tabs, and the pages under the open tab. Short enough that the dashboard starts near the top of the screen. */
export function WorkspaceHeader({ backHref, name, cover, facts, role, page, menu, side, lessons = true, onGo }: {
  /** Where Back goes when there is no earlier page in this tab. */
  backHref: string; name: string; cover: string | null; facts: string[]; role: WorkspaceRole; page: WorkspacePage; menu: MenuItem[]
  /** Follow and ask-to-join controls for people who are not on the team. */
  side?: ReactNode
  /** Whether there are any lessons, so the Learn tab never opens onto an empty page. */
  lessons?: boolean; onGo: (go: Go) => void
}) {
  const areas = areasFor(role, lessons)
  const openArea = areaOf(page)
  const pages = areas.find(area => area.id === openArea)?.pages ?? []
  return <>
    <div className="border-b border-[var(--init-line)] bg-[var(--init-bg)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8"><div className="mx-auto !max-w-6xl pt-3 sm:pt-5">
        <div className="flex min-h-9 items-center justify-between gap-3">
          <BackLink href={backHref} className="no-min-size -ml-1 inline-flex min-h-8 items-center gap-0.5 text-[13px] !text-[var(--init-mut)] hover:!text-[var(--init-ink)]"><ChevronLeft className="h-4 w-4" aria-hidden="true" />Back</BackLink>
          <div className="flex shrink-0 items-center gap-2">
            {role !== 'visitor' && <Hint label={role === 'team' ? 'Settings' : 'Your email choices'} side="bottom"><button type="button" aria-label="Settings" aria-current={page === 'settings' ? 'page' : undefined} onClick={() => onGo({ page: 'settings' })} className={`no-min-size grid h-9 w-9 place-items-center rounded-lg border border-[var(--init-line)] hover:border-[var(--init-mut)] ${page === 'settings' ? 'bg-[var(--init-pill)] text-[var(--init-accink)]' : ''}`}><Settings className="h-4 w-4" aria-hidden="true" /></button></Hint>}
            {menu.length > 0 && <ManageMenu items={menu} />}
          </div>
        </div>
          <div className="mt-1.5 flex min-w-0 items-center gap-3 sm:gap-4">
            {cover && <img src={cover} alt="" width={72} height={56} className="!h-12 !w-12 shrink-0 rounded-lg object-cover sm:!h-14 sm:!w-[4.5rem]" />}
            <div className="min-w-0">
              <h1 className="break-words !text-xl !leading-tight !tracking-[-0.02em] sm:!text-[1.75rem]">{name}</h1>
              <p className="mt-0.5 text-[13px] leading-5 text-[var(--init-mut)]">{facts.join(' · ')}</p>
            </div>
          </div>
        {side && <div className="workspace-soft mt-3">{side}</div>}
        <nav aria-label="Workspace" className="mt-3 sm:mt-4">
          <ul className="grid auto-cols-fr grid-flow-col sm:flex sm:gap-1">
            {areas.map(area => {
              const Icon = AREA_ICON[area.id]
              const active = area.id === openArea
              return <li key={area.id} className="min-w-0"><GoLink go={{ page: area.pages[0].id }} onGo={onGo} label={area.label}
                className={`no-min-size -mb-px flex min-h-12 flex-col items-center justify-center gap-1 border-b-2 text-[11px] leading-none transition-colors sm:min-h-11 sm:flex-row sm:gap-2 sm:px-3.5 sm:text-sm ${active ? '!border-[var(--init-acc)] font-semibold text-[var(--init-ink)]' : '!border-transparent text-[var(--init-mut)] hover:text-[var(--init-ink)]'}`}>
                <Icon className={`h-[18px] w-[18px] sm:h-4 sm:w-4 ${active ? 'text-[var(--init-accink)]' : ''}`} aria-hidden="true" /><span aria-current={active ? 'page' : undefined}>{area.label}</span>
              </GoLink></li>
            })}
          </ul>
        </nav>
      </div></div>
    </div>
    {pages.length > 1 && <div className="container mx-auto px-4 sm:px-6 lg:px-8"><nav aria-label="Pages in this tab" className="mx-auto !max-w-6xl pt-3 sm:pt-4">
      <ul className="flex gap-1.5 overflow-x-auto [scrollbar-width:none]">{pages.map(p => <li key={p.id} className="shrink-0"><GoLink go={{ page: p.id }} onGo={onGo} className={`no-min-size inline-flex min-h-9 items-center rounded-lg px-3 text-[13px] transition-colors sm:text-sm ${p.id === page ? 'bg-[var(--init-pill)] font-semibold text-[var(--init-accink)]' : 'text-[var(--init-mut)] hover:bg-[var(--init-tint)] hover:text-[var(--init-ink)]'}`}><span title={p.hint}>{p.label}</span></GoLink></li>)}</ul>
    </nav></div>}
  </>
}
