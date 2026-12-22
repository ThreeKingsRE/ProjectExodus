'use client'

// The careers area, laid out like LinkedIn or Facebook.
// Desktop: your card and pages on the left, the feed in the middle, things to
// explore on the right. Tablet: left column and middle.
// Signed out, posting and My Career lead to joining or signing in, and the top
// bars offer Sign in.
// Phone: works like the apps. The feed fills the screen; a slim glass bar on top
// has your photo (opens a drawer with your card, pages and page switcher),
// search and notifications; a glass tab bar along the bottom has Feed, Explore,
// Post, My Career and More.

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { Bell, Briefcase, Compass, Home, LogIn, Menu, Plus, Search, X } from 'lucide-react'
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
  // the site header stays at the top too, so the phone bar sticks just under it
  useEffect(() => {
    const header = document.querySelector('body > div header, header')
    if (!header) return
    const set = () => document.documentElement.style.setProperty('--cg-head', `${(header as HTMLElement).offsetHeight}px`)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(header)
    return () => ro.disconnect()
  }, [])
  useEffect(() => {
    if (!drawer) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawer(false) }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [drawer])

  // visitors: posting and My Career start with joining or signing in
  const signedIn = !!me
  const postHref = signedIn ? '/my/career?post=1' : '/auth/signup?callbackUrl=%2Fmy%2Fcareer%3Fpost%3D1'
  const mineHref = signedIn ? '/my/career?view=page' : '/auth/signin?callbackUrl=%2Fmy%2Fcareer'
  const tabs: { id: Exclude<CareerTab, null> | 'more'; label: string; href?: string; icon: typeof Home }[] = [
    { id: 'feed', label: 'Feed', href: '/career', icon: Home },
    { id: 'explore', label: 'Explore', href: '/career/explore', icon: Compass },
    { id: 'post', label: 'Post', href: postHref, icon: Plus },
    { id: 'mine', label: 'My Career', href: mineHref, icon: Briefcase },
    { id: 'more', label: 'More', icon: Menu },
  ]
  const deskTabs = tabs.filter((t) => t.id === 'feed' || t.id === 'explore' || t.id === 'mine')

  return (
    <div className="cg cg-app">
      {/* phone: slim glass top bar */}
      <div className="cg-topbar sticky top-[var(--cg-head,0px)] z-40 flex items-center gap-2 px-3 py-2 md:hidden">
        <button type="button" onClick={() => setDrawer(true)} className="no-min-size grid h-10 w-10 shrink-0 place-items-center rounded-full" aria-label={`Open ${leftLabel.toLowerCase()}`}>
          {me ? <Avatar p={me} size={34} /> : <span className="cg-orb h-9 w-9"><Menu className="h-4 w-4" aria-hidden /></span>}
        </button>
        <p className="min-w-0 flex-1 truncate text-base font-black">{title}</p>
        <Link href="/explore" prefetch={false} className="cg-roundbtn no-min-size grid h-10 w-10 shrink-0 place-items-center" aria-label="Search"><Search className="h-4 w-4" aria-hidden /></Link>
        {me
          ? <Link href="/notifications" prefetch={false} className="cg-roundbtn no-min-size grid h-10 w-10 shrink-0 place-items-center" aria-label="Notifications"><Bell className="h-4 w-4" aria-hidden /></Link>
          : <Link href="/auth/signin?callbackUrl=%2Fcareer" prefetch={false} className="cg-btn cg-go cg-btn-sm no-min-size shrink-0"><LogIn className="h-4 w-4" aria-hidden /> Sign in</Link>}
      </div>

      {/* tablet and desktop: Facebook-style tab strip */}
      <div className="cg-deskbar hidden md:block">
        <div className="mx-auto flex max-w-[1180px] items-center gap-3 px-5">
          <p className="w-[220px] shrink-0 truncate text-sm font-black lg:w-[232px] xl:w-[248px]">Projxodus Careers</p>
          <nav className="flex flex-1 justify-center" aria-label="Careers">
            {deskTabs.map((t) => {
              const on = t.id === tab
              return (
                <Link key={t.id} href={t.href!} prefetch={false} aria-current={on ? 'page' : undefined}
                  className={`cg-desktab no-min-size flex h-12 min-w-[7.5rem] items-center justify-center gap-2 px-4 text-sm font-bold ${on ? 'on' : ''}`}>
                  <t.icon className="h-5 w-5" strokeWidth={on ? 2.5 : 2} aria-hidden /> {t.label}
                </Link>
              )
            })}
          </nav>
          <div className="flex w-[220px] shrink-0 justify-end gap-2 lg:w-[272px] xl:w-[288px]">
            {signedIn
              ? <Link href={postHref} prefetch={false} className="cg-btn cg-btn-sm cg-go"><Plus className="h-4 w-4" aria-hidden /> Post work</Link>
              : <>
                  <Link href="/auth/signin?callbackUrl=%2Fcareer" prefetch={false} className="cg-btn cg-btn-sm">Sign in</Link>
                  <Link href={postHref} prefetch={false} className="cg-btn cg-btn-sm cg-go">Join free</Link>
                </>}
          </div>
        </div>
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
