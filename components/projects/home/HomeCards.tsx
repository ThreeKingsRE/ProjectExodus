'use client'

import { useState, useSyncExternalStore, type ReactNode } from 'react'
import { ArrowUpRight, BarChart3, BookOpen, CalendarRange, Check, CheckSquare, ClipboardList, FileText, FolderOpen, Handshake, Image as ImageIcon, Link2, Megaphone, MessageSquare, MessageSquareQuote, PenTool, Pin, Presentation, Scale, Table2, UserPlus, Users, Vote, type LucideIcon } from 'lucide-react'
import { ago, dayText, goHref, percent, timeText, type Go, type HomeCards, type TodoItem } from '@/lib/projects/home'
import type { HomeCard } from '@/lib/projects/home-layout'
import { SECTION_INFO, type FileSection } from '@/lib/projects/files'

export const CARD_ICON: Record<HomeCard, LucideIcon> = {
  todo: CheckSquare, upcoming: CalendarRange, updates: Megaphone, discussion: MessageSquare, files: FolderOpen, progress: BarChart3,
  feedback: MessageSquareQuote, decisions: Scale, involved: Handshake, people: Users, links: Link2, learning: BookOpen,
}

/** Where "See all" goes for each card. */
export const CARD_GO: Record<HomeCard, { team: Go; follower: Go; label: string } | null> = {
  todo: null,
  upcoming: { team: { page: 'timeline' }, follower: { page: 'overview', anchor: 'meetings' }, label: 'Calendar' },
  updates: { team: { page: 'updates' }, follower: { page: 'updates' }, label: 'All updates' },
  discussion: { team: { page: 'discussions' }, follower: { page: 'discussions' }, label: 'Open' },
  files: { team: { page: 'workspace' }, follower: { page: 'shared' }, label: 'All files' },
  progress: { team: { page: 'timeline' }, follower: { page: 'overview' }, label: 'Calendar' },
  feedback: null,
  decisions: { team: { page: 'overview', anchor: 'decisions' }, follower: { page: 'overview', anchor: 'decisions' }, label: 'All decisions' },
  involved: { team: { page: 'overview', anchor: 'get-involved' }, follower: { page: 'overview', anchor: 'get-involved' }, label: 'Vote or help' },
  people: { team: { page: 'members' }, follower: { page: 'members' }, label: 'Everyone' },
  links: null,
  learning: { team: { page: 'learning' }, follower: { page: 'overview' }, label: 'All lessons' },
}

const noop = () => () => {}
/** The reader's own time zone once the page is running; Eastern while it is drawn on the server, so the two agree. */
export const useZone = () => useSyncExternalStore(noop, () => Intl.DateTimeFormat().resolvedOptions().timeZone, () => 'America/New_York')

export const LATE = 'text-[color:color-mix(in_srgb,#dc2626_78%,var(--init-ink))]'
const mut = 'text-[var(--init-mut)]'

export interface CardContext { now: string; team: boolean; canPost: boolean; wide: boolean; onGo: (go: Go) => void; onTick: (item: TodoItem) => void }

/** A row that is a real link but opens in place. */
export function GoLink({ go, onGo, className, children, label }: { go: Go; onGo: (go: Go) => void; className?: string; children: ReactNode; label?: string }) {
  return <a href={goHref(go)} draggable={false} aria-label={label} className={className} onClick={event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
    event.preventDefault()
    onGo(go)
  }}>{children}</a>
}

const row = 'no-min-size !text-[var(--init-ink)] flex min-w-0 items-start gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-[var(--init-tint)]'
const title = 'block truncate text-sm font-medium leading-5 text-[var(--init-ink)]'
const small = `block truncate text-xs leading-5 ${mut}`

/** Phones show three rows a card, so the whole dashboard stays a short scroll; "See all" has the rest. */
function List({ children, wide = false, phoneRows = 3 }: { children: ReactNode; wide?: boolean; phoneRows?: 3 | 5 }) {
  return <ul className={`${wide ? 'grid gap-x-4 lg:grid-cols-2' : ''} ${phoneRows === 3 ? 'max-md:[&>li:nth-child(n+4)]:hidden' : 'max-md:[&>li:nth-child(n+6)]:hidden'}`}>{children}</ul>
}

