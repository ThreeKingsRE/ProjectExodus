'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Leaf } from 'lucide-react'
import { useBand, useKid } from './useKid'
import { avatarEmoji } from '@/lib/kids/avatars'
import { onKidsHost } from '@/lib/kids/site'
import { KidsHelpers } from './a11y/KidsHelpers'

/** The kids' header: the main site's leaf and wordmark, with a KIDS badge and big, friendly tabs. */
export function KidsHeader() {
  const me = useKid()
  const band = useBand()
  const rawPath = usePathname() || '/'
  // On kids.projxodus.com the address bar can read "/" while the page is /kids; read it after mount
  const [path, setPath] = useState('/kids')
  useEffect(() => {
    setPath(onKidsHost() && !rawPath.startsWith('/kids') ? `/kids${rawPath === '/' ? '' : rawPath}` : rawPath)
  }, [rawPath])

  const tabs = [
    { href: '/kids', label: 'Playground', emoji: '🛝', active: path === '/kids' },
    { href: band ? `/kids/learn/${band}` : '/kids/learn', label: 'Explore', emoji: '🗺️', active: path.startsWith('/kids/learn') },
    { href: '/kids/library', label: 'Stories', emoji: '📚', active: path.startsWith('/kids/library') },
    { href: '/kids/me', label: 'My Stars', emoji: '⭐', active: path.startsWith('/kids/me') },
    { href: '/kids/grown-ups', label: 'Grown-ups', emoji: '🧑‍🏫', active: path.startsWith('/kids/grown-ups') },
  ]

  return (
    <>
    <a href="#kids-main" className="kids-skip">Skip to the page</a>
    <header className="kids-header sticky top-0 z-50 bg-[var(--card)]/85 backdrop-blur-md border-b-4 border-dashed border-[var(--border)]">
      <nav aria-label="Projxodus Kids" className="container mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 h-16 sm:h-20">
          <Link href="/kids" className="group flex items-center gap-2 sm:gap-3 flex-shrink-0" aria-label="Projxodus Kids home">
            <span className="kids-wiggle-hover w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-moss-600 to-ocean-600 flex items-center justify-center shadow-lg">
              <Leaf className="w-5 h-5 sm:w-7 sm:h-7 text-white" aria-hidden="true" />
            </span>
            <span className="flex items-center gap-1.5 leading-none">
              <span className="kids-brand-name hidden sm:block whitespace-nowrap text-xl 2xl:text-2xl font-black text-[var(--foreground)] tracking-tight">PROJECT EXODUS</span>
              <span className="kids-badge rounded-full px-2.5 py-1 text-sm sm:text-base font-black text-white bg-gradient-to-r from-amber-400 via-pink-400 to-sky-400 shadow">KIDS</span>
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {tabs.map(t => (
              <Link key={t.label} href={t.href}
                className={`kids-tab rounded-2xl px-2.5 lg:px-4 py-2 text-base font-black transition-transform hover:-translate-y-0.5 ${t.active ? 'bg-theme-primary text-white shadow-md' : 'text-[var(--foreground)] hover:bg-[var(--muted)]'}`}>
                <span aria-hidden="true" className="mr-1">{t.emoji}</span>{t.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
          <KidsHelpers />
          {me?.signedIn ? (
            <Link href="/kids/me" className="flex items-center gap-2 rounded-full bg-[var(--muted)] pl-1 pr-3 py-1 font-black text-[var(--foreground)]">
              <span className="text-2xl sm:text-3xl" aria-hidden="true">{avatarEmoji(me.avatar || '')}</span>
              <span className="max-w-[7rem] truncate">{me.nickname}</span>
            </Link>
          ) : (
            <Link href="/kids/signin" className="kids-pop-hover rounded-full bg-theme-primary px-4 sm:px-5 py-2.5 font-black text-white shadow-md">
              Sign in
            </Link>
          )}
          </div>
        </div>

        {/* Phones and small tablets: the tabs as one big row */}
        <div className="lg:hidden grid grid-cols-5 gap-1 pb-2">
          {tabs.map(t => (
            <Link key={t.label} href={t.href}
              className={`flex flex-col items-center rounded-2xl py-1.5 text-xs font-black ${t.active ? 'bg-theme-primary text-white' : 'text-[var(--foreground)]'}`}>
              <span className="text-xl" aria-hidden="true">{t.emoji}</span>{t.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
    </>
  )
}
