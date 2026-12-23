'use client'

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode, type TouchEvent } from 'react'
import { DndContext, DragOverlay, MeasuringStrategy, MouseSensor, TouchSensor, closestCenter, pointerWithin, useSensor, useSensors, type CollisionDetection, type DragEndEvent } from '@dnd-kit/core'
import { SortableContext, rectSwappingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { ArrowLeft, ArrowRight, GripVertical, Loader2, Maximize2, Minimize2, Plus, SlidersHorizontal, X } from 'lucide-react'
import { Hint } from '@/components/ui/Hint'
import { CARD_INFO, addCard, fullFirst, missingCards, nudgeCard, removeCard, resizeCard, sameLayout, startingLayout, swapCards, type HomeCard, type Place } from '@/lib/projects/home-layout'
import { cardIsFull, type Go, type HomeData, type TodoItem } from '@/lib/projects/home'
import { CARD_BODY, CARD_GO, CARD_ICON, GoLink, useZone, type CardContext } from './HomeCards'

// Press and hold picks a card up. Buttons keep working at any speed, so a slow press on one never starts a move.
const isControl = (target: EventTarget | null) => target instanceof Element && !!target.closest('button, input, select, textarea, [data-no-drag]')
class HoldMouse extends MouseSensor {
  static activators = [{ eventName: 'onMouseDown' as const, handler: ({ nativeEvent }: MouseEvent) => nativeEvent.button === 0 && !isControl(nativeEvent.target) }]
}
class HoldTouch extends TouchSensor {
  static activators = [{ eventName: 'onTouchStart' as const, handler: ({ nativeEvent }: TouchEvent) => nativeEvent.touches.length === 1 && !isControl(nativeEvent.target) }]
}
// The card under the finger, or the nearest one when the finger is between cards.
const underPointer: CollisionDetection = args => { const hit = pointerWithin(args); return hit.length > 0 ? hit : closestCenter(args) }

const tool = 'no-min-size inline-flex h-8 w-8 items-center justify-center rounded-lg text-[var(--init-mut)] transition-colors hover:bg-[var(--init-tint)] hover:text-[var(--init-ink)] disabled:opacity-30'
const chip = 'no-min-size inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[var(--init-line)] bg-[var(--init-bg)] px-3 text-[13px] font-medium text-[var(--init-ink)] transition-colors hover:border-[var(--init-mut)]'

function CardShell({ id, ctx, data, arranging, first, last, wide, lifted = false, onNudge, onResize, onRemove }: {
  id: HomeCard; ctx: CardContext; data: HomeData['cards']; arranging: boolean; first: boolean; last: boolean; wide: boolean; lifted?: boolean
  onNudge: (by: -1 | 1) => void; onResize: () => void; onRemove: () => void
}) {
  const zone = useZone()
  const Icon = CARD_ICON[id]
  const all = CARD_GO[id]
  const Body = CARD_BODY[id] as (props: { data: unknown; ctx: CardContext; zone: string }) => ReactNode
  const { label, hint } = CARD_INFO[id]
  return <section aria-label={label} className={`flex h-full min-w-0 flex-col rounded-xl border bg-[var(--init-bg)] p-2 [-webkit-touch-callout:none] sm:p-2.5 ${lifted ? 'cursor-grabbing border-[var(--init-acc)] shadow-2xl' : 'border-[var(--init-line)]'}`}>
    <header title={arranging ? undefined : `${hint}. Hold and drag to swap places.`} className={`flex min-h-9 select-none items-center gap-2 px-2 ${lifted ? '' : 'cursor-grab'}`}>
      <Icon className="h-4 w-4 shrink-0 text-[var(--init-accink)]" aria-hidden="true" />
      <h2 className="min-w-0 flex-1 truncate !text-[15px] !leading-6 !tracking-normal">{label}</h2>
      {arranging
        ? <span className="flex items-center" data-no-drag>
          <button type="button" className={tool} disabled={first} onClick={() => onNudge(-1)} title="Swap with the card before" aria-label={`Move ${label} earlier`}><ArrowLeft className="h-4 w-4" aria-hidden="true" /></button>
          <button type="button" className={tool} disabled={last} onClick={() => onNudge(1)} title="Swap with the card after" aria-label={`Move ${label} later`}><ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
          <button type="button" className={`${tool} max-md:!hidden`} onClick={onResize} title={wide ? 'Make this place narrow' : 'Make this place wide'} aria-label={`Make ${label} ${wide ? 'narrow' : 'wide'}`}>{wide ? <Minimize2 className="h-4 w-4" aria-hidden="true" /> : <Maximize2 className="h-4 w-4" aria-hidden="true" />}</button>
          <button type="button" className={tool} onClick={onRemove} title="Take this card off your dashboard" aria-label={`Remove ${label}`}><X className="h-4 w-4" aria-hidden="true" /></button>
        </span>
        : <>
          {all && <GoLink go={ctx.team ? all.team : all.follower} onGo={ctx.onGo} label={`${label}: ${all.label}`} className="no-min-size inline-flex min-h-8 items-center text-xs text-[var(--init-mut)] underline-offset-4 hover:text-[var(--init-ink)] hover:underline">{all.label}</GoLink>}
          <GripVertical className="-mr-1 h-4 w-4 shrink-0 text-[var(--init-mut)] opacity-40" aria-hidden="true" />
        </>}
    </header>
    <div className={`min-w-0 flex-1 pt-0.5 ${arranging ? 'pointer-events-none select-none opacity-60' : ''}`} {...(arranging ? { inert: true } : {})}>
      {data[id] ? <Body data={data[id]} ctx={ctx} zone={zone} /> : <p className="flex items-center gap-2 px-2 py-4 text-sm text-[var(--init-mut)]"><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />Loading</p>}
    </div>
  </section>
}

function Slot({ place, children }: { place: Place; children: ReactNode }) {
  const { setNodeRef, listeners, transform, transition, isDragging, isOver, active } = useSortable({ id: place.id })
  // Cards slide to the other place without stretching to its size.
  const style: CSSProperties = { transform: CSS.Translate.toString(transform), transition }
  return <li ref={setNodeRef} style={style} {...listeners} className={`relative min-w-0 rounded-xl ${place.wide ? 'md:col-span-2' : ''} ${isDragging ? 'opacity-0' : ''} ${isOver && active?.id !== place.id ? 'z-10 outline outline-2 outline-offset-2 outline-[var(--init-acc)]' : ''}`}>{children}</li>
}

/**
 * The initiative's home: small cards, each a window onto one part of the workspace. Press and hold a
 * card, drag it onto another and the two trade places. Everyone keeps their own arrangement.
 */
export function HomeDashboard({ projectId, home, onHome, onGo }: { projectId: string; home: HomeData; onHome: (update: (now: HomeData) => HomeData) => void; onGo: (go: Go) => void }) {
  const { layout, cards, role } = home
  const [arranging, setArranging] = useState(false)
  const [lifted, setLifted] = useState<HomeCard | null>(null)
  const [undo, setUndo] = useState<Place[] | null>(null)
  const [note, setNote] = useState('')
  const url = `/api/projects/${encodeURIComponent(projectId)}/home`

  // Save once things settle, so a run of moves is one small write.
  const pending = useRef<Place[] | null | undefined>(undefined)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const storeKey = `initiative-home:${projectId}`
  const flush = useCallback(async () => {
    clearTimeout(timer.current)
    const next = pending.current
    if (next === undefined) return
    pending.current = undefined
    const res = await fetch(url, { method: 'PUT', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ layout: next }) }).then(r => r.json()).catch(() => null)
    const saved = !!res?.success && res.data.saved
    try { if (saved || next === null) localStorage.removeItem(storeKey); else localStorage.setItem(storeKey, JSON.stringify(next)) } catch { /* private window */ }
    setNote(saved ? 'Saved' : 'Saved on this device only')
  }, [url, storeKey])
  useEffect(() => {
    const leave = () => { void flush() }
    window.addEventListener('pagehide', leave)
    return () => { window.removeEventListener('pagehide', leave); leave() }
  }, [flush])

  const change = useCallback((next: Place[], message: string, keepUndo = true) => {
    if (sameLayout(next, layout)) return
    if (keepUndo) setUndo(layout)
    setNote(message)
    onHome(now => ({ ...now, layout: next, custom: true }))
    pending.current = next
    clearTimeout(timer.current)
    timer.current = setTimeout(() => { void flush() }, 900)
  }, [layout, onHome, flush])

  const add = async (id: HomeCard) => {
    change(addCard(layout, id), `${CARD_INFO[id].label} added`)
    if (cards[id]) return
    const res = await fetch(`${url}?cards=${id}`).then(r => r.json()).catch(() => null)
    if (res?.success) onHome(now => ({ ...now, cards: { ...now.cards, ...res.data.cards } }))
  }

  const startOver = async () => {
    setUndo(layout)
    onHome(now => ({ ...now, layout: fullFirst(startingLayout(role), id => cardIsFull(now.cards, id)), custom: false }))
    pending.current = null
    await flush()
    // The owner may have set a different starting layout, and it may need cards that aren't loaded yet.
    const res = await fetch(url).then(r => r.json()).catch(() => null)
    if (res?.success) onHome(() => res.data)
    setNote('Back to the starting layout')
  }

  const forEveryone = async () => {
    const res = await fetch(url, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ layout, forEveryone: true }) }).then(r => r.json()).catch(() => null)
    setNote(res?.success ? 'New teammates now start with this layout' : res?.error || 'Could not save')
  }

  const tick = async (item: TodoItem) => {
    const without = (items: TodoItem[]) => items.filter(t => t.key !== item.key)
    const before = cards.todo
    onHome(now => ({ ...now, cards: { ...now.cards, todo: { items: without(now.cards.todo?.items ?? []) } } }))
    const res = await fetch(`/api/projects/${encodeURIComponent(projectId)}/timeline/${encodeURIComponent(item.taskId!)}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'DONE' }) }).then(r => r.json()).catch(() => null)
    if (res?.success) {
      setUndo(null)
      setNote(`Done: ${item.title}`)
      onHome(now => now.cards.progress ? { ...now, cards: { ...now.cards, progress: { ...now.cards.progress, tasks: { ...now.cards.progress.tasks, done: Math.min(now.cards.progress.tasks.total, now.cards.progress.tasks.done + 1) } } } } : now)
    } else {
      setNote(res?.error || 'Could not mark it as done')
      onHome(now => ({ ...now, cards: { ...now.cards, todo: before } }))
    }
  }

  const sensors = useSensors(
    useSensor(HoldMouse, { activationConstraint: arranging ? { distance: 4 } : { delay: 220, tolerance: 6 } }),
    useSensor(HoldTouch, { activationConstraint: { delay: arranging ? 140 : 280, tolerance: 8 } }),
  )
  const ids = useMemo(() => layout.map(p => p.id), [layout])
  const drop = ({ active, over }: DragEndEvent) => {
    setLifted(null)
    if (!over || over.id === active.id) return
    const [a, b] = [active.id as HomeCard, over.id as HomeCard]
    change(swapCards(layout, a, b), `${CARD_INFO[a].label} and ${CARD_INFO[b].label} swapped`)
  }

  const shell = (place: Place, index: number, up = false) => <CardShell id={place.id} data={cards} arranging={arranging} wide={place.wide} lifted={up} first={index === 0} last={index === layout.length - 1}
    ctx={{ now: home.loadedAt, team: role === 'team', canPost: home.canSetForEveryone, wide: place.wide, onGo, onTick: tick }}
    onNudge={by => change(nudgeCard(layout, place.id, by), `${CARD_INFO[place.id].label} moved ${by < 0 ? 'earlier' : 'later'}`)}
    onResize={() => change(resizeCard(layout, place.id), `${CARD_INFO[place.id].label} is now ${place.wide ? 'narrow' : 'wide'}`)}
    onRemove={() => change(removeCard(layout, place.id), `${CARD_INFO[place.id].label} removed`)} />
  const liftedIndex = layout.findIndex(p => p.id === lifted)
  const spare = missingCards(layout, role)

  return <div>
    <div className="mb-3 flex min-h-9 items-center justify-between gap-3">
      <p className="min-w-0 text-[13px] text-[var(--init-mut)]" aria-live="polite">
        {note ? <>{note}{undo && <> · <button type="button" onClick={() => { change(undo, 'Put back', false); setUndo(null) }} className="no-min-size inline-flex min-h-8 items-center font-medium text-[var(--init-accink)] underline-offset-4 hover:underline">Undo</button></>}</>
          : arranging ? 'Drag a card onto another to swap them, or use the arrows.' : 'Hold and drag a card to swap it with another.'}
      </p>
      <Hint className="shrink-0" label={arranging ? 'Finish arranging' : 'Add, remove, resize and move cards'} side="bottom">
        <button type="button" aria-pressed={arranging} onClick={() => { setArranging(on => !on); setNote('') }} className={arranging ? `${chip} !border-[var(--init-acc)] !bg-[var(--init-acc)] !text-[var(--init-on-acc)]` : chip}>
          {arranging ? 'Done' : <><SlidersHorizontal className="h-4 w-4" aria-hidden="true" />Customize</>}
        </button>
      </Hint>
    </div>

    {arranging && <div className="mb-4 flex flex-wrap items-center gap-2 rounded-xl border border-dashed border-[var(--init-mut)]/40 p-3">
      {spare.length > 0 ? <><span className="mr-1 text-[13px] text-[var(--init-mut)]">Add a card</span>
        {spare.map(id => <button key={id} type="button" onClick={() => add(id)} title={CARD_INFO[id].hint} className={chip}><Plus className="h-3.5 w-3.5" aria-hidden="true" />{CARD_INFO[id].label}</button>)}</>
        : <span className="text-[13px] text-[var(--init-mut)]">Every card is on your dashboard.</span>}
      <span className="flex flex-wrap gap-2 sm:ml-auto">
        {home.custom && <button type="button" onClick={startOver} title="Go back to the layout everyone starts with" className={chip}>Start over</button>}
        {home.canSetForEveryone && <button type="button" onClick={forEveryone} title="Teammates who haven’t arranged their own will see this layout" className={chip}>Use for the whole team</button>}
      </span>
    </div>}

    <DndContext id={`home-${projectId}`} sensors={sensors} collisionDetection={underPointer} measuring={{ droppable: { strategy: MeasuringStrategy.Always } }}
      onDragStart={({ active }) => { setLifted(active.id as HomeCard); navigator.vibrate?.(12) }} onDragCancel={() => setLifted(null)} onDragEnd={drop}>
      <SortableContext items={ids} strategy={rectSwappingStrategy}>
        <ul className="grid grid-cols-1 gap-3 [grid-auto-flow:dense] sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
          {layout.map((place, index) => <Slot key={place.id} place={place}>{shell(place, index)}</Slot>)}
        </ul>
      </SortableContext>
      <DragOverlay className="pointer-events-none">{liftedIndex >= 0 ? shell(layout[liftedIndex], liftedIndex, true) : null}</DragOverlay>
    </DndContext>
    {layout.length === 0 && <p className="rounded-xl border border-dashed border-[var(--init-line)] p-8 text-center text-sm text-[var(--init-mut)]">Your dashboard is empty. Press Customize to add cards.</p>}
  </div>
}
