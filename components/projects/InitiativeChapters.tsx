import { Fragment, type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { initiativeThemeProps } from '@/lib/projects/initiative-theme'
import type { LiveTableView } from '@/lib/projects/live-tables'
import { LinkedText } from './LinkedText'
import { PearlPhoto } from './PearlPhoto'
import { LiveTable } from './LiveTable'
import { placeRiverknollRenders, RiverknollConceptRenders } from './RiverknollConceptRenders'
import { StoryTimeline } from './StoryTimeline'
import { ConversationWalk } from './ConversationWalk'
import { SectionComments, SectionCommentsNote } from '@/components/projects/comments/SectionComments'
import { sectionKeyFor } from '@/lib/projects/section-comments'
import { isTimelineBlock, parseTimeline } from '@/lib/projects/story-timeline'

/**
 * The initiative story laid out as chapters: a numbered heading with its text, and the
 * pictures that belong to it beside the text. Chapters without pictures put the heading
 * on the left and the text on the right. A chapter whose lines are only links becomes a
 * call to action. This is the base layout for every initiative.
 */

type Kind = 'heading' | 'live' | 'table' | 'links' | 'subheading' | 'timeline' | 'text'
const LINK_LINE = /^\[([^\]]+)\]\(([^)\s]+)\)$/

function kindOf(paragraph: string): Kind {
  if (isTimelineBlock(paragraph)) return 'timeline'
  const lines = paragraph.trim().split('\n')
  if (lines.length === 1 && /^\{\{table:[a-z0-9]{8,40}\}\}$/.test(lines[0].trim())) return 'live'
  if (lines.length >= 2 && lines[0].trim().startsWith('|') && /^\|?[\s:|-]+\|?$/.test(lines[1]) && lines[1].includes('---')) return 'table'
  if (lines.length === 1 && paragraph.startsWith('## ')) return 'heading'
  if (lines.length === 1 && paragraph.startsWith('### ')) return 'subheading'
  if (lines.every(line => LINK_LINE.test(line.trim()))) return 'links'
  return 'text'
}

function plainTitle(markdown: string) {
  return markdown.replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim()
}

interface Chapter { heading: string | null; id: string | null; number: string | null; from: number; to: number }

function buildChapters(paragraphs: string[]): Chapter[] {
  const chapters: Chapter[] = []
  let headed = 0
  paragraphs.forEach((paragraph, index) => {
    if (kindOf(paragraph) === 'heading') {
      headed += 1
      const title = plainTitle(paragraph.slice(3))
      const number = String(headed)
      chapters.push({
        heading: paragraph.slice(3), number,
        id: `section-${number}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)}`,
        from: index, to: index,
      })
    } else if (chapters.length === 0) {
      chapters.push({ heading: null, id: null, number: null, from: index, to: index })
    } else {
      chapters[chapters.length - 1].to = index
    }
  })
  return chapters
}

/** The section titles of a story, for a "jump to" row. */
export function storyOutline(text: string) {
  const paragraphs = text.split(/\n\s*\n/).filter(Boolean)
  return buildChapters(paragraphs)
    .filter(chapter => chapter.heading)
    .map(chapter => ({ id: chapter.id as string, number: chapter.number as string, title: plainTitle(chapter.heading as string) }))
}

const external = (href: string) => /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?projxodus\.com/i.test(href)

