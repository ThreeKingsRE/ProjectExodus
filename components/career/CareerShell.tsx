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

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Bell, Briefcase, Compass, Home, LogIn, Menu, Plus, Search, Sparkles, X } from 'lucide-react'
import { keepPositionWhileLeaving } from '@/lib/hooks/useScrollPosition'
import { Avatar, type Person } from './WorkCard'

export type CareerTab = 'feed' | 'explore' | 'post' | 'mine' | null

// which tab and title a careers address belongs to, for the loading frame
function guessTab(path: string): { tab: CareerTab; title: string } {
  if (path === '/career') return { tab: 'feed', title: 'Feed' }
  if (path.startsWith('/career/explore') || path.startsWith('/career/tag/')) return { tab: 'explore', title: 'Explore' }
  if (path.startsWith('/my/career')) return { tab: 'mine', title: 'My Career' }
  if (path.startsWith('/careers')) return { tab: null, title: 'Volunteer' }
  return { tab: null, title: '' }
}

// grey placeholder cards shown in the middle while the next page loads
export function CareerSkeletonFeed() {
  return (
    <div className="space-y-4" aria-hidden>
      {[0, 1].map((i) => (
        <div key={i} className="cg-panel cg-post overflow-hidden">
          <div className="flex items-center gap-3 p-3">
            <span className="cg-skel h-10 w-10 rounded-full" />
            <span className="space-y-1.5"><span className="cg-skel block h-3 w-32 rounded-full" /><span className="cg-skel block h-2.5 w-20 rounded-full" /></span>
          </div>
          <div className="cg-skel aspect-[4/5] w-full rounded-none" />
          <div className="space-y-2 p-4"><span className="cg-skel block h-3 w-3/4 rounded-full" /><span className="cg-skel block h-3 w-1/2 rounded-full" /></div>
        </div>
      ))}
    </div>
  )
}

function SkeletonRail() {
  return <div className="cg-panel p-4" aria-hidden><span className="cg-skel block h-3 w-24 rounded-full" /><span className="cg-skel mt-3 block h-24 w-full rounded-2xl" /></div>
}

// The whole careers frame with placeholders, used by loading.tsx so the bars and
// columns stay put while the next careers page loads instead of the screen going blank.
export function CareerLoading() {
  return (
    <CareerShell pending left={<SkeletonRail />} right={<SkeletonRail />}>
      <CareerSkeletonFeed />
    </CareerShell>
  )
}

// Pages already fetched ahead in this visit, and when: the router keeps a fetched
// page for 5 minutes, so ask again only after that.
const warmed = new Map<string, number>()
const WARM_MS = 4.5 * 60_000
function warmPage(router: { prefetch: (href: string, o?: never) => void }, here: string, href: string) {
  const to = href.split('?')[0]
  const now = Date.now()
  if (to === here || (warmed.get(href) ?? 0) > now - WARM_MS) return
  warmed.set(href, now)
  router.prefetch(href, { kind: 'full' } as never)
}

