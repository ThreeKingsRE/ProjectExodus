import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { LinkedText } from '@/components/projects/LinkedText'
import { RIVERKNOLL_DETAIL_PAGES } from '@/components/projects/riverknollDetailPages'
import { initiativeThemeProps } from '@/lib/projects/initiative-theme'
import { showNewEldersden, showNewRiverknoll } from '@/lib/projects/riverknoll-release'
import { auth } from '@/auth'
import { getPreviewBuildProjectView, getPublicProject, getTeamProjectView } from '@/lib/projects/get-public-project'
import { splitEldersdenStory } from '@/components/projects/eldersdenDetailPages'
import { BackToPage } from '@/components/projects/BackToPage'

// The detail pages behind section 6 of Riverknoll Renewal (shown where riverknoll-release.ts says so). Section 6 shows one row for each; the full tables, sources and news live here.

type Props = { params: Promise<{ slug: string; topic: string }> }

const LINK_LINE = /^\[([^\]]+)\]\(([^)\s]+)\)$/

// Lists of links read as ruled rows, the same as section 6 on the initiative page.
const rows = 'divide-y divide-[var(--init-line)] border-y border-[var(--init-line)]'
const row = 'group flex items-center justify-between gap-4 py-3 font-medium text-[var(--init-ink)] transition-colors hover:text-[var(--init-accink)]'
const arrow = 'shrink-0 text-[var(--init-mut)] transition-transform group-hover:translate-x-0.5'

function findPage(slug: string, topic: string) {
  if (!showNewRiverknoll(slug)) return null
  return RIVERKNOLL_DETAIL_PAGES.find(page => page.id === topic) ?? null
}

/** EldersDEN's detail pages come from its saved story, for whoever may see the initiative (its team while it is hidden). */
async function findEldersdenPage(slug: string, topic: string) {
  if (!showNewEldersden(slug)) return null
  const session = await auth()
  const project = await getPublicProject(slug) ?? (session?.user?.id ? await getTeamProjectView(slug, session.user.id) : null) ?? await getPreviewBuildProjectView(slug)
  if (!project?.story) return null
  const { details } = splitEldersdenStory(project.story)
  const page = details.find(detail => detail.id === topic)
  return page ? { page, others: details.filter(detail => detail.id !== topic), name: project.name } : null
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, topic } = await params
  if (slug === 'eldersden') {
    const found = await findEldersdenPage(slug, topic)
    return { title: found ? `${found.page.title} · EldersDEN | Project Exodus` : 'EldersDEN', robots: { index: false, follow: false } }
  }
  const page = findPage(slug, topic)
  return { title: page ? `${page.title} · Riverknoll Renewal | Project Exodus` : 'Riverknoll Renewal', robots: { index: false, follow: false } }
}

function Block({ text }: { text: string }) {
  const lines = text.trim().split('\n')
  if (lines.length >= 2 && lines[0].trim().startsWith('|') && lines[1].includes('---')) {
    const cells = (line: string) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim())
    const headers = cells(lines[0])
    return <div className="overflow-x-auto border-y border-[var(--init-line)]">
      <table className="w-full border-collapse text-left text-xs leading-5 sm:text-sm sm:leading-6">
        <thead><tr>{headers.map((heading, i) => <th key={i} scope="col" className="border-b border-[var(--init-line)] px-3 py-2.5 align-bottom text-xs font-medium text-[var(--init-mut)] first:pl-0 last:pr-0 sm:px-4"><LinkedText text={heading} /></th>)}</tr></thead>
        <tbody>{lines.slice(2).map((row, r) => <tr key={r} className="border-t border-[var(--init-line)] first:border-t-0">{headers.map((_, c) => <td key={c} className="px-3 py-2.5 align-top tabular-nums first:pl-0 last:pr-0 sm:px-4"><LinkedText text={cells(row)[c] || ''} /></td>)}</tr>)}</tbody>
      </table>
    </div>
  }
  if (lines.every(line => LINK_LINE.test(line.trim()))) {
    return <ul className={rows}>
      {lines.map(line => line.trim().match(LINK_LINE)!).map((match, i) => {
        const external = /^https?:\/\//.test(match[2])
        return <li key={i}><a href={match[2]} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
          className={row}>
          <span>{match[1]}</span><ArrowRight size={16} className={arrow} aria-hidden="true" /></a></li>
      })}
    </ul>
  }
  return <p className="max-w-[68ch] whitespace-pre-wrap break-words text-[var(--init-ink)]"><LinkedText text={text} /></p>
}