export function InitiativeChapters({ text, tables, projectId, canRefresh = false, slug, compact = false, commentsProjectId, stacked = false }: {
  text: string
  tables?: Record<string, LiveTableView>
  projectId?: string
  canRefresh?: boolean
  slug?: string
  /** Turns on comments for each section of this initiative. */
  commentsProjectId?: string
  /** Narrow containers (the workspace) stack pictures under the text. */
  compact?: boolean
  /**
   * The plain reading layout, for a column beside an outline: text above pictures at every width,
   * the number in line with its heading, and lists as ruled rows instead of cards.
   */
  stacked?: boolean
}) {
  const paragraphs = text.split(/\n\s*\n/).filter(Boolean)
  const kinds = paragraphs.map(kindOf)
  const chapters = buildChapters(paragraphs)
  // Prototype only (Stef, Dec 19 and 21): section 4 keeps just the FoodShare pictures, and the Arrive at Riverknoll pictures under section 1 are gone; all of them still show in the tour and Open up a home.
  const previewOnly = slug === 'riverknoll-renewal' && !compact && (process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development')
  const illustrations = slug === 'riverknoll-renewal' ? placeRiverknollRenders(paragraphs).filter(stop => !(previewOnly && (stop.id.startsWith('homes-') || stop.id === 'arrival'))) : []
  // Prototype only: preview builds and local dev. Rendered anywhere else (or in the workspace), the cards stay as they are.
  const conversationWalk = slug === 'riverknoll-renewal' && !compact && (process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development')
  const chapterOf = (index: number, id?: string) => {
    if (index >= paragraphs.length && id === 'foodshare') {
      const mention = paragraphs.findIndex(paragraph => /foodshare/i.test(paragraph) && !paragraph.startsWith('#'))
      if (mention !== -1) return chapters.findIndex(chapter => mention >= chapter.from && mention <= chapter.to)
    }
    const target = Math.min(Math.max(index - 1, 0), paragraphs.length - 1)
    const found = chapters.findIndex(chapter => target >= chapter.from && target <= chapter.to)
    return found === -1 ? chapters.length - 1 : found
  }
  const inline = (value: string) => <LinkedText text={value} />
  const ctaChapter = chapters.findIndex(chapter => /help|join|involved|take part|contribute|volunteer/i.test(chapter.heading ?? '') && kinds.slice(chapter.from, chapter.to + 1).includes('links'))
  const numberOf = (c: number) => String(chapters.slice(0, c + 1).filter((chapter, i) => chapter.heading && i !== ctaChapter).length)
  const twoColumns = compact || stacked ? '' : 'lg:grid-cols-[1.05fr_1fr] lg:gap-10'

  function block(index: number): ReactNode {
    const paragraph = paragraphs[index]
    const lines = paragraph.trim().split('\n')
    const kind = kinds[index]
    if (kind === 'live') {
      const id = lines[0].trim().match(/^\{\{table:([a-z0-9]{8,40})\}\}$/)![1]
      if (tables && !tables[id]) return null // removed table: show nothing to visitors
      return <LiveTable key={index} id={id} projectId={projectId} initial={tables ? tables[id] : undefined} canRefresh={canRefresh} />
    }
    if (kind === 'table') {
      const cells = (line: string) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim())
      const headers = cells(lines[0])
      return <div key={index} className="overflow-x-auto rounded-xl border border-[var(--init-line)] bg-[var(--init-bg)]">
        <table className="w-full border-collapse text-left text-xs leading-5 sm:text-sm sm:leading-6">
          <thead><tr>{headers.map((heading, i) => <th key={i} scope="col" className="border-b border-[var(--init-line)] bg-[var(--init-tint)] px-3 py-2 text-xs font-semibold text-[var(--init-mut)] sm:px-4">{inline(heading)}</th>)}</tr></thead>
          <tbody>{lines.slice(2).map((row, r) => <tr key={r} className="border-t border-[var(--init-line)] first:border-t-0">{headers.map((_, c) => <td key={c} className="px-3 py-2.5 align-top sm:px-4">{inline(cells(row)[c] || '')}</td>)}</tr>)}</tbody>
        </table>
      </div>
    }
    // Prototype only: Riverknoll's timeline as a scroll-through on preview builds and local dev, never live.
    if (kind === 'timeline') return conversationWalk
      ? <ConversationWalk key={index} cards={parseTimeline(paragraph)} />
      : <StoryTimeline key={index} cards={parseTimeline(paragraph)} />
    if (kind === 'subheading') return <h3 key={index} className="pt-1">{inline(paragraph.slice(4))}</h3>
    // Prototype only: the photo of Pearl beside the paragraph that names her (preview builds only).
    if (conversationWalk && /\bPearl\b/.test(paragraph)) return <div key={index} className="flow-root max-w-[68ch]">
      <PearlPhoto />
      <p className="whitespace-pre-wrap break-words text-[var(--init-ink)]">{inline(paragraph)}</p>
    </div>
    return <p key={index} className="max-w-[68ch] whitespace-pre-wrap break-words text-[var(--init-ink)]">{inline(paragraph)}</p>
  }

  function linkItems(index: number, asPanel: boolean) {
    const items = paragraphs[index].trim().split('\n').map(line => line.trim().match(LINK_LINE)!)
    if (asPanel) {
      return <div key={index} className={stacked ? 'flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-2' : 'flex flex-col gap-2.5'}>
        {items.map((match, i) => <a key={i} href={match[2]} {...(external(match[2]) ? { target: '_blank', rel: 'noreferrer' } : {})}
          className={`inline-flex min-h-11 items-center justify-center ${stacked ? 'rounded-lg px-3.5' : 'rounded-full px-5'} py-2.5 text-center text-sm font-semibold ${i === 0 ? 'bg-[var(--init-acc)] text-[var(--init-on-acc)]' : 'bg-[var(--init-bg)] text-[var(--init-ink)]'}`}>{match[1]}</a>)}
      </div>
    }
    if (stacked) return <ul key={index} className="divide-y divide-[var(--init-line)] border-y border-[var(--init-line)]">
      {items.map((match, i) => <li key={i}><a href={match[2]} {...(external(match[2]) ? { target: '_blank', rel: 'noreferrer' } : {})}
        className="group flex items-center justify-between gap-4 py-3 text-[var(--init-ink)] transition-colors hover:text-[var(--init-accink)]">
        <span className="font-medium">{match[1]}</span><ArrowRight size={16} className="shrink-0 text-[var(--init-mut)] transition-transform group-hover:translate-x-0.5" aria-hidden="true" /></a></li>)}
    </ul>
    return <ul key={index} className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((match, i) => <li key={i}><a href={match[2]} {...(external(match[2]) ? { target: '_blank', rel: 'noreferrer' } : {})}
        className="flex h-full items-center justify-between gap-3 rounded-xl border border-[var(--init-line)] bg-[var(--init-bg)] px-4 py-3 text-sm font-semibold text-[var(--init-ink)] transition hover:border-[var(--init-acc)]">
        <span>{match[1]}</span><ArrowRight size={16} className="shrink-0 text-[var(--init-accink)]" aria-hidden="true" /></a></li>)}
    </ul>
  }

  const comments = (chapter: Chapter) => commentsProjectId && chapter.heading ? <SectionComments projectId={commentsProjectId} sectionKey={sectionKeyFor(chapter.heading)} title={plainTitle(chapter.heading)} quiet={stacked} /> : null

  const sectionStyle = `border-t border-[var(--init-line)] py-6 first:border-t-0 first:pt-0 ${stacked ? 'sm:py-10 sm:leading-7 [&_figure]:rounded-lg [&_figure]:shadow-none' : 'sm:py-8'}`

  return <div className="initiative-scope" {...initiativeThemeProps(slug)}>
    {chapters.map((chapter, c) => {
      const indexes = Array.from({ length: chapter.to - chapter.from + 1 }, (_, i) => chapter.from + i)
        .filter(i => kinds[i] !== 'heading')
      const stops = illustrations.filter(illustration => chapterOf(illustration.index, illustration.id) === c).map(illustration => illustration.id)
      const heading = chapter.heading && (stacked ? <h2 id={chapter.id ?? undefined} className="flex scroll-mt-24 items-baseline gap-3">
        <span aria-hidden="true" className="shrink-0 font-normal tabular-nums text-[var(--init-mut)]">{numberOf(c)}</span><span className="min-w-0">{inline(chapter.heading)}</span>
      </h2> : <>
        <span aria-hidden="true" className="mb-2 inline-grid h-7 w-7 place-items-center rounded-full bg-[var(--init-pill)] text-sm font-bold text-[var(--init-accink)]">{numberOf(c)}</span>
        <h2 id={chapter.id ?? undefined} className="scroll-mt-24">{inline(chapter.heading)}</h2>
      </>)

      if (c === ctaChapter) {
        const links = indexes.filter(i => kinds[i] === 'links')
        const rest = indexes.filter(i => kinds[i] !== 'links')
        return <section key={c} aria-labelledby={chapter.id ?? undefined} className={`my-6 sm:my-10 grid gap-5 ${stacked ? 'rounded-xl sm:leading-7' : 'rounded-2xl'} bg-[var(--init-dark)] p-5 text-[var(--init-on-dark)] sm:p-8 ${stacked ? '' : 'lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-8'}`}>
          <div className="space-y-3 [&_a]:underline [&_h2]:!text-[var(--init-on-dark)] [&_p]:!text-[var(--init-on-dark)] [&_p]:opacity-90">
            {chapter.heading && <h2 id={chapter.id ?? undefined} className="scroll-mt-24">{inline(chapter.heading)}</h2>}
            {rest.map(block)}
          </div>
          <div>{links.map(i => linkItems(i, true))}</div>
        </section>
      }

      const tablesAndLinks = indexes.filter(i => kinds[i] === 'table' || kinds[i] === 'live' || kinds[i] === 'links')
      // Timelines run the full width of the section, under its heading and text.
      const timelines = indexes.filter(i => kinds[i] === 'timeline')
      const wide = timelines.map(i => <div key={i} className="mt-5 min-w-0">{block(i)}</div>)
      const prose = indexes.filter(i => !tablesAndLinks.includes(i) && !timelines.includes(i))
      const [firstStop, ...moreStops] = stops
      const reversed = c % 2 === 1
      const lower = (
        <>
          {tablesAndLinks.map(i => <div key={i} className="mt-4">{kinds[i] === 'links' ? linkItems(i, false) : block(i)}</div>)}
          {moreStops.map(id => <div key={id} className="mt-5"><RiverknollConceptRenders id={id as Parameters<typeof RiverknollConceptRenders>[0]['id']} /></div>)}
        </>
      )

      if (firstStop) {
        return <section key={c} aria-labelledby={chapter.id ?? undefined} className={sectionStyle}>
          <div className={`grid items-start gap-4 sm:gap-6 ${twoColumns}`}>
            <div className={`min-w-0 space-y-3 ${reversed && !compact && !stacked ? 'lg:order-2' : ''}`}>{heading}{prose.map(block)}</div>
            <div className="min-w-0"><RiverknollConceptRenders id={firstStop as Parameters<typeof RiverknollConceptRenders>[0]['id']} compact /></div>
          </div>
          {wide}
          {lower}
          {comments(chapter)}
        </section>
      }

      return <section key={c} aria-labelledby={chapter.id ?? undefined} className={sectionStyle}>
        <div className={`grid items-start gap-3 sm:gap-6 ${compact || stacked ? '' : 'lg:grid-cols-[0.8fr_1.2fr] lg:gap-10'}`}>
          <div className="min-w-0">{heading}</div>
          <div className="min-w-0 space-y-3">
            {/* Prototype only: a chapter with its own subheadings keeps its tables and links in reading order. */}
            {conversationWalk && indexes.some(i => kinds[i] === 'subheading')
              ? indexes.filter(i => !timelines.includes(i)).map(i => <Fragment key={i}>{kinds[i] === 'links' ? linkItems(i, false) : block(i)}</Fragment>)
              : <>{prose.map(i => <Fragment key={i}>{block(i)}</Fragment>)}{lower}</>}
          </div>
        </div>
        {wide}
        {comments(chapter)}
      </section>
    })}
    {stacked && commentsProjectId && <SectionCommentsNote projectId={commentsProjectId} />}
  </div>
}
