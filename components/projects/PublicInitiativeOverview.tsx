import { SocialLinkRow } from '@/components/projects/SocialLinks'
import Link from 'next/link'
import { Fragment } from 'react'
import type React from 'react'
import { SignInLink } from '@/components/auth/SignInLink'
import { ArrowRight, ChevronDown, ClipboardList, Eye, FileText, Globe2, Lock, Megaphone, MessageSquare, Users } from 'lucide-react'
import { FilePreviewList } from '@/components/projects/FilePreviewList'
import type { PublicProject } from '@/lib/projects/public-view'
import { ChangeLog, Decisions } from '@/components/projects/transparency/Transparency'
import { Involvement } from '@/components/projects/involvement/Involvement'
import { UpcomingMeetings } from '@/components/projects/meetings/UpcomingMeetings'
import { InitiativeShare } from './InitiativeShare'
import { ReportButton } from './reports/ReportButton'
import { LinkedText } from './LinkedText'
import { LiveTable } from './LiveTable'
import { initiativeCoverImage } from '@/lib/projects/cover'
import { placeRiverknollRenders, RiverknollConceptRenders, riverknollGallerySlides, riverknollGroupSlides } from './RiverknollConceptRenders'
import { RiverknollCoverTrigger, RiverknollGalleryViewer } from './RiverknollCoverSlideshow'
import { RiverknollRitNotice } from './RiverknollRitNotice'
import { InitiativeChapters, storyOutline } from './InitiativeChapters'
import { RiverknollExplorer, RiverknollWalkthrough } from './RiverknollWalkthrough'
import { InitiativeStickyBar } from './InitiativeStickyBar'
import { RiverknollSurveyBar } from './RiverknollSurveyBar'
import { InitiativeOutline, type OutlineItem, type OutlineLink } from './InitiativeOutline'
import { RIVERKNOLL_DETAIL_PAGES } from './riverknollDetailPages'
import { showNewLayout, showNewRiverknoll } from '@/lib/projects/riverknoll-release'
import { EldersdenHomeSketch, EldersdenHomeWalk, EldersdenKeyNumbers, eldersdenKeyNumbers } from './EldersdenHome'
import { ELDERSDEN_DETAIL_HEADING, splitEldersdenStory } from './eldersdenDetailPages'
import { isTimelineBlock, parseTimeline } from '@/lib/projects/story-timeline'
import { initiativeThemeProps } from '@/lib/projects/initiative-theme'
import type { LiveTableView } from '@/lib/projects/live-tables'
import type { PreviewItem } from '@/lib/projects/public-previews'

/**
 * The overview story. A line {{table:ID}} shows a live table read from a workspace
 * spreadsheet: `tables` supplies its rows (public page), or with `projectId` the
 * workspace loads them for members, who can also refresh it.
 */