export function CareerShell({ left, right, children, top, me = null, title: titleProp = 'My Career', tab: tabProp = null, leftLabel = 'Your pages', pending = false }: {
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
  /** Loading frame: who is signed in isn't known yet */
  pending?: boolean
}) {
  const [drawer, setDrawer] = useState<false | 'left' | 'right'>(false)
  const pathname = usePathname() ?? ''
  const router = useRouter()
  // Fetch a careers page ahead, whole, so tapping it opens at once. Only on a sign
  // the person is about to go there (a finger on the tab, a mouse over it), plus
  // Feed and Explore once the page is idle: a few cheap requests, not one per link.
  const warm = (href: string) => warmPage(router, pathname, href)
  const intent = (href: string) => ({
    onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === 'mouse') warm(href) },
    onTouchStart: () => warm(href),
    onFocus: () => warm(href),
  })
  // a tapped tab lights up and the middle shows placeholders straight away,
  // before the next page has even been asked for
  const [going, setGoing] = useState<{ from: string; to: string } | null>(null)
  const goingNow = going && going.from === pathname ? going.to : null
  const guess = guessTab(goingNow ?? pathname)
  const tab = pending || goingNow ? guess.tab : tabProp
  const title = pending ? guess.title : goingNow ? (guess.title || titleProp) : titleProp
  const slow = useRef<ReturnType<typeof setTimeout> | null>(null)
  const onTab = (href: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
    const to = href.split('?')[0]
    if (to === pathname || !to.startsWith('/career') && !to.startsWith('/my/career')) return
    keepPositionWhileLeaving()
    window.scrollTo({ top: 0, behavior: 'instant' })
    // a page fetched ahead opens at once: only show placeholders if it's still
    // coming a moment later, so a fast change never flashes a grey frame
    const from = pathname
    if (slow.current) clearTimeout(slow.current)
    slow.current = setTimeout(() => setGoing({ from, to }), 140)
  }
  // the new page arrived: drop any placeholder still waiting to show
  useEffect(() => () => { if (slow.current) clearTimeout(slow.current) }, [pathname])
  // if the next page never arrives, put the current one back
  useEffect(() => {
    if (!going) return
    const t = setTimeout(() => setGoing(null), 10000)
    return () => clearTimeout(t)
  }, [going])
  // once this page has settled, fetch Feed and Explore ahead (shared 5-minute
  // data on the server, so this costs no extra database reads)
  useEffect(() => {
    if (pending) return
    const go = () => { warm('/career'); warm('/career/explore') }
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void }
    const t = setTimeout(() => { if (w.requestIdleCallback) w.requestIdleCallback(go, { timeout: 3000 }); else go() }, 1500)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, pending])
  // the stars behind the site keep moving otherwise, unseen under this page
  useEffect(() => {
    document.documentElement.dataset.cgApp = '1'
    window.dispatchEvent(new Event('sky:pause'))
    return () => {
      delete document.documentElement.dataset.cgApp
      // moving to another careers page mounts a new frame straight away: only
      // wake the sky if nothing covers it a moment later
      setTimeout(() => { if (!document.documentElement.dataset.cgApp) window.dispatchEvent(new Event('sky:resume')) }, 300)
    }
  }, [])
  // the site header stays at the top too, so the phone bar sticks just under it
  // follow where the header's bottom edge really is (it can slide away), so the
  // bar never leaves a gap or slips under it; set before the first paint
  useLayoutEffect(() => {
    const header = document.querySelector('header') as HTMLElement | null
    if (!header) return
    let last = -1
    let raf = 0
    const set = () => {
      raf = 0
      const r = header.getBoundingClientRect()
      const shown = getComputedStyle(header).opacity !== '0'
      const px = shown ? Math.max(0, Math.round(r.bottom)) : 0
      if (px !== last) { last = px; document.documentElement.style.setProperty('--cg-head', `${px}px`) }
    }
    const queue = () => { if (!raf) raf = requestAnimationFrame(set) }
    set()
    const ro = new ResizeObserver(queue)
    ro.observe(header)
    window.addEventListener('scroll', queue, { passive: true })
    header.addEventListener('transitionend', queue)
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', queue)
      header.removeEventListener('transitionend', queue)
      if (raf) cancelAnimationFrame(raf)
    }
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
  const postHref = signedIn || pending ? '/my/career?post=1' : '/auth/signup?callbackUrl=%2Fmy%2Fcareer%3Fpost%3D1'
  const mineHref = signedIn || pending ? '/my/career?view=page' : '/auth/signin?callbackUrl=%2Fmy%2Fcareer'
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
      <div className="cg-topbar sticky top-[var(--cg-head,0px)] z-40 grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-2 md:hidden">
        <button type="button" onClick={() => setDrawer('left')} className="no-min-size grid h-10 w-10 shrink-0 place-items-center justify-self-start rounded-full" aria-label={`Open ${leftLabel.toLowerCase()}`}>
          {me ? <Avatar p={me} size={34} /> : pending ? <span className="cg-skel h-[34px] w-[34px] rounded-full" /> : <span className="cg-orb h-9 w-9"><Menu className="h-4 w-4" aria-hidden /></span>}
        </button>
        <p className="min-w-0 max-w-[55vw] truncate text-center text-base font-black">{title}</p>
        <div className="flex items-center justify-end gap-2">
        <Link href="/explore" prefetch={false} className="cg-roundbtn no-min-size grid h-10 w-10 shrink-0 place-items-center" aria-label="Search"><Search className="h-4 w-4" aria-hidden /></Link>
        {pending
          ? <span className="cg-skel h-10 w-10 shrink-0 rounded-full" aria-hidden />
          : me
          ? <Link href="/notifications" prefetch={false} className="cg-roundbtn no-min-size grid h-10 w-10 shrink-0 place-items-center" aria-label="Notifications"><Bell className="h-4 w-4" aria-hidden /></Link>
          : <Link href="/auth/signin?callbackUrl=%2Fcareer" prefetch={false} className="cg-btn cg-go cg-btn-sm no-min-size shrink-0"><LogIn className="h-4 w-4" aria-hidden /> Sign in</Link>}
        </div>
      </div>

      {/* tablet and desktop: Facebook-style tab strip */}
      <div className="cg-deskbar hidden md:block">
        <div className="mx-auto flex max-w-[1180px] items-center gap-3 px-5">
          <p className="w-[220px] shrink-0 truncate text-sm font-black lg:w-[256px] xl:w-[272px]">Projxodus Careers</p>
          <nav className="flex flex-1 justify-center" aria-label="Careers">
            {deskTabs.map((t) => {
              const on = t.id === tab
              return (
                <Link key={t.id} href={t.href!} prefetch={false} {...intent(t.href!)} onClick={onTab(t.href!)} aria-current={on ? 'page' : undefined}
                  className={`cg-desktab no-min-size flex h-12 min-w-[7.5rem] items-center justify-center gap-2 px-4 text-sm font-bold ${on ? 'on' : ''}`}>
                  <t.icon className="h-5 w-5" strokeWidth={on ? 2.5 : 2} aria-hidden /> {t.label}
                </Link>
              )
            })}
          </nav>
          <div className="flex w-[220px] shrink-0 justify-end gap-2 lg:w-[256px] xl:w-[272px]">
            {pending
              ? <span className="cg-skel h-9 w-28 rounded-full" aria-hidden />
              : signedIn
              ? <Link href={postHref} prefetch={false} className="cg-btn cg-btn-sm cg-go"><Plus className="h-4 w-4" aria-hidden /> Post a job</Link>
              : <>
                  <Link href="/auth/signin?callbackUrl=%2Fcareer" prefetch={false} className="cg-btn cg-btn-sm">Sign in</Link>
                  <Link href={postHref} prefetch={false} className="cg-btn cg-btn-sm cg-go">Join free</Link>
                </>}
          </div>
        </div>
      </div>
      {top}

      <div className="mx-auto grid max-w-[1180px] gap-4 px-2.5 pb-28 pt-3 sm:px-5 sm:py-6 md:grid-cols-[220px_minmax(0,1fr)] md:pb-6 lg:grid-cols-[256px_minmax(0,1fr)_256px] lg:gap-5 xl:grid-cols-[272px_minmax(0,620px)_272px] xl:justify-center">
        <aside className="hidden md:block" aria-label={leftLabel}>
          <div className="cg-rail sticky top-24 space-y-3">{left}</div>
        </aside>
        <div className="min-w-0 space-y-4">
          {goingNow ? <CareerSkeletonFeed /> : children}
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
                  ? <Link href={t.href} prefetch={false} {...intent(t.href)} onClick={onTab(t.href)} className={cls} aria-current={on ? 'page' : undefined} aria-label={t.id === 'post' ? 'Post a job' : undefined}>{inner}</Link>
                  : <button type="button" onClick={() => setDrawer('right')} className={cls}>{inner}</button>}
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
          <div className={`cg-float cg-drawer ${drawer === 'right' ? 'cg-drawer-r right-0' : 'left-0'} absolute inset-y-0 w-[86vw] max-w-sm overflow-y-auto rounded-none p-3 pt-[max(0.75rem,env(safe-area-inset-top))]`}>
            <div className="mb-2 flex items-center justify-between">
              <p className="px-1 text-xs font-bold uppercase tracking-wider text-[var(--muted-foreground)]">{leftLabel}</p>
              <button type="button" onClick={() => setDrawer(false)} className="cg-roundbtn no-min-size grid h-9 w-9 shrink-0 place-items-center" aria-label="Close"><X className="h-4 w-4" aria-hidden /></button>
            </div>
            <div className="space-y-3" onClick={(e) => { if ((e.target as HTMLElement).closest('a, [data-closes]')) setDrawer(false) }}>
              {left}
              {/* Sage's floating button stays off the feed on phones; it lives here instead */}
              <button type="button" data-closes onClick={() => window.dispatchEvent(new Event('sage:open'))}
                className="cg-panel cg-panel-sm flex w-full items-center gap-3 p-3 text-left text-sm font-bold">
                <span className="cg-orb h-9 w-9 shrink-0" style={{ '--c': 'var(--primary)' } as React.CSSProperties}><Sparkles className="h-4 w-4" aria-hidden /></span>
                Ask Sage
              </button>
            </div>
          </div>
        </div>,
        document.body,
      )}
    </div>
  )
}