function Empty({ children, go, action, onGo }: { children: ReactNode; go?: Go; action?: string; onGo: (go: Go) => void }) {
  return <div className="px-2 py-3 text-sm leading-6">
    <p className={mut}>{children}</p>
    {go && action && <GoLink go={go} onGo={onGo} className="no-min-size mt-1 inline-flex min-h-8 items-center font-medium text-[var(--init-accink)] underline-offset-4 hover:underline">{action}</GoLink>}
  </div>
}

function Face({ name, image }: { name: string; image: string | null }) {
  const [broken, setBroken] = useState(false)
  return image && !broken
    ? <img src={image} alt="" draggable={false} loading="lazy" onError={() => setBroken(true)} className="mt-0.5 h-7 w-7 shrink-0 rounded-full object-cover" />
    : <span aria-hidden="true" className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[var(--init-pill)] text-xs font-semibold text-[var(--init-accink)]">{name.charAt(0).toUpperCase()}</span>
}

function DateTile({ at, allDay, zone }: { at: string; allDay: boolean; zone: string }) {
  const timeZone = allDay ? 'UTC' : zone
  const date = new Date(at)
  return <span aria-hidden="true" className="grid h-10 w-10 shrink-0 place-items-center content-center rounded-lg bg-[var(--init-pill)] text-[var(--init-accink)]">
    <span className="text-[10px] font-medium leading-3">{date.toLocaleDateString('en-US', { month: 'short', timeZone })}</span>
    <span className="text-base font-semibold leading-5 tabular-nums">{date.toLocaleDateString('en-US', { day: 'numeric', timeZone })}</span>
  </span>
}

function Bar({ label, done, total }: { label: string; done: number; total: number }) {
  return <div>
    <div className="mb-1 flex items-baseline justify-between gap-3 text-sm"><span className="font-medium">{label}</span><span className={`tabular-nums ${mut}`}>{done} of {total}</span></div>
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={total} aria-valuenow={done} className="h-1.5 overflow-hidden rounded-full bg-[var(--init-pill)]"><div className="h-full rounded-full bg-[var(--init-acc)]" style={{ width: `${percent(done, total)}%` }} /></div>
  </div>
}

const TODO_ICON = { task: CheckSquare, poll: Vote, survey: ClipboardList, meeting: CalendarRange, request: UserPlus } as const
const FILE_ICON: Record<string, LucideIcon> = { sheet: Table2, slides: Presentation, drawing: PenTool, design: PenTool, image: ImageIcon }

type Body<K extends HomeCard> = (props: { data: HomeCards[K]; ctx: CardContext; zone: string }) => ReactNode

