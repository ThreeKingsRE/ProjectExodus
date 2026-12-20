'use client'

// A member's Projxodus archetype shown like a nickname: icon, name, in its colours.
import Link from 'next/link'
import { COMMANDMENTS, type CommandmentSlug } from '@/lib/commandments'

export function ArchetypeChip({ slug, href }: { slug: CommandmentSlug; href?: string }) {
  const c = COMMANDMENTS[slug]
  const Icon = c.icon
  const body = (
    <span title={`${c.name}: ${c.title}`} className="inline-flex min-h-7 items-center gap-1.5 rounded-full py-0.5 pl-0.5 pr-2.5 text-[11px] font-black uppercase tracking-wider text-white"
      style={{ background: c.colors.gradient, boxShadow: `inset 0 1px 0 rgba(255,255,255,.35), 0 0 16px -4px ${c.colors.from}` }}>
      <span className="grid h-6 w-6 place-items-center rounded-full bg-white/20"><Icon className="h-3.5 w-3.5" aria-hidden /></span>
      {c.name}
    </span>
  )
  return href ? <Link href={href} prefetch={false} aria-label={`Archetype: ${c.name}`}>{body}</Link> : <span aria-label={`Archetype: ${c.name}`}>{body}</span>
}
