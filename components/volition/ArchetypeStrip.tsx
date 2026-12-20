'use client'

// Volition: your Projxodus archetype from the archetype survey, or a nudge to take it.
// One result, shared with your Digital ID and career page.

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { COMMANDMENTS, type CommandmentSlug } from '@/lib/commandments'

export function ArchetypeStrip() {
  const [slug, setSlug] = useState<CommandmentSlug | null | undefined>(undefined)
  useEffect(() => {
    let live = true
    fetch('/api/archetype').then((r) => r.json()).then((j) => { if (live) setSlug(j?.data?.archetype ?? null) }).catch(() => { if (live) setSlug(null) })
    return () => { live = false }
  }, [])
  if (slug === undefined) return null
  const c = slug ? COMMANDMENTS[slug] : null
  const Icon = c?.icon ?? Sparkles
  return (
    <section className="px-4 pt-4 sm:px-6 lg:px-8">
      <Link href="/my/archetype" prefetch={false}
        className="mx-auto flex max-w-7xl items-center gap-3 rounded-2xl border p-3 backdrop-blur-xl transition-transform hover:scale-[1.005] sm:p-4"
        style={{
          borderColor: c ? `color-mix(in srgb, ${c.colors.from} 45%, transparent)` : 'var(--border)',
          background: c ? `linear-gradient(120deg, color-mix(in srgb, ${c.colors.from} 22%, var(--card)) 0%, color-mix(in srgb, var(--card) 70%, transparent) 100%)` : 'color-mix(in srgb, var(--card) 70%, transparent)',
          boxShadow: `inset 0 1px 0 rgba(255,255,255,.22), 0 12px 30px -16px ${c ? c.colors.from : 'rgba(0,0,0,.35)'}`,
        }}>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-white" style={{ background: c ? c.colors.gradient : 'var(--primary)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,.35)' }}>
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--muted-foreground)]">{c ? `Your archetype · Commandment ${c.number}` : 'Your archetype'}</span>
          <span className="block truncate text-sm font-black sm:text-base" style={c ? { color: c.colors.from } : undefined}>{c ? `${c.name}: ${c.title}` : 'Take the ten-question survey to find yours'}</span>
        </span>
        <span className="hidden shrink-0 items-center gap-1 text-xs font-semibold sm:inline-flex">{c ? 'Retake' : 'Start'} <ArrowRight className="h-3.5 w-3.5" aria-hidden /></span>
      </Link>
    </section>
  )
}