export const CARD_BODY: { [K in HomeCard]: Body<K> } = {
  todo: ({ data, ctx, zone }) => data.items.length === 0
    ? <Empty onGo={ctx.onGo} {...(ctx.team ? { go: { page: 'timeline' }, action: 'Add a task to the calendar' } : {})}>You’re all caught up. Tasks given to you, polls and meetings to answer show up here.</Empty>
    : <List wide={ctx.wide} phoneRows={5}>{data.items.slice(0, ctx.wide ? 8 : 5).map(item => {
      const Icon = TODO_ICON[item.kind]
      return <li key={item.key} className="flex min-w-0 items-start">
        {item.taskId
          ? <button type="button" onClick={() => ctx.onTick(item)} title="Mark as done" aria-label={`Mark “${item.title}” as done`} className="no-min-size group/tick grid h-10 w-9 shrink-0 place-items-center">
            <span className="grid h-[18px] w-[18px] place-items-center rounded-full border-[1.5px] border-[var(--init-mut)] transition-colors group-hover/tick:border-[var(--init-acc)] group-hover/tick:bg-[var(--init-pill)]"><Check className="h-3 w-3 text-[var(--init-accink)] opacity-0 group-hover/tick:opacity-100" aria-hidden="true" /></span>
          </button>
          : <span aria-hidden="true" className={`grid h-10 w-9 shrink-0 place-items-center ${mut}`}><Icon className="h-[18px] w-[18px]" /></span>}
        <GoLink go={item.go} onGo={ctx.onGo} className={`${row} !px-1.5 flex-1`}>
          <span className="min-w-0 flex-1"><span className={title}>{item.title}</span>
            <span className={small}>
              {item.overdue ? <span className={`font-medium ${LATE}`}>Late, was due {dayText(item.due!, { timeZone: zone, allDay: item.allDay, now: ctx.now })}</span>
                : item.due ? <>{item.kind === 'survey' ? 'Closes' : item.kind === 'meeting' ? '' : 'Due'} {dayText(item.due, { timeZone: zone, allDay: item.allDay, now: ctx.now, weekday: true })}</> : null}
              {item.note && <>{item.due ? ' · ' : ''}{item.note}</>}
              {!item.due && !item.note && 'No date'}
            </span></span>
        </GoLink>
      </li>
    })}</List>,

  upcoming: ({ data, ctx, zone }) => data.items.length === 0
    ? <Empty onGo={ctx.onGo} {...(ctx.team ? { go: { page: 'timeline' }, action: 'Add a meeting or milestone' } : {})}>Nothing on the calendar yet.</Empty>
    : <List wide={ctx.wide}>{data.items.slice(0, ctx.wide ? 5 : 4).map(item => <li key={item.id} className="min-w-0"><GoLink go={item.go} onGo={ctx.onGo} className={`${row} items-center`}>
      <DateTile at={item.at} allDay={item.allDay} zone={zone} />
      <span className="min-w-0 flex-1"><span className={title}>{item.title}</span><span className={small}>{[item.kind === 'MILESTONE' ? 'Milestone' : item.kind === 'TASK' ? (item.mine ? 'Your task' : 'Task') : null, item.allDay ? null : timeText(item.at, zone), item.location, item.going ? 'You’re going' : null].filter(Boolean).join(' · ') || 'All day'}</span></span>
    </GoLink></li>)}</List>,

  updates: ({ data, ctx, zone }) => data.items.length === 0
    ? <Empty onGo={ctx.onGo} {...(ctx.team ? { go: { page: 'updates' }, action: 'Post the first update' } : {})}>No news posted yet.</Empty>
    : <List>{data.items.map(post => <li key={post.id}><GoLink go={{ page: 'updates' }} onGo={ctx.onGo} className={row}>
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 text-sm font-medium leading-5">{post.pinned && <Pin className="mr-1 inline h-3.5 w-3.5 align-[-2px] text-[var(--init-accink)]" aria-label="Pinned" />}{post.title}</span>
        {post.text && <span className={`mt-0.5 line-clamp-2 text-[13px] leading-5 ${mut}`}>{post.text}</span>}
        <span className={small}>{post.by} · {ago(post.at, ctx.now, zone)}{post.audience === 'PRIVATE' ? ' · Team only' : ''}</span>
      </span>
    </GoLink></li>)}</List>,

  discussion: ({ data, ctx, zone }) => data.items.length === 0
    ? <Empty go={{ page: 'discussions' }} action="Say hello" onGo={ctx.onGo}>Nobody has written yet.</Empty>
    : <List wide={ctx.wide}>{data.items.map(message => <li key={message.id} className="min-w-0"><GoLink go={{ page: 'discussions' }} onGo={ctx.onGo} className={row}>
      <Face name={message.by} image={message.image} />
      <span className="min-w-0 flex-1"><span className="flex items-baseline gap-2"><span className="truncate text-[13px] font-medium">{message.by}</span><span className={`shrink-0 text-xs ${mut}`}>{ago(message.at, ctx.now, zone)}{ctx.team && message.channel === 'PUBLIC' ? ' · Public' : ''}</span></span><span className={`line-clamp-2 text-[13px] leading-5 ${mut}`}>{message.text}</span></span>
    </GoLink></li>)}</List>,

  files: ({ data, ctx, zone }) => data.items.length === 0
    ? <Empty onGo={ctx.onGo} {...(ctx.canPost ? { go: { page: 'workspace' }, action: 'Add a file' } : {})}>{ctx.team ? 'No files yet. Link a Google Doc, a spreadsheet or a drawing.' : 'The team hasn’t shared any files yet.'}</Empty>
    : <List wide={ctx.wide}>{data.items.map(file => { const Icon = FILE_ICON[file.kind] ?? FileText; return <li key={file.id} className="min-w-0"><GoLink go={file.go} onGo={ctx.onGo} className={row}>
      <span aria-hidden="true" className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[var(--init-tint)] text-[var(--init-accink)]"><Icon className="h-4 w-4" /></span>
      <span className="min-w-0 flex-1"><span className={title}>{file.title}</span><span className={small}>{file.pinned ? 'Pinned · ' : ''}{SECTION_INFO[file.section as FileSection]?.label ?? 'File'} · {ago(file.at, ctx.now, zone)}</span></span>
    </GoLink></li> })}</List>,

  progress: ({ data, ctx, zone }) => data.tasks.total + data.milestones.total === 0
    ? <Empty go={{ page: 'timeline' }} action="Add the first milestone" onGo={ctx.onGo}>Add milestones and tasks to see how far along you are.</Empty>
    : <div className="space-y-3 px-2 py-2">
      {data.milestones.total > 0 && <Bar label="Milestones" {...data.milestones} />}
      {data.tasks.total > 0 && <Bar label="Tasks" {...data.tasks} />}
      {data.late > 0 && <p className={`text-[13px] font-medium ${LATE}`}>{data.late} {data.late === 1 ? 'thing is' : 'things are'} late</p>}
      {data.next.length > 0 && <div className="border-t border-[var(--init-line)] pt-2.5"><p className={`mb-1 text-xs ${mut}`}>Next milestones</p><ul className="space-y-0.5">{data.next.slice(0, 2).map(m => <li key={m.id}><GoLink go={{ page: 'timeline', item: m.id, ...(m.at ? { on: m.at.slice(0, 10) } : {}) }} onGo={ctx.onGo} className="no-min-size flex min-h-7 items-center justify-between gap-3 text-[13px] !text-[var(--init-ink)] hover:underline"><span className="truncate font-medium">{m.title}</span>{m.at && <span className={`shrink-0 ${m.late ? LATE : mut}`}>{dayText(m.at, { timeZone: zone, allDay: true, now: ctx.now })}</span>}</GoLink></li>)}</ul></div>}
    </div>,

  feedback: ({ data, ctx, zone }) => data.items.length === 0
    ? <Empty onGo={ctx.onGo} go={{ page: 'overview' }} action="Read the story">No comments yet. Feedback on the story, files and calendar lands here.</Empty>
    : <List wide={ctx.wide}>{data.items.map(item => <li key={item.id} className="min-w-0"><GoLink go={item.go} onGo={ctx.onGo} className={row}>
      <span className="min-w-0 flex-1 border-l-2 border-[var(--init-line)] pl-3"><span className="line-clamp-2 text-[13px] leading-5">{item.text}</span><span className={small}>{item.by} on {item.where} · {ago(item.at, ctx.now, zone)}</span></span>
    </GoLink></li>)}</List>,

  decisions: ({ data, ctx, zone }) => data.items.length === 0
    ? <Empty onGo={ctx.onGo} {...(ctx.canPost ? { go: { page: 'overview', anchor: 'decisions' }, action: 'Record a decision' } : {})}>No decisions recorded yet.</Empty>
    : <List wide={ctx.wide}>{data.items.map(item => <li key={item.id} className="min-w-0"><GoLink go={{ page: 'overview', anchor: item.kind === 'decision' ? 'decisions' : 'change-log' }} onGo={ctx.onGo} className={row}>
      <span className="min-w-0 flex-1"><span className="line-clamp-2 text-sm font-medium leading-5">{item.title}</span>{item.note && <span className={`line-clamp-1 text-[13px] leading-5 ${mut}`}>{item.note}</span>}<span className={small}>{item.kind === 'change' ? 'Change' : item.status === 'PROPOSED' ? 'Proposed' : item.status === 'REVERSED' ? 'Reversed' : 'Decided'} · {ago(item.at, ctx.now, zone)}</span></span>
    </GoLink></li>)}</List>,

  involved: ({ data, ctx }) => data.polls.length + data.needs.length === 0
    ? <Empty onGo={ctx.onGo} {...(ctx.canPost ? { go: { page: 'overview', anchor: 'get-involved' }, action: 'Ask a question or list what you need' } : {})}>No open polls or help wanted right now.</Empty>
    : <List wide={ctx.wide}>
      {data.polls.map(poll => <li key={poll.id} className="min-w-0"><GoLink go={{ page: 'overview', anchor: 'get-involved' }} onGo={ctx.onGo} className={row}><Vote className={`mt-0.5 h-4 w-4 shrink-0 ${mut}`} aria-hidden="true" /><span className="min-w-0 flex-1"><span className="line-clamp-2 text-sm font-medium leading-5">{poll.question}</span><span className={small}>{poll.votes} {poll.votes === 1 ? 'vote' : 'votes'} · {poll.voted ? 'You voted' : 'Vote now'}</span></span></GoLink></li>)}
      {data.needs.map(need => <li key={need.id} className="min-w-0"><GoLink go={{ page: 'overview', anchor: 'get-involved' }} onGo={ctx.onGo} className={row}><Handshake className={`mt-0.5 h-4 w-4 shrink-0 ${mut}`} aria-hidden="true" /><span className="min-w-0 flex-1"><span className="line-clamp-2 text-sm font-medium leading-5">{need.title}</span><span className={small}>{need.mine ? 'You signed up' : need.left === null ? 'Open to anyone' : need.left === 0 ? 'Full' : `${need.left} ${need.left === 1 ? 'spot' : 'spots'} left`}</span></span></GoLink></li>)}
    </List>,

  people: ({ data, ctx }) => <div className="px-2 py-2">
    <ul className={ctx.wide ? 'grid gap-x-4 sm:grid-cols-2' : ''}>{data.items.slice(0, ctx.wide ? 6 : 4).map(person => <li key={person.id} className="flex items-center gap-2.5 py-1"><Face name={person.name} image={person.image} /><span className="min-w-0 flex-1 truncate text-sm font-medium">{person.name}</span><span className={`text-xs ${mut}`}>{ROLE_LABEL[person.role] ?? ''}</span></li>)}</ul>
    <p className={`mt-1.5 text-[13px] ${mut}`}>{data.team} on the team · {data.total - data.team} {data.total - data.team === 1 ? 'follower' : 'followers'}</p>
    <p className="mt-2.5 border-t border-[var(--init-line)] pt-2.5 text-[13px] leading-5" title={data.standing.blurb}><span className="font-medium">You’re a {data.standing.label}</span><span className={mut}> · {data.standing.points} {data.standing.points === 1 ? 'point' : 'points'}{data.standing.next ? `, ${data.standing.next.needed} more to ${data.standing.next.label}` : ''}</span></p>
  </div>,

  links: ({ data, ctx }) => data.items.length === 0
    ? <Empty onGo={ctx.onGo}>No links yet. The owner adds a survey, a donate page or social pages in Edit details.</Empty>
    : <ul className={ctx.wide ? 'grid gap-x-4 sm:grid-cols-2' : ''}>{data.items.map(link => <li key={link.label}><a href={link.href} draggable={false} {...(link.outside ? { target: '_blank', rel: 'noreferrer' } : {})} className={`${row} items-center justify-between`}><span className={title}>{link.label}</span><ArrowUpRight className={`h-4 w-4 shrink-0 ${mut}`} aria-hidden="true" /></a></li>)}</ul>,

  learning: ({ data, ctx }) => data.total === 0
    ? <Empty go={{ page: 'learning' }} action="Open Learn" onGo={ctx.onGo}>No lessons yet.</Empty>
    : <div className="space-y-2.5 px-2 py-2"><Bar label="Lessons finished" done={data.done} total={data.total} />{data.next.length > 0 && <ul>{data.next.map(lesson => <li key={lesson.id}><GoLink go={{ page: 'learning' }} onGo={ctx.onGo} className="no-min-size flex min-h-8 items-center text-sm font-medium !text-[var(--init-ink)] hover:underline"><span className="truncate">{lesson.title}</span></GoLink></li>)}</ul>}</div>,
}

export const ROLE_LABEL: Record<string, string> = { OWNER: 'Owner', ADMIN: 'Admin', MODERATOR: 'Moderator', CONTRIBUTOR: 'Team', VIEWER: 'Follower' }
