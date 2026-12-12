import Link from 'next/link'
import { Fragment } from 'react'
import { SignInLink } from '@/components/auth/SignInLink'
import { ArrowRight, ClipboardList, Eye, FileText, Globe2, Lock, Megaphone, MessageSquare, Users } from 'lucide-react'
import type { PublicProject } from '@/lib/projects/public-view'
import { InitiativeShare } from './InitiativeShare'
import { LinkedText } from './LinkedText'
import { LiveTable } from './LiveTable'
import { initiativeCoverImage, placeRiverknollRenders, RiverknollConceptRenders } from './RiverknollConceptRenders'
import type { LiveTableView } from '@/lib/projects/live-tables'
import type { PreviewItem } from '@/lib/projects/public-previews'

/**
 * The overview story. A line {{table:ID}} shows a live table read from a workspace
 * spreadsheet: `tables` supplies its rows (public page), or with `projectId` the
 * workspace loads them for members, who can also refresh it.
 */
/** Section headings of a story, numbered like drawing sheets, for the index and anchors. */
export function storyOutline(text: string) {
  const outline: { index: number; number: string; title: string; id: string }[] = []
  text.split(/\n\s*\n/).filter(Boolean).forEach((paragraph, index) => {
    const trimmed = paragraph.trim()
    if (trimmed.includes('\n') || !trimmed.startsWith('## ')) return
    const title = trimmed.slice(3).replace(/\*\*|\[([^\]]+)\]\([^)]+\)/g, '$1').trim()
    const number = String(outline.length + 1).padStart(2, '0')
    outline.push({ index, number, title, id: `sheet-${number}-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40)}` })
  })
  return outline
}

export function InitiativeStory({ text, tables, projectId, canRefresh = false, slug, board = false }: { text: string; tables?: Record<string, LiveTableView>; projectId?: string; canRefresh?: boolean; slug?: string; board?: boolean }) {
  const inline = (value: string) => <LinkedText text={value} />
  const paragraphs = text.split(/\n\s*\n/).filter(Boolean)
  const sheets = board ? storyOutline(text) : []
  const illustrations = slug === 'riverknoll-renewal' ? placeRiverknollRenders(paragraphs) : []
  const renderIllustrations = (index: number) => illustrations
    .filter(illustration => illustration.index === index)
    .map(({ id }) => <RiverknollConceptRenders key={id} id={id} />)

  function renderParagraph(paragraph: string, index: number) {
      const lines = paragraph.trim().split('\n')
      const live = lines.length === 1 ? lines[0].trim().match(/^\{\{table:([a-z0-9]{8,40})\}\}$/) : null
      if (live) {
        if (tables && !tables[live[1]]) return null // removed table: show nothing to visitors
        return <LiveTable key={index} id={live[1]} projectId={projectId} initial={tables ? tables[live[1]] : undefined} canRefresh={canRefresh} />
      }
      const cells = (line: string) => line.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(cell => cell.trim())
      if (lines.length >= 2 && lines[0].trim().startsWith('|') && /^\|?[\s:|-]+\|?$/.test(lines[1]) && lines[1].includes('---')) {
        const headers = cells(lines[0])
        return <div key={index} className={board ? 'overflow-x-auto border-y border-[var(--foreground)]/70' : 'overflow-x-auto rounded-xl border border-[var(--border)]'}><table className={`w-full sm:min-w-[420px] border-collapse text-left text-xs leading-5 sm:text-sm sm:leading-6 [&_th]:!px-2 [&_td]:!px-2 [&_th]:!py-2 [&_td]:!py-2 sm:[&_th]:!px-4 sm:[&_td]:!px-4 sm:[&_th]:!py-3 sm:[&_td]:!py-3 ${board ? '[&_th]:!text-[10px] sm:[&_th]:!text-xs [&_th]:uppercase [&_th]:tracking-wider [&_tbody_tr]:border-[var(--foreground)]/15' : ''}`}><thead className={board ? 'border-b border-[var(--foreground)]/70' : 'bg-[var(--muted)]'}><tr>{headers.map((heading, i) => <th key={i} scope="col" className="px-4 py-3 font-bold">{inline(heading)}</th>)}</tr></thead><tbody>{lines.slice(2).map((row, r) => <tr key={r} className="border-t border-[var(--border)]">{headers.map((_, c) => <td key={c} className="px-4 py-3 align-top">{inline(cells(row)[c] || '')}</td>)}</tr>)}</tbody></table></div>
      }
      if (board && lines.length === 1 && paragraph.startsWith('## ')) {
        const sheet = sheets.find(candidate => candidate.index === index)
        return <h2 key={index} id={sheet?.id} className="scroll-mt-24 mt-6 sm:mt-10 border-t-2 border-[var(--foreground)]/80 pt-3 sm:pt-4 first:mt-0">
          <span className="block font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted-foreground)]">Sheet {sheet?.number}</span>
          <span className="mt-1 block text-xl sm:text-3xl font-semibold leading-tight tracking-tight">{inline(paragraph.slice(3))}</span>
        </h2>
      }
      if (lines.length === 1 && paragraph.startsWith('## ')) return <h2 key={index} className="pt-2 sm:pt-4 text-lg sm:text-2xl font-black leading-tight">{inline(paragraph.slice(3))}</h2>
      if (lines.length === 1 && paragraph.startsWith('### ')) return <h3 key={index} className="pt-1 sm:pt-2 text-base sm:text-lg font-bold">{inline(paragraph.slice(4))}</h3>
      return <p key={index} className={`whitespace-pre-wrap break-words ${board ? 'max-w-[68ch]' : ''}`}>{inline(paragraph)}</p>
  }

  return <div className="space-y-4 sm:space-y-5 text-sm leading-7 sm:text-base sm:leading-8 text-[var(--foreground)]">
    {paragraphs.map((paragraph, index) => <Fragment key={index}>
      {renderIllustrations(index)}
      {renderParagraph(paragraph, index)}
    </Fragment>)}
    {renderIllustrations(paragraphs.length)}
  </div>
}

