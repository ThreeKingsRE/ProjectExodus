'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'

/**
 * A slim bar with the initiative's name and main actions that slides in once the top of the
 * page has scrolled away, with a thin line showing how far down you are. It is pinned to the
 * viewport (not "sticky", which the site's hidden page overflow breaks) and always sits just
 * below the site header when that header is on screen, so the two never overlap.
 */
export function InitiativeStickyBar({ children, after = 360, contained = false }: { children: ReactNode; after?: number; /** Keep the content in line with the page column on wide screens. */ contained?: boolean }) {
  const bar = useRef<HTMLDivElement>(null)
  const line = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const header = document.querySelector<HTMLElement>('body header')
    const update = () => {
      const node = bar.current
      if (!node) return
      const covered = header ? Math.max(0, header.getBoundingClientRect().bottom) : 0
      node.style.top = `${Math.round(covered)}px`
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      if (line.current) line.current.style.width = `${scrollable > 0 ? Math.min(100, (window.scrollY / scrollable) * 100) : 0}%`
      setShown(window.scrollY > after)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [after])

  return <div ref={bar} aria-hidden={!shown} className={`fixed inset-x-0 top-0 z-40 border-b border-[var(--init-line)] bg-[var(--init-bg)]/95 shadow-sm backdrop-blur transition duration-200 ${contained ? '!shadow-none' : ''} ${shown ? 'translate-y-0 opacity-100' : 'pointer-events-none invisible -translate-y-2 opacity-0'}`}>
    <div className={`mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2 sm:px-8 ${contained ? '!max-w-6xl' : ''}`}>{children}</div>
    <div className="h-0.5"><div ref={line} className="h-full bg-[var(--init-acc)]" style={{ width: 0 }} /></div>
  </div>
}
