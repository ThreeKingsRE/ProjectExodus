'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { consumeHistoryPop, listenForHistoryPops, recordPage } from '@/lib/navigation/inAppHistory'
import dynamic from 'next/dynamic'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { KidsHeader } from '@/components/kids/KidsHeader'
import { KidsFooter } from '@/components/kids/KidsFooter'
import { onKidsHost } from '@/lib/kids/site'

// Lazy load decorative/non-critical components (client-only, no SSR)
const LazySkyBackground = dynamic(
  () => import('@/components/theme/SkyBackground').then(mod => ({ default: mod.SkyBackground })),
  { ssr: false }
)
const LazyProjectExodusAI = dynamic(
  () => import('@/components/ai/ProjectExodusAI').then(mod => ({ default: mod.ProjectExodusAI })),
  { ssr: false }
)
const LazyDecorativeBranches = dynamic(
  () => import('@/components/decorative/DecorativeBranches').then(mod => ({ default: mod.DecorativeBranches })),
  { ssr: false }
)

interface MainLayoutWrapperProps {
  children: React.ReactNode
  skyBackground?: React.ReactNode
  decorativeBranches?: React.ReactNode
  aiAssistant?: React.ReactNode
}

export function MainLayoutWrapper({
  children,
  skyBackground,
  decorativeBranches,
  aiAssistant
}: MainLayoutWrapperProps) {
  // Use lazy-loaded versions if props not provided
  const sky = skyBackground ?? <LazySkyBackground />
  const branches = decorativeBranches ?? <LazyDecorativeBranches />
  const ai = aiAssistant ?? <LazyProjectExodusAI />
  const pathname = usePathname()

  const firstPage = useRef(true)

  // Scroll to the top when a link opens a new page. On the browser's Back or Forward button, leave the
  // scroll position alone so the visitor returns to where they were on the earlier page.
  // The pages visited are also recorded, so back buttons know whether there is a previous page.
  useEffect(() => {
    listenForHistoryPops()
    if (!pathname) return
    const initial = firstPage.current
    firstPage.current = false
    const fromPop = consumeHistoryPop()
    recordPage(pathname, { initial, fromPop })
    if (!initial && !fromPop) window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  // Don't show main site header/footer/decorations on admin pages
  const isAdminRoute = pathname?.startsWith('/admin')

  // Full-screen pages that should not have footer and should not scroll
  const isFullScreenPage = pathname === '/messages' || pathname === '/notifications' || pathname === '/fishbowl/personal'

  // Pages that should not have footer but need scrolling (fishbowl + content below)
  const isScrollableFullPage = pathname === '/network'

  // Learning module pages - no footer, full viewport height, no scroll
  const isLearningPage = pathname?.startsWith('/learn/modules/')

  // Architecture game pages - no footer, full viewport height, no scroll
  const isArchitectureGame = pathname?.startsWith('/architecture/play')

  // Project creation wizard - no footer, full viewport height, no scroll
  const isProjectWizard = pathname === '/community/projects/new' || pathname === '/initiatives/new'

  // Printable pages (a My Career portfolio for an interview): just the page
  const isPrintPage = /^\/career\/[^/]+\/print$/.test(pathname ?? '')

  // Projxodus Kids (app/kids): the same sky and branches, with the kids' own header and footer,
  // and no Sage, menus, notifications or anything social. On kids.projxodus.com the address bar
  // can read "/" for the kids home, so the host decides too (same answer on server and browser).
  const isKidsSite = pathname?.startsWith('/kids') || onKidsHost()

  if (isAdminRoute || isPrintPage) {
    // Admin pages - completely clean, no theming decorations
    return <>{children}</>
  }

  if (isKidsSite) {
    return (
      <>
        {/* Decorations sit in their own box so Calm mode (kids Helpers) can hide them */}
        <div className="kids-decor" aria-hidden="true">
          {sky}
          {branches}
        </div>
        <div className="relative z-10 kids-site">
          <KidsHeader />
          {children}
          <KidsFooter />
        </div>
      </>
    )
  }

  // Every other page type shares one tree, so the header (its menu, badges and live
  // notifications) stays mounted when moving between page types instead of
  // remounting and fetching everything again.
  // - Architecture game, learning module, project wizard and full-screen pages
  //   (messages, notifications, fishbowl): viewport height, no footer.
  // - Network: no footer, content scrolls.
  // - Everything else: decorations, header, page and footer.
  const fixedHeight = isArchitectureGame || isLearningPage || isProjectWizard || isFullScreenPage
  const showFooter = !fixedHeight && !isScrollableFullPage
  const outerClass = fixedHeight
    ? `relative z-10 h-screen flex flex-col${isProjectWizard ? ' overflow-hidden' : ''}`
    : 'relative z-10'
  const contentClass = isProjectWizard
    ? 'flex-1 overflow-y-auto min-h-0'
    : fixedHeight
      ? 'flex-1 overflow-hidden min-h-0'
      : 'contents'

  return (
    <>
      {sky}
      {showFooter ? branches : null}
      <div className={outerClass} style={fixedHeight ? { height: '100dvh' } : undefined}>
        <Header />
        <div className={contentClass}>{children}</div>
        {showFooter ? <Footer /> : null}
      </div>
      {ai}
    </>
  )
}
