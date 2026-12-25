'use client'

import Link from 'next/link'
import { avatarEmoji } from '@/lib/kids/avatars'
import { useKid } from './useKid'

export function KidsHello() {
  const me = useKid()
  if (!me) return <div className="mt-6 h-14" aria-hidden="true" />
  if (me.signedIn) {
    return (
      <p className="kids-pop mt-6 inline-flex items-center gap-3 rounded-full bg-[var(--card)] px-5 py-3 text-xl font-black text-[var(--foreground)] shadow-sm">
        <span className="text-4xl" aria-hidden="true">{avatarEmoji(me.avatar || '')}</span> Hi, {me.nickname}! Ready to play?
      </p>
    )
  }
  return (
    <div className="mt-6 flex flex-wrap justify-center gap-3">
      <Link href="/kids/signin" className="kids-big-btn">🔑 Sign in</Link>
      <Link href="/kids/learn" className="kids-big-btn kids-quiet">👀 Just look around</Link>
    </div>
  )
}