/** The same saved overview works for any initiative whose creator enables public view. */
export function PublicInitiativeOverview({ project, previews = [] }: { project: PublicProject; previews?: PreviewItem[] }) {
  const path = `/community/projects/${encodeURIComponent(project.slug)}`
  const contact = `/messages/${project.organizer.id}`
  const coverImage = initiativeCoverImage(project.slug, project.coverImage)
  const isRiverknoll = project.slug === 'riverknoll-renewal'
  const outline = project.story ? storyOutline(project.story) : []
  const status = project.status.toLowerCase().replaceAll('_', ' ')
  const titleBlock: [string, string][] = [
    ['Project', project.name],
    ['Status', status],
    ...(project.ventureType ? [['Type', project.ventureType] as [string, string]] : []),
    ['Organizer', project.organizer.name],
    ...(project.participants > 1 ? [['Participants', String(project.participants)] as [string, string]] : []),
    ['Access', 'Public overview'],
  ]
  return <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
    <header className="border-b-2 border-[var(--foreground)]/80 bg-[var(--card)] px-4 pb-5 pt-4 sm:px-8 sm:pb-10 sm:pt-8">
      <div className="mx-auto max-w-6xl">
        <Link href="/community/projects" className="font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[var(--muted-foreground)] hover:text-[var(--foreground)]">← Community initiatives</Link>
        {coverImage && <figure className="mt-3 sm:mt-5 border border-[var(--foreground)]/70 bg-[var(--background)] p-1.5 sm:p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={coverImage} alt={`${project.name} initiative cover`} className={isRiverknoll ? 'mx-auto block h-auto w-auto max-w-full max-h-[40vh] sm:max-h-[52vh]' : 'block aspect-[21/9] w-full object-cover sm:max-h-[420px]'} />
        </figure>}
        <div className="mt-4 sm:mt-8 grid gap-5 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <div className="min-w-0">
            <p className="font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted-foreground)]">Initiative overview</p>
            <h1 className="mt-2 sm:mt-3 break-words text-2xl font-semibold leading-tight tracking-tight sm:text-5xl">{project.name}</h1>
            {project.tagline && <p className="mt-2 sm:mt-4 text-sm font-medium sm:text-xl">{project.tagline}</p>}
            <p className="mt-3 sm:mt-5 max-w-3xl break-words text-sm leading-6 text-[var(--muted-foreground)] sm:text-lg sm:leading-8"><LinkedText text={project.description} linkClassName="font-semibold text-[var(--foreground)] underline underline-offset-4 break-all" /></p>
            <div className="mt-4 sm:mt-7 flex flex-wrap gap-2 sm:gap-3 [&>:not(dialog)]:!px-3 [&>:not(dialog)]:!py-2 [&>:not(dialog)]:!text-xs [&>:not(dialog)]:!rounded-lg sm:[&>:not(dialog)]:!px-5 sm:[&>:not(dialog)]:!py-3 sm:[&>:not(dialog)]:!text-base sm:[&>:not(dialog)]:!rounded-xl [&_svg]:!w-3.5 [&_svg]:!h-3.5 sm:[&_svg]:!w-[17px] sm:[&_svg]:!h-[17px]">
              {project.surveyUrl && <a href={project.surveyUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--primary-foreground)' }} className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 font-bold"><ClipboardList size={17} /> Take the survey</a>}
              <SignInLink callbackUrl={path} style={project.surveyUrl ? undefined : { color: 'var(--primary-foreground)' }} className={project.surveyUrl ? 'inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-5 py-3 font-bold' : 'inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-5 py-3 font-bold'}><Users size={17} /> Follow this initiative <ArrowRight size={17} /></SignInLink>
              <SignInLink callbackUrl={contact} className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] px-5 py-3 font-bold"><MessageSquare size={17} /> Message the organizer</SignInLink>
              <InitiativeShare slug={project.slug} name={project.name} />
            </div>
          </div>
          <dl aria-label="Initiative details" className="self-start border border-[var(--foreground)]/70 bg-[var(--background)] text-xs sm:text-sm">
            {titleBlock.map(([label, value], i) => <div key={label} className={`grid grid-cols-[6.5rem_1fr] sm:grid-cols-[7rem_1fr] ${i > 0 ? 'border-t border-[var(--foreground)]/20' : ''}`}>
              <dt className="border-r border-[var(--foreground)]/20 px-3 py-2 font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">{label}</dt>
              <dd className="min-w-0 break-words px-3 py-2 font-medium capitalize">{value}</dd>
            </div>)}
          </dl>
        </div>
      </div>
    </header>
    <div className="mx-auto max-w-6xl space-y-5 sm:space-y-10 px-4 py-5 sm:px-8 sm:py-10 text-sm sm:text-base">
      <LatestVersions slug={project.slug} items={previews} />
      {(project.mission || project.goal) && <div className="grid gap-5 sm:gap-8 sm:grid-cols-2">
        {project.mission && <section className="border-t-2 border-[var(--foreground)]/80 pt-3"><h2 className="mb-2 font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted-foreground)]">Our mission</h2><p className="whitespace-pre-wrap leading-7 sm:leading-8">{project.mission}</p></section>}
        {project.goal && <section className="border-t-2 border-[var(--foreground)]/80 pt-3"><h2 className="mb-2 font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted-foreground)]">Our goal</h2><p className="whitespace-pre-wrap leading-7 sm:leading-8">{project.goal}</p></section>}
      </div>}
      {project.story && <div className="grid gap-5 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        {outline.length > 1 && <nav aria-label="Sheet index" className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-2 font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted-foreground)]">Sheet index</p>
          <ol className="flex gap-2 overflow-x-auto pb-2 lg:block lg:space-y-0 lg:overflow-visible lg:border-l lg:border-[var(--foreground)]/20 lg:pb-0">
            {outline.map(sheet => <li key={sheet.id} className="shrink-0 lg:shrink">
              <a href={`#${sheet.id}`} className="flex gap-2 whitespace-nowrap rounded-full border border-[var(--foreground)]/20 px-3 py-1 text-xs hover:border-[var(--foreground)] lg:whitespace-normal lg:rounded-none lg:border-0 lg:px-3 lg:py-1.5 lg:leading-5 lg:text-[13px] lg:text-[var(--muted-foreground)] lg:hover:text-[var(--foreground)]">
                <span className="font-mono text-[var(--muted-foreground)]">{sheet.number}</span><span>{sheet.title}</span>
              </a>
            </li>)}
          </ol>
        </nav>}
        <section aria-label="Public initiative story" className={`min-w-0 ${outline.length > 1 ? '' : 'lg:col-span-2'}`}><InitiativeStory text={project.story} tables={project.liveTables ?? {}} slug={project.slug} board /></section>
      </div>}
      {previews.length > 0 && <FilePreviews slug={project.slug} items={previews} />}
      {project.updates && project.updates.length > 0 && (
        <section aria-label="Latest updates" className="border-t-2 border-[var(--foreground)]/80 pt-4">
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[var(--muted-foreground)]"><Megaphone size={16} /> Latest updates</h2>
          <ul className="space-y-5">
            {project.updates.map(u => (
              <li key={u.id} className="space-y-2 border-b border-[var(--foreground)]/15 pb-5 last:border-0 last:pb-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {u.image && <img src={u.image} alt="" className="max-h-72 w-full border border-[var(--foreground)]/30 object-cover" loading="lazy" />}
                {u.title && <h3 className="text-lg font-semibold">{u.title}</h3>}
                <p className="whitespace-pre-wrap leading-7">{u.excerpt}</p>
                <p className="text-xs text-[var(--muted-foreground)]">
                  {u.author ? `${u.author} · ` : ''}{new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · {u.likes} likes · {u.comments} comments
                </p>
              </li>
            ))}
          </ul>
          <SignInLink callbackUrl={path} className="mt-5 inline-flex items-center gap-2 font-bold">Sign in to like, comment, and follow <ArrowRight size={17} /></SignInLink>
        </section>
      )}
      <aside className="border-2 border-[var(--foreground)]/80 bg-[var(--card)] p-4 sm:p-6">
        <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.22em]"><Lock size={16} /> Join the conversation</h2>
        <p className="mt-3 max-w-3xl leading-7 text-[var(--muted-foreground)]">This overview is open to everyone. Sign in to follow the initiative, join its public discussion, and see what the team shares. The team's workspace is for collaborators the organizer invites; followers can ask to join.</p>
        <SignInLink callbackUrl={path} className="mt-4 inline-flex items-center gap-2 font-bold">Sign in to get involved <ArrowRight size={17} /></SignInLink>
      </aside>
    </div>
  </main>
}


