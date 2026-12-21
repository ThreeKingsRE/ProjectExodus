import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { LinkedText } from '@/components/projects/LinkedText'
import { RIVERKNOLL_DETAIL_PAGES } from '@/components/projects/riverknollPreviewText'
import { initiativeThemeProps } from '@/lib/projects/initiative-theme'

// PROTOTYPE (preview deployments only until Stef approves): the detail pages behind section 6 of
// Riverknoll Renewal. Section 6 shows one tile for each; the full tables, sources and news live here.

type Props = { params: Promise<{ slug: string; topic: string }> }

const preview = () => process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development'
const LINK_LINE = /^\[([^\]]+)\]\(([^)\s]+)\)$/

function findPage(slug: string, topic: string) {
  if (!preview() || slug !== 'riverknoll-renewal') return null
  return RIVERKNOLL_DETAIL_PAGES.find(page => page.id === topic) ?? null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, topic } = await params
  const page = findPage(slug, topic)
  return { title: page ? `${page.title} · Riverknoll Renewal | Project Exodus` : 'Riverknoll Renewal', robots: { index: false, follow: false } }
}

function Block({ text }: { text: string }) {
  const lines = text.trim().split('\n')
  if (lines.length >= 2 && lines[0].trim().startsWith('|') && lines[1].includes('---')) {
    const cells = (line: string) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim())
    const headers = cells(lines[0])
    return <div className="overflow-x-auto rounded-xl border border-[var(--init-line)] bg-[var(--init-bg)]">
      <table className="w-full border-collapse text-left text-xs leading-5 sm:text-sm sm:leading-6">
        <thead><tr>{headers.map((heading, i) => <th key={i} scope="col" className="border-b border-[var(--init-line)] bg-[var(--init-tint)] px-3 py-2 text-xs font-semibold text-[var(--init-mut)] sm:px-4"><LinkedText text={heading} /></th>)}</tr></thead>
        <tbody>{lines.slice(2).map((row, r) => <tr key={r} className="border-t border-[var(--init-line)] first:border-t-0">{headers.map((_, c) => <td key={c} className="px-3 py-2.5 align-top sm:px-4"><LinkedText text={cells(row)[c] || ''} /></td>)}</tr>)}</tbody>
      </table>
    </div>
  }
  if (lines.every(line => LINK_LINE.test(line.trim()))) {
    return <ul className="grid gap-2.5 sm:grid-cols-2">
      {lines.map(line => line.trim().match(LINK_LINE)!).map((match, i) => {
        const external = /^https?:\/\//.test(match[2])
        return <li key={i}><a href={match[2]} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
          className="flex h-full items-center justify-between gap-3 rounded-xl border border-[var(--init-line)] bg-[var(--init-bg)] px-4 py-3 text-sm font-semibold text-[var(--init-ink)] transition hover:border-[var(--init-acc)]">
          <span>{match[1]}</span><ArrowRight size={16} className="shrink-0 text-[var(--init-accink)]" aria-hidden="true" /></a></li>
      })}
    </ul>
  }
  return <p className="max-w-[68ch] whitespace-pre-wrap break-words text-[var(--init-ink)]"><LinkedText text={text} /></p>
}

export default async function RiverknollDetailPage({ params }: Props) {
  const { slug, topic } = await params
  const page = findPage(slug, topic)
  if (!page) notFound()
  const others = RIVERKNOLL_DETAIL_PAGES.filter(other => other.id !== page.id)

  return <main className="initiative-scope min-h-screen" {...initiativeThemeProps(slug)}>
    <header className="bg-gradient-to-b from-[var(--init-tint)] to-[var(--init-bg)]">
      <div className="mx-auto max-w-3xl px-4 pb-4 pt-4 sm:px-8 sm:pb-6 sm:pt-8">
        <Link href="/initiatives/riverknoll-renewal" className="text-xs font-semibold text-[var(--init-mut)] hover:text-[var(--init-ink)] sm:text-sm">← Riverknoll Renewal</Link>
        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-[var(--init-accink)]">The details</p>
        <h1 className="mt-1 break-words">{page.title}</h1>
      </div>
    </header>
    <div className="mx-auto max-w-3xl space-y-4 px-4 pb-10 pt-2 text-sm leading-7 sm:space-y-5 sm:px-8 sm:text-base sm:leading-8">
      {page.blocks.map((text, i) => <Block key={i} text={text} />)}
      <nav aria-label="More details" className="border-t border-[var(--init-line)] pt-6">
        <h2 className="mb-3 text-base font-semibold sm:text-lg">More details</h2>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {others.map(other => <li key={other.id}><Link href={`/initiatives/riverknoll-renewal/details/${other.id}`}
            className="flex h-full items-center justify-between gap-3 rounded-xl border border-[var(--init-line)] bg-[var(--init-bg)] px-4 py-3 text-sm font-semibold text-[var(--init-ink)] transition hover:border-[var(--init-acc)]">
            <span>{other.label}</span><ArrowRight size={16} className="shrink-0 text-[var(--init-accink)]" aria-hidden="true" /></Link></li>)}
        </ul>
      </nav>
    </div>
  </main>
}