export function InitiativeStory({ text, tables, projectId, canRefresh = false, slug, layout = 'plain', compact = false, commentsProjectId, stacked = false }: { text: string; tables?: Record<string, LiveTableView>; projectId?: string; canRefresh?: boolean; slug?: string; layout?: 'plain' | 'chapters'; compact?: boolean; commentsProjectId?: string; stacked?: boolean }) {
  if (layout === 'chapters') return <InitiativeChapters text={text} tables={tables} projectId={projectId} canRefresh={canRefresh} slug={slug} compact={compact} commentsProjectId={commentsProjectId} stacked={stacked} />
  const inline = (value: string) => <LinkedText text={value} />
  const paragraphs = text.split(/\n\s*\n/).filter(Boolean)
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
        return <div key={index} className="overflow-x-auto rounded-xl border border-[var(--border)]"><table className="w-full sm:min-w-[420px] border-collapse text-left text-xs leading-5 sm:text-sm sm:leading-6 [&_th]:!px-2 [&_td]:!px-2 [&_th]:!py-2 [&_td]:!py-2 sm:[&_th]:!px-4 sm:[&_td]:!px-4 sm:[&_th]:!py-3 sm:[&_td]:!py-3"><thead className="bg-[var(--muted)]"><tr>{headers.map((heading, i) => <th key={i} scope="col" className="px-4 py-3 font-bold">{inline(heading)}</th>)}</tr></thead><tbody>{lines.slice(2).map((row, r) => <tr key={r} className="border-t border-[var(--border)]">{headers.map((_, c) => <td key={c} className="px-4 py-3 align-top">{inline(cells(row)[c] || '')}</td>)}</tr>)}</tbody></table></div>
      }
      if (lines.length === 1 && paragraph.startsWith('## ')) return <h2 key={index} className="pt-2 sm:pt-4 text-lg sm:text-2xl font-black leading-tight">{inline(paragraph.slice(3))}</h2>
      if (lines.length === 1 && paragraph.startsWith('### ')) return <h3 key={index} className="pt-1 sm:pt-2 text-base sm:text-lg font-bold">{inline(paragraph.slice(4))}</h3>
      return <p key={index} className="whitespace-pre-wrap break-words">{inline(paragraph)}</p>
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
export function PublicInitiativeOverview({ project, previews = [], signedIn = false, hiddenFromPublic = false }: { project: PublicProject; previews?: PreviewItem[]; signedIn?: boolean; /** The team is looking at a hidden initiative's page. */ hiddenFromPublic?: boolean }) {
  const path = `/community/projects/${encodeURIComponent(project.slug)}`
  const contact = `/messages/${project.organizer.id}`
  // Signed-in people see this page too (Riverknoll, Dec 22). Their Follow, comments and the team's
  // tools live in the workspace, so those links go there instead of to sign in.
  const workspace = `${path}?view=workspace`
  const Join = ({ to, callbackUrl, className, style, title, children }: { to: string; callbackUrl: string; className?: string; style?: React.CSSProperties; title?: string; children: React.ReactNode }) => signedIn
    ? <Link href={to} className={className} style={style} title={title}>{children}</Link>
    : <SignInLink callbackUrl={callbackUrl} className={className} style={style} title={title}>{children}</SignInLink>
  const coverImage = initiativeCoverImage(project.slug, project.coverImage)
  const riverknollSlides = project.slug === 'riverknoll-renewal' ? riverknollGallerySlides(coverImage) : []
  const status = project.status.toLowerCase().replaceAll('_', ' ')
  const { mission, goal } = project
  const latest = previews.filter(item => item.current)
  const previewHref = (item: PreviewItem) => `/community/projects/${encodeURIComponent(project.slug)}/preview/${encodeURIComponent(item.id)}`
  // The new Riverknoll page: tour, conversations and the layout around them. One switch decides where it shows.
  const showWalkthrough = showNewLayout(project.slug)
  // Riverknoll's own pieces (tour, home explorer, detail pages) stay Riverknoll's; EldersDEN has its own (Dec 22).
  const riverknoll = showNewRiverknoll(project.slug)
  const eldersden = showWalkthrough && project.slug === 'eldersden'
  const eldersdenStory = eldersden && project.story ? splitEldersdenStory(project.story) : null
  const pageStory = eldersdenStory ? eldersdenStory.page : project.story
  const story = pageStory
  const outline = story ? storyOutline(story) : []
  const hasCover = Boolean(coverImage) || eldersden
  const round = showWalkthrough ? 'rounded-lg' : 'rounded-full'
  const button = `inline-flex min-h-10 items-center justify-center gap-2 ${round} border border-[var(--init-line)] bg-[var(--init-bg)] px-4 py-2 text-sm font-semibold text-[var(--init-ink)]`
  const primary = `inline-flex min-h-10 items-center justify-center gap-2 ${round} bg-[var(--init-acc)] px-4 py-2 text-sm font-semibold`
  const quiet = 'no-min-size inline-flex min-h-10 items-center text-sm font-medium text-[var(--init-mut)] underline-offset-4 hover:text-[var(--init-ink)] hover:underline'
  // The table of contents beside the story on wide screens (the story keeps two thirds).
  const timelineTitles = story ? parseTimeline(story.split(/\n\s*\n/).find(isTimelineBlock) ?? '').map(card => card.title) : []
  // The "come help" chapter is unnumbered on the page, so the outline skips it when counting.
  const isCta = (title: string) => /help|join|involved|take part|contribute|volunteer/i.test(title)
  let counted = 0
  const outlineItems: OutlineItem[] = showWalkthrough ? outline.map(section => ({
    id: section.id,
    number: isCta(section.title) ? '' : String(++counted),
    label: section.title,
    children: /who we.?ve asked/i.test(section.title) ? timelineTitles.map((title, card) => ({ label: title, href: `#${section.id}`, card }))
      : eldersdenStory && section.title === ELDERSDEN_DETAIL_HEADING ? eldersdenStory.details.map(page => ({ label: page.title, href: `/initiatives/${project.slug}/details/${page.id}` }))
      : riverknoll && /see the details/i.test(section.title) ? RIVERKNOLL_DETAIL_PAGES.map(page => ({ label: page.title, href: `/initiatives/${project.slug}/details/${page.id}` }))
      : undefined,
  })) : []
  // The newest financials, then the newest pitch deck: quick links under the tour, and again under the outline.
  const latestFiles = [...latest].sort((a, b) => Number(/pitch/i.test(a.group)) - Number(/pitch/i.test(b.group))).map(item => ({
    label: /pitch/i.test(item.group) ? 'Latest pitch deck' : 'Latest financials',
    title: item.title.replace(/\s*\(.*?\)/g, '').replace(/:.*$/, ''),
    href: previewHref(item),
  }))
  const outlineLinks: OutlineLink[] = showWalkthrough ? latestFiles.map(file => ({ label: file.label, href: file.href, hint: file.title })) : []
  const missionGoal = (mission || goal) ? <div className="grid gap-4 sm:grid-cols-2 sm:gap-8">
    {mission && <section className="border-t border-[var(--init-line)] pt-3"><h2 className="mb-2">Our mission</h2><p className={`whitespace-pre-wrap leading-7 ${showWalkthrough ? '' : 'sm:leading-8'}`}>{mission}</p></section>}
    {goal && <section className="border-t border-[var(--init-line)] pt-3"><h2 className="mb-2">Our goal</h2><p className={`whitespace-pre-wrap leading-7 ${showWalkthrough ? '' : 'sm:leading-8'}`}>{goal}</p></section>}
  </div> : null
  const overview = <main className="initiative-scope min-h-screen" {...initiativeThemeProps(project.slug)}>
    {hiddenFromPublic && <p role="status" className="bg-[var(--init-tint)] px-4 py-2 text-center text-xs text-[var(--init-mut)] sm:text-sm">Hidden from the public. Only the team can see this page.</p>}
    <InitiativeStickyBar contained={showWalkthrough}>
      <span className="min-w-0 truncate text-sm font-bold sm:text-base">{project.name}</span>
      <span className="flex shrink-0 gap-2">
        <Join to={workspace} callbackUrl={path} className={`${button} !min-h-9 !px-3 max-sm:hidden`}>{signedIn ? 'Workspace' : 'Follow'}</Join>
        {project.surveyUrl && <a href={project.surveyUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--init-on-acc)' }} className={`${primary} !min-h-9 !px-3`}>Take the survey</a>}
      </span>
    </InitiativeStickyBar>
    <header className={showWalkthrough ? '' : 'bg-gradient-to-b from-[var(--init-tint)] to-[var(--init-bg)]'}>
      <div className={`mx-auto grid max-w-6xl ${showWalkthrough ? '!max-w-6xl' : ''} gap-4 px-4 pb-4 pt-4 sm:gap-8 sm:px-8 sm:pb-6 sm:pt-8 ${hasCover ? 'lg:grid-cols-[1fr_1.25fr] lg:items-center' : 'max-w-3xl text-center'}`}>
        <div className="min-w-0">
          <Link href="/initiatives" className={`${showWalkthrough ? 'max-sm:mb-0' : ''} mb-3 inline-block text-xs font-semibold text-[var(--init-mut)] hover:text-[var(--init-ink)] sm:text-sm`}>← All initiatives</Link>
          <div className={`flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--init-mut)] sm:text-sm ${hasCover ? '' : 'justify-center'}`}>
            {!showWalkthrough && <span className="rounded-full bg-[var(--init-pill)] px-2.5 py-0.5 capitalize text-[var(--init-accink)]">{status}</span>}
            <span>{showWalkthrough && <><span className="capitalize text-[var(--init-accink)]">{status}</span> · </>}Community initiative{project.ventureType ? ` · ${project.ventureType}` : ''} · {project.organizer.name}{project.participants > 1 ? ` · ${project.participants} participants` : ''}</span>
          </div>
          <h1 className="mt-2 break-words sm:mt-3">{project.name}</h1>
          {project.tagline && <p className="mt-2 text-pretty text-base font-medium text-[var(--init-ink)] sm:mt-3 sm:text-xl">{project.tagline}</p>}
          <p className={`mt-3 max-w-xl break-words text-sm leading-6 text-[var(--init-mut)] ${showWalkthrough ? 'sm:text-base sm:leading-7' : 'sm:text-lg sm:leading-8'} ${hasCover ? '' : 'mx-auto'}`}><LinkedText text={project.description} linkClassName="font-semibold text-[var(--init-ink)] underline underline-offset-4 break-all" /></p>
          {/* New page: one main action, one outlined, the rest as plain links. */}
          {showWalkthrough ? <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 sm:mt-6 sm:gap-y-2">
            <span className="flex gap-2 max-sm:w-full max-sm:[&>*]:flex-1">
              {project.surveyUrl && <a href={project.surveyUrl} target="_blank" rel="noreferrer" title="Opens the survey in a new tab" style={{ color: 'var(--init-on-acc)' }} className={primary}>Take the survey</a>}
              <Join to={workspace} callbackUrl={path} title={signedIn ? 'Follow, discuss and see what the team shares' : 'Get updates from this initiative'} style={project.surveyUrl ? undefined : { color: 'var(--init-on-acc)' }} className={project.surveyUrl ? button : primary}>{signedIn ? 'Open workspace' : 'Follow'}</Join>
            </span>
            <Join to={contact} callbackUrl={contact} title="Send the organizer a private message" className={quiet}>Message</Join>
            <InitiativeShare slug={project.slug} name={project.name} className={quiet} label="Share" plain />
          </div> : <div className={`mt-4 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-wrap [&>:not(dialog)]:min-h-10 max-sm:[&>:not(dialog)]:px-3 max-sm:[&>:not(dialog)]:text-center max-sm:[&>:not(dialog)]:leading-tight ${hasCover ? '' : 'sm:justify-center'}`}>
            {project.surveyUrl && <a href={project.surveyUrl} target="_blank" rel="noreferrer" style={{ color: 'var(--init-on-acc)' }} className={primary}><ClipboardList size={16} /> Take the survey</a>}
            <Join to={workspace} callbackUrl={path} style={project.surveyUrl ? undefined : { color: 'var(--init-on-acc)' }} className={project.surveyUrl ? button : primary}><Users size={16} /> {signedIn ? 'Open the workspace' : 'Follow this initiative'}</Join>
            <Join to={contact} callbackUrl={contact} className={button}><MessageSquare size={16} /> Message the organizer</Join>
            <InitiativeShare slug={project.slug} name={project.name} className={button} />
          </div>}
          <SocialLinkRow links={project.socialLinks} className={`mt-4 ${hasCover ? '' : 'justify-center'}`} />
        </div>
        {eldersden && !coverImage && <figure className="min-w-0 overflow-hidden rounded-lg"><EldersdenHomeSketch /></figure>}
        {coverImage && <figure className="min-w-0">
          {riverknollSlides.length ? <RiverknollCoverTrigger coverImage={coverImage} count={riverknollSlides.length} plain={showWalkthrough} /> : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={coverImage} alt={`${project.name} initiative cover`} className="aspect-[3/2] w-full rounded-2xl object-cover shadow-[0_24px_50px_-28px_rgba(59,42,20,0.7)]" />
          )}
        </figure>}
      </div>
    </header>
    {/* New page order: cover, then mission and goal, then the walkthrough */}
    {showWalkthrough && missionGoal && <div className="mx-auto max-w-6xl !max-w-6xl px-4 pb-6 sm:px-8 sm:pb-10">{missionGoal}</div>}
    {riverknoll && <RiverknollWalkthrough />}
    {eldersden && <EldersdenHomeWalk />}
    {/* Room between the dark tour and the survey bar (Stef, Dec 21). */}
    <div className={`mx-auto max-w-6xl px-4 pb-8 sm:px-8 sm:pb-12 ${showWalkthrough ? '!max-w-6xl pt-8 sm:pt-12 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-10' : ''}`}>
      {showWalkthrough && outlineItems.length > 0 && <InitiativeOutline items={outlineItems} links={outlineLinks} title="Pages" />}
      <div className="min-w-0 space-y-5 sm:space-y-8">
      {/* New page order (Stef, Dec 21): right after the tour, the survey (take it, or see the results), then the financials, then the pitch deck; no section tabs. */}
      {showWalkthrough && (project.surveyUrl || latestFiles.length > 0) && <section aria-label="Quick links"><RiverknollSurveyBar surveyUrl={project.surveyUrl} files={latestFiles} /></section>}
      {eldersden && <section aria-label="Key numbers"><EldersdenKeyNumbers tiles={eldersdenKeyNumbers(project.story)} detailsHref={eldersdenStory?.details.some(page => page.id === 'versions') ? `/initiatives/${project.slug}/details/versions` : undefined} /></section>}
      {!showWalkthrough && (latest.length > 0 || project.surveyUrl || project.donateUrl) && <ul aria-label="Quick links" className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]">
        {latest.map(item => <li key={item.id}><Link href={previewHref(item)} className="flex h-full items-center justify-between gap-3 rounded-xl border border-[var(--init-line)] bg-[var(--init-bg)] px-4 py-3 text-[var(--init-ink)] transition hover:border-[var(--init-acc)]">
          <span className="min-w-0"><span className="block text-xs text-[var(--init-mut)]">Latest {item.group.replace(/s$/i, '').toLowerCase()}</span><span className="block text-sm font-semibold sm:text-base">{item.title.replace(/\s*\(.*?\)/g, '').replace(/:.*$/, '')}</span></span>
          <ArrowRight size={16} className="shrink-0 text-[var(--init-accink)]" aria-hidden="true" />
        </Link></li>)}
        {project.donateUrl && <li><a href={project.donateUrl} target="_blank" rel="noopener noreferrer" className="flex h-full items-center justify-between gap-3 rounded-xl border border-[var(--init-line)] bg-[var(--init-bg)] px-4 py-3 text-[var(--init-ink)] transition hover:border-[var(--init-acc)]"><span><span className="block text-xs text-[var(--init-mut)]">Opens the organizer’s own page</span><span className="block text-sm font-semibold sm:text-base">Donate</span></span><ArrowRight size={16} className="shrink-0 text-[var(--init-accink)]" aria-hidden="true" /></a></li>}
        {project.surveyUrl && <li><a href={project.surveyUrl} target="_blank" rel="noreferrer" className="flex h-full items-center justify-between gap-3 rounded-xl border border-[var(--init-line)] bg-[var(--init-bg)] px-4 py-3 text-[var(--init-ink)] transition hover:border-[var(--init-acc)]">
          <span><span className="block text-xs text-[var(--init-mut)]">Housing survey</span><span className="block text-sm font-semibold sm:text-base">Take the survey</span></span>
          <ArrowRight size={16} className="shrink-0 text-[var(--init-accink)]" aria-hidden="true" />
        </a></li>}
      </ul>}
      {!showWalkthrough && outline.length > 2 && <nav aria-label="Jump to a section" className="-mt-1 flex gap-2 overflow-x-auto pb-1 text-xs sm:text-sm [scrollbar-width:none]">
        {outline.map(section => <a key={section.id} href={`#${section.id}`} className="shrink-0 rounded-full border border-[var(--init-line)] px-3 py-1 text-[var(--init-mut)] hover:border-[var(--init-acc)] hover:text-[var(--init-ink)]">{section.title}</a>)}
      </nav>}
      {!showWalkthrough && project.slug === 'riverknoll-renewal' && <RiverknollRitNotice />}
      {!showWalkthrough && missionGoal}
      {story && <section aria-label="Public initiative story"><InitiativeStory text={story} tables={project.liveTables ?? {}} slug={project.slug} layout="chapters" commentsProjectId={project.id} stacked={showWalkthrough} /></section>}
      {eldersdenStory && eldersdenStory.ending.length > 0 && <div className="space-y-1 border-t border-[var(--init-line)] pt-4 text-xs leading-5 text-[var(--init-mut)]">{eldersdenStory.ending.map((line, i) => <p key={i}>{line}</p>)}</div>}
      </div>
    </div>
    {/* "Open up a home" comes after the story and the RIT conversations. Paused Dec 21: only shows with ?home=1 */}
    {riverknoll && <RiverknollExplorer />}
    <div className={`mx-auto max-w-6xl space-y-5 px-4 pb-8 sm:space-y-8 sm:px-8 sm:pb-12 ${showWalkthrough ? '!max-w-6xl pt-4 lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-10 lg:gap-y-10 lg:space-y-0 [&_h2>svg]:hidden' : ''}`}>
      <UpcomingMeetings projectId={project.id} />
      <Involvement projectId={project.id} />
      <Decisions projectId={project.id} />
      {project.publicFiles && project.publicFiles.length > 0 && <section id="public-files" aria-label="Public files" className="scroll-mt-24 border-t border-[var(--init-line)] pt-5">
        <h2 className="mb-2 flex items-center gap-2"><FileText size={22} aria-hidden="true" /> Open files</h2>
        <p className="mb-3 max-w-3xl text-sm text-[var(--init-mut)]">The team shared these publicly. Click a title to open the real file.</p>
        <ul className="grid gap-2.5 sm:grid-cols-2">
          {project.publicFiles.map(file => <li key={file.id}><a href={file.url} target="_blank" rel="noreferrer" className="flex h-full flex-col rounded-xl border border-[var(--init-line)] bg-[var(--init-bg)] px-4 py-3 text-[var(--init-ink)] transition hover:border-[var(--init-acc)]">
            <span className="text-xs text-[var(--init-mut)]">{file.section} · {file.kind}</span>
            <span className="text-sm font-semibold sm:text-base">{file.title}</span>
            {file.description && <span className="mt-1 text-xs text-[var(--init-mut)]">{file.description}</span>}
          </a></li>)}
        </ul>
      </section>}
      {previews.length > 0 && <div className="min-w-0"><FilePreviews slug={project.slug} items={previews} compact={showWalkthrough} /></div>}
      <ChangeLog projectId={project.id} />
      {project.updates && project.updates.length > 0 && (
        <section aria-label="Latest updates" className={`border-t border-[var(--init-line)] pt-5`}>
          <h2 className="mb-4 flex items-center gap-2"><Megaphone size={20} aria-hidden="true" /> Latest updates</h2>
          {/* New page (Stef, Dec 21): a short list of titles; tap one to read it. */}
          {showWalkthrough ? <div className="divide-y divide-[var(--init-line)] border-y border-[var(--init-line)]">
            {project.updates.map(u => <details key={u.id} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="min-w-0"><span className="block font-medium text-[var(--init-ink)]">{u.title || 'Update'}</span><span className="block text-xs text-[var(--init-mut)]">{new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span></span>
                <ChevronDown size={16} aria-hidden="true" className="shrink-0 text-[var(--init-mut)] transition-transform group-open:rotate-180" />
              </summary>
              <div className="space-y-2 pb-4 [overflow-wrap:anywhere]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {u.image && <img src={u.image} alt="" className="max-h-56 w-full rounded-xl object-cover" loading="lazy" />}
                <p className="whitespace-pre-wrap text-sm leading-6">{u.excerpt}</p>
                <p className="text-xs text-[var(--init-mut)]">{u.author ? `${u.author} · ` : ''}{u.likes} likes · {u.comments} comments</p>
              </div>
            </details>)}
          </div> : <ul className="grid gap-3 sm:grid-cols-2">
            {project.updates.map(u => (
              <li key={u.id} className="min-w-0 space-y-2 [overflow-wrap:anywhere] rounded-2xl border border-[var(--init-line)] bg-[var(--init-bg)] p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {u.image && <img src={u.image} alt="" className="max-h-56 w-full rounded-xl object-cover" loading="lazy" />}
                {u.title && <h3>{u.title}</h3>}
                <p className="whitespace-pre-wrap text-sm leading-6">{u.excerpt}</p>
                <p className="text-xs text-[var(--init-mut)]">
                  {u.author ? `${u.author} · ` : ''}{new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · {u.likes} likes · {u.comments} comments
                </p>
              </li>
            ))}
          </ul>}
          <Join to={`${path}?tab=updates`} callbackUrl={path} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">{signedIn ? 'Like and comment in the workspace' : 'Sign in to like, comment, and follow'} <ArrowRight size={16} /></Join>
        </section>
      )}
      <aside className={`flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between ${showWalkthrough ? 'border-t border-[var(--init-line)] pt-5 lg:col-span-2' : 'rounded-2xl bg-[var(--init-tint)] p-5 sm:p-6'}`}>
        <div>
          <h2 className="flex items-center gap-2"><Lock size={18} aria-hidden="true" /> Join the conversation</h2>
          <p className={`mt-2 max-w-2xl text-sm leading-6 text-[var(--init-mut)] ${showWalkthrough ? '' : 'sm:text-base sm:leading-7'}`}>{hiddenFromPublic ? 'This initiative is hidden from the public for now, so only its team can follow and discuss it. The team’s own tabs are in the workspace.' : signedIn ? 'Follow the initiative, join its public discussion and see what the team shares in the workspace. The team’s own tabs are for collaborators the organizer invites; followers can ask to join.' : 'This overview is open to everyone. Sign in to follow the initiative, join its public discussion, and see what the team shares. The team\'s workspace is for collaborators the organizer invites; followers can ask to join.'}</p>
        </div>
        <Join to={workspace} callbackUrl={path} style={showWalkthrough ? undefined : { color: 'var(--init-on-acc)' }} className={`${showWalkthrough ? button : primary} shrink-0`}>{signedIn ? 'Open the workspace' : 'Sign in to get involved'}{!showWalkthrough && <> <ArrowRight size={16} /></>}</Join>
      </aside>
      <p className={`border-t border-[var(--init-line)] pt-3 text-xs text-[var(--init-mut)] ${showWalkthrough ? 'lg:col-span-2' : ''}`}>Something here break the <Link href="/terms" className="underline underline-offset-4">Terms</Link>? <ReportButton target="initiative" contentId={project.id} what={`initiative ${project.name}`} /></p>
    </div>
  </main>

  return riverknollSlides.length ? (
    <RiverknollGalleryViewer slides={riverknollSlides} groupSlides={riverknollGroupSlides()}>{overview}</RiverknollGalleryViewer>
  ) : overview
}


/** Read only previews of the team's files, grouped as the organizer listed them. */
export function FilePreviews({ slug, items, compact = false, intro }: { slug: string; items: PreviewItem[]; compact?: boolean; /** Replaces the sentence for people without an account. */ intro?: string }) {
  // Latest versions lead each group and are marked, so readers start with what is current.
  const ordered = [...items.filter((item) => item.current), ...items.filter((item) => !item.current)]
  const groups = ordered.reduce<Record<string, PreviewItem[]>>((all, item) => ((all[item.group] ??= []).push(item), all), {})
  return <section id="files" aria-label="Files you can preview" className="initiative-scope scroll-mt-24 border-t border-[var(--init-line)] pt-5" {...initiativeThemeProps(slug)}>
    <h2 className="flex items-center gap-2"><Eye size={22} aria-hidden="true" /> Files you can preview</h2>
    <p className={`mt-2 max-w-3xl text-sm leading-6 text-[var(--init-mut)] ${compact ? '' : 'sm:text-base sm:leading-7'}`}>{intro ?? <>Read these files without an account. {items.some(item => item.publicDownload) ? 'Public downloads are linked from their previews. Team members who sign in can find more originals in the Workspace.' : 'Team members who sign in can download originals from the Workspace.'}</>}</p>
    <FilePreviewList slug={slug} compact={compact} groups={Object.entries(groups).map(([group, list]) => [group, list.map(({ id, title, summary, current }) => ({ id, title, summary, current }))])} />
  </section>
}