export default async function RiverknollDetailPage({ params }: Props) {
  const { slug, topic } = await params
  if (slug === 'eldersden') {
    const found = await findEldersdenPage(slug, topic)
    if (!found) notFound()
    return <main className="initiative-scope min-h-screen" {...initiativeThemeProps(slug)}>
      <header>
        <div className="mx-auto !max-w-3xl px-4 pb-4 pt-4 sm:px-8 sm:pb-6 sm:pt-10">
          <BackToPage href="/initiatives/eldersden" className="text-xs font-semibold text-[var(--init-mut)] hover:text-[var(--init-ink)] sm:text-sm">← Back</BackToPage>
          <p className="mt-3 text-xs font-semibold text-[var(--init-mut)] sm:text-sm">{found.name}</p>
          <h1 className="mt-1 break-words !text-[clamp(1.6rem,4vw,2.25rem)] !leading-tight">{found.page.title}</h1>
        </div>
      </header>
      <div className="mx-auto !max-w-3xl space-y-4 px-4 pb-12 pt-2 text-sm leading-7 sm:space-y-6 sm:px-8 sm:text-base">
        {/* The same blocks as Riverknoll's detail pages, with each saved section's title as a small heading. */}
        {found.page.text.split(/\n\s*\n/).filter(Boolean).map((text, i) => /^## /.test(text.trim()) && !text.trim().includes('\n')
          ? <h2 key={i} className="!text-lg pt-4 first:pt-0">{text.trim().slice(3)}</h2>
          : <Block key={i} text={text} />)}
        <nav aria-label="More details" className="pt-6">
          <h2 className="mb-3 !text-lg">More details</h2>
          <ul className={rows}>
            {found.others.map(other => <li key={other.id}><Link href={`/initiatives/eldersden/details/${other.id}`} className={row}>
              <span>{other.label}</span><ArrowRight size={16} className={arrow} aria-hidden="true" /></Link></li>)}
          </ul>
        </nav>
      </div>
    </main>
  }
  const page = findPage(slug, topic)
  if (!page) notFound()
  const others = RIVERKNOLL_DETAIL_PAGES.filter(other => other.id !== page.id)

  return <main className="initiative-scope min-h-screen" {...initiativeThemeProps(slug)}>
    <header>
      <div className="mx-auto !max-w-3xl px-4 pb-4 pt-4 sm:px-8 sm:pb-6 sm:pt-10">
        <Link href="/initiatives/riverknoll-renewal" className="text-xs font-semibold text-[var(--init-mut)] hover:text-[var(--init-ink)] sm:text-sm">← Riverknoll Renewal</Link>
        <h1 className="mt-3 break-words !text-[clamp(1.6rem,4vw,2.25rem)] !leading-tight">{page.title}</h1>
      </div>
    </header>
    <div className="mx-auto !max-w-3xl space-y-4 px-4 pb-12 pt-2 text-sm leading-7 sm:space-y-6 sm:px-8 sm:text-base">
      {page.blocks.map((text, i) => <Block key={i} text={text} />)}
      <nav aria-label="More details" className="pt-6">
        <h2 className="mb-3 !text-lg">More details</h2>
        <ul className={rows}>
          {others.map(other => <li key={other.id}><Link href={`/initiatives/riverknoll-renewal/details/${other.id}`}
            className={row}>
            <span>{other.label}</span><ArrowRight size={16} className={arrow} aria-hidden="true" /></Link></li>)}
        </ul>
      </nav>
    </div>
  </main>
}