/** The current version of each file, at the top of the page so readers start with what is current. */
function LatestVersions({ slug, items }: { slug: string; items: PreviewItem[] }) {
  const latest = items.filter((item) => item.current)
  if (latest.length === 0) return null
  return <section aria-label="Latest versions" className="border-2 border-[var(--foreground)]/80 bg-[var(--card)] p-4 sm:p-6">
    <h2 className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.22em]"><FileText size={16} /> Latest versions</h2>
    <p className="mt-1 text-xs sm:text-sm text-[var(--muted-foreground)]">The newest pitch deck and financial model, open to read without an account. <a href="#files" className="font-semibold underline underline-offset-4">Earlier versions</a> are further down.</p>
    <ul className="mt-3 sm:mt-4 grid gap-2 sm:gap-3 sm:grid-cols-2">
      {latest.map((item) => <li key={item.id}>
        <Link href={`/community/projects/${encodeURIComponent(slug)}/preview/${encodeURIComponent(item.id)}`} className="flex h-full items-center justify-between gap-3 border border-[var(--foreground)]/30 p-3 sm:p-4 font-semibold transition hover:border-[var(--foreground)] hover:bg-[var(--background)]">
          <span><span className="block font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">{item.group}</span>{item.title}</span>
          <ArrowRight size={16} className="shrink-0" />
        </Link>
      </li>)}
    </ul>
  </section>
}

