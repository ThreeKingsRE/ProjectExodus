'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { avatarEmoji } from '@/lib/kids/avatars'
import { BANDS, bandFromLevel } from '@/lib/kids/site'
import { KidPlan, forgetKidPlan, useKidPlan } from './KidPlan'
import { refreshKid } from './useKid'

export function MyStars() {
  const { me, data } = useKidPlan()
  const router = useRouter()
  if (!me) return <p className="text-center text-xl font-black text-theme-muted">✨ Loading…</p>
  if (!me.signedIn) {
    return (
      <div className="kids-card mx-auto max-w-xl p-8 text-center">
        <p className="text-7xl" aria-hidden="true">⭐</p>
        <h1 className="mt-2 text-3xl font-black text-[var(--foreground)]">Your star jar</h1>
        <p className="mt-2 font-semibold text-theme-muted">Sign in to collect stars and see the plan your parent made for you.</p>
        <Link href="/kids/signin" className="kids-big-btn mt-6">🔑 Sign in</Link>
        <p className="mt-6"><Link href="/kids/grow-book" className="kids-inline-link font-black text-theme-primary underline">📓 Open my Grow Book</Link></p>
      </div>
    )
  }
  const lessons = data?.progress.filter(p => p.lessonId !== 'quiz').length ?? 0
  const trophies = data?.progress.filter(p => p.lessonId === 'quiz').length ?? 0
  const band = BANDS[bandFromLevel(me.level || 'ELEMENTARY')]
  async function signOut() {
    await fetch('/api/kids/signout', { method: 'POST' }).catch(() => {})
    refreshKid(); forgetKidPlan()
    router.push('/kids')
  }
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="kids-card p-6 text-center">
        <p className="inline-block text-6xl" aria-hidden="true">{avatarEmoji(me.avatar || '')}</p>
        <h1 className="mt-2 text-4xl font-black text-[var(--foreground)]">{me.nickname}&apos;s star jar</h1>
        <p className="mt-1 font-bold text-theme-muted">{band.emoji} {band.name} explorer</p>
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-3xl bg-[var(--muted)] p-4"><p className="text-5xl font-black text-[var(--foreground)]">⭐ {lessons}</p><p className="font-bold text-theme-muted">pages finished</p></div>
          <div className="rounded-3xl bg-[var(--muted)] p-4"><p className="text-5xl font-black text-[var(--foreground)]">🏆 {trophies}</p><p className="font-bold text-theme-muted">quiz trophies</p></div>
        </div>
        <Link href="/kids/grow-book" className="kids-big-btn kids-quiet mt-6">📓 My Grow Book</Link>
      </section>
      <KidPlan />
      <div className="text-center">
        <button type="button" onClick={signOut} className="kids-big-btn kids-quiet">👋 Sign out</button>
      </div>
    </div>
  )
}
