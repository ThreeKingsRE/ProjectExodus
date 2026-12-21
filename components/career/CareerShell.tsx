'use client'

// The careers area, laid out like LinkedIn or Facebook.
// Desktop: your card and pages on the left, the feed in the middle, things to
// explore on the right. Tablet: left column and middle.
// Phone: works like the apps. The feed fills the screen; a slim glass bar on top
// has your photo (opens a drawer with your card, pages and page switcher),
// search and notifications; a glass tab bar along the bottom has Feed, Explore,
// Post, My Career and More.

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { Bell, Briefcase, Compass, Home, Menu, Plus, Search, X } from 'lucide-react'
import { Avatar, type Person } from './WorkCard'

export type CareerTab = 'feed' | 'explore' | 'post' | 'mine' | null

export function CareerShell({ left, right, children, top, me = null, title = 'My Career', tab = null, leftLabel = 'Your pages' }: {
  left: React.ReactNode
  right: React.ReactNode
  children: React.ReactNode
  /** Full-width strip above the columns */
  top?: React.ReactNode
  /** Signed-in viewer, for the photo in the phone's top bar */
  me?: Person | null
  /** Shown in the phone's top bar */
  title?: string
  /** Which bottom tab is lit on phones */
  tab?: CareerTab
  leftLabel?: string
}) {
  const [drawer, setDrawer] = useState(false)
  useEffect(() => {
    if (!drawer) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawer(false) }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [drawer])

  const tabs: { id: Exclude<CareerTab, null> | 'more'; label: string; href?: string; icon: typeof Home }[] = [
    { id: 'feed', label: 'Feed', href: '/career', icon: Home },
    { id: 'explore', label: 'Explore', href: '/career/explore', icon: Compass },
    { id: 'post', label: 'Post', href: '/my/career?post=1', icon: Plus },
    { id: 'mine', label: 'My Career', href: '/my/career?view=page', icon: Briefcase },
    { id: 'more', label: 'More', icon: Menu },
  ]

  return (
    <div className="cg cg-app">
      {/* phone: slim glass top bar */}
      <div className="cg-topbar sticky top-0 z-40 flex items-center gap-2 px-3 py-2 md:hidden">
        <button type="button" onClick={() => setDrawer(true)} className="no-min-size grid h-10 w-10 shrink-0 place-items-center rounded-full" aria-label={`Open ${leftLabel.toLowerCase()}`}>
          {me ? <Avatar p={me} size={34} /> : <span className="cg-orb h-9 w-9"><Menu className="h-4 w-4" aria-hidden /></span>}
        </button>
        <p className="min-w-0 flex-1 truncate text-base font-black">{title}</p>
        <Link href="/explore" prefetch={false} className="cg-roundbtn no-min-size grid h-10 w-10 shrink-0 place-items-center" aria-label="Search"><Search className="h-4 w-4" aria-hidden /></Link>
        {me && <Link href="/notifications" prefetch={false} className="cg-roundbtn no-min-size grid h-10 w-10 shrink-0 place-items-center" aria-label="Notifications"><Bell className="h-4 w-4" aria-hidden /></Link>}
      </div>
      {top}

      <div className="mx-auto grid max-w-[1180px] gap-4 px-2.5 pb-28 pt-3 sm:px-5 sm:py-6 md:grid-cols-[220px_minmax(0,1fr)] md:pb-6 lg:grid-cols-[232px_minmax(0,1fr)_272px] lg:gap-5 xl:grid-cols-[248px_minmax(0,620px)_288px] xl:justify-center">
        <aside className="hidden md:block" aria-label={leftLabel}>
          <div className="cg-rail sticky top-24 space-y-3">{left}</div>
        </aside>
        <div className="min-w-0 space-y-4">
          {children}
          {/* tablets: explore sits under the feed */}
          {right && <div className="hidden space-y-3 md:block lg:hidden">{right}</div>}
        </div>
        {right && (
          <aside className="hidden lg:block" aria-label="Explore">
            <div className="cg-rail sticky top-24 space-y-3">{right}</div>
          </aside>
        )}
      </div>

      {/* phone: glass tab bar */}
      <nav className="cg-tabbar fixed inset-x-0 bottom-0 z-40 md:hidden" aria-label="Careers">
        <ul className="mx-auto grid max-w-md grid-cols-5 px-1.5 pt-1.5">
          {tabs.map((t) => {
            const on = t.id === tab
            const inner = t.id === 'post'
              ? <span className="cg-orb h-11 w-11" style={{ '--c': 'var(--primary)' } as React.CSSProperties}><Plus className="h-5 w-5" aria-hidden /></span>
              : <><t.icon className="h-[22px] w-[22px]" strokeWidth={on ? 2.6 : 2} aria-hidden /><span className="text-[10px] font-bold">{t.label}</span></>
            const cls = `no-min-size flex h-14 w-full flex-col items-center justify-center gap-0.5 rounded-2xl transition-colors ${on ? 'text-[var(--primary)]' : 'text-[var(--muted-foreground)]'}`
            return (
              <li key={t.id}>
                {t.href
                  ? <Link href={t.href} prefetch={false} className={cls} aria-current={on ? 'page' : undefined} aria-label={t.id === 'post' ? 'Post your work' : undefined}>{inner}</Link>
                  : <button type="button" onClick={() => setDrawer(true)} className={cls}>{inner}</button>}
              </li>
            )
          })}
        </ul>
      </nav>

      {/* phone: drawer with your card, pages and shortcuts */}
      {/* drawn on the page body so it sits above the site header */}
      {drawer && createPortal(
        <div className="cg cg-portal fixed inset-0 z-[300] md:hidden" role="dialog" aria-modal="true" aria-label={leftLabel}>
          <button type="button" className="cg-scrim absolute inset-0" aria-label="Close" onClick={() => setDrawer(false)} />
          <div className="cg-float cg-drawer absolute inset-y-0 left-0 w-[86vw] max-w-sm overflow-y-auto rounded-none rounded-r-3xl p-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
            <div className="mb-2 flex items-center justify-between">
              <p className="px-1 text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">{leftLabel}</p>
              <button type="button" onClick={() => setDrawer(false)} className="cg-roundbtn no-min-size grid h-9 w-9 shrink-0 place-items-center" aria-label="Close"><X className="h-4 w-4" aria-hidden /></button>
            </div>
            <div className="space-y-3" onClick={(e) => { if ((e.target as HTMLElement).closest('a, [data-closes]')) setDrawer(false) }}>{left}</div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  )
}