/** Read only previews of the team's files, grouped as the organizer listed them. */
export function FilePreviews({ slug, items }: { slug: string; items: PreviewItem[] }) {
  // Latest versions lead each group and are marked, so readers start with what is current.
  const ordered = [...items.filter((item) => item.current), ...items.filter((item) => !item.current)]
  const groups = ordered.reduce<Record<string, PreviewItem[]>>((all, item) => ((all[item.group] ??= []).push(item), all), {})
  return <section id="files" aria-label="Files you can preview" className="scroll-mt-24 border-t-2 border-[var(--foreground)]/80 pt-3 sm:pt-4">
    <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight sm:text-3xl"><Eye size={22} /> Files you can preview</h2>
    <p className="mt-2 max-w-3xl text-sm leading-6 sm:text-base sm:leading-7 text-[var(--muted-foreground)]">Read these files without an account. {items.some(item => item.publicDownload) ? 'Public downloads are linked from their previews. Team members who sign in can find more originals in the Workspace.' : 'Team members who sign in can download originals from the Workspace.'}</p>
    <div className="mt-4 sm:mt-6 space-y-5 sm:space-y-8">
      {Object.entries(groups).map(([group, list]) => <div key={group}>
        <h3 className="mb-2 sm:mb-3 border-b border-[var(--foreground)]/20 pb-1 font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[var(--muted-foreground)]">{group}</h3>
        <ul className="grid gap-2 sm:gap-3 sm:grid-cols-2">
          {list.map((item) => <li key={item.id}>
            <Link href={`/community/projects/${encodeURIComponent(slug)}/preview/${encodeURIComponent(item.id)}`} className={`flex h-full flex-col gap-1 border p-3 sm:p-4 transition hover:border-[var(--foreground)] ${item.current ? 'border-[var(--foreground)]/80 bg-[var(--card)]' : 'border-[var(--foreground)]/20'}`}>
              {item.current && <span className="self-start bg-[var(--foreground)] px-2 py-0.5 font-mono text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-[var(--background)]">Latest version</span>}
              <span className="font-semibold">{item.title}</span>
              {item.summary && <span className="text-xs sm:text-sm leading-5 text-[var(--muted-foreground)]">{item.summary}</span>}
              <span className="mt-auto inline-flex items-center gap-1 pt-1 text-xs font-bold">Preview <ArrowRight size={14} /></span>
            </Link>
          </li>)}
        </ul>
      </div>)}
    </div>
  </section>
}
