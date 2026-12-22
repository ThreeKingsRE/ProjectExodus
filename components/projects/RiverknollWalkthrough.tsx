'use client'

/* eslint-disable @next/next/no-img-element -- full-bleed scenes are layered and transformed by hand */

/**
 * The Riverknoll renders as a scroll-through tour (shown where lib/projects/riverknoll-release.ts says so):
 * 1. "Walk through Riverknoll": a pinned, full-screen stage. Each render is shown whole; scrolling moves
 *    on to the next one, and rooms with an opposite view turn around to face the other way.
 * 2. "Open up a home": start above the site, tap the homes to dive into a cutaway, then tap a
 *    room to dive into that room. Back pulls the camera out to where you came in.
 *
 * The site's hidden page overflow breaks CSS "sticky", so the stage is pinned by hand (fixed
 * while the section is on screen, absolute before and after), like InitiativeStickyBar.
 */

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent, type TouchEvent as ReactTouchEvent } from 'react'
import { clamp, smooth, usePinnedWalk, useReducedMotion } from './usePinnedWalk'

const dir = '/images/riverknoll-renewal'
const img = (stem: string) => `${dir}/${stem}.webp`
/** A tiny pre-blurred copy of a walk render, used as a soft wash behind it on tall phone screens. */
const wash = (src: string) => src.replace(`${dir}/`, `${dir}/bg/`).replace('.webp', '.jpg')

type Scene = {
  src: string
  alt: string
  chapter: string
  lead: string
  accent: string
  note: string
  /** Where the camera pushes toward, in percent of the picture. */
  focus: [number, number]
  /** Width over height, when it is not the usual 3:2. */
  ratio?: number
  /** The same room facing the other way: the camera turns around to it instead of moving on. */
  turn?: boolean
}

const scenes: Scene[] = [
  {
    src: img('courtyard-site-plan-tour-20261214'),
    alt: 'Oblique golden-hour view of proposed Riverknoll rowhomes, the Red Barn, Kimball Drive, parking and surrounding RIT campus',
    chapter: 'The site',
    lead: 'Riverknoll,',
    accent: 'from above.',
    note: 'Proposed townhome rows beside the Red Barn and Kimball Drive, on the RIT campus.',
    focus: [44, 62],
    ratio: 1585 / 992,
  },
  {
    src: img('courtyard-patio-cover-detail-20261214'),
    alt: 'Riverknoll townhomes and courtyard gardens',
    chapter: 'The courtyard',
    lead: 'Homes that',
    accent: 'face each other.',
    note: 'Back patios open onto a shared courtyard with farm boxes, paths and gardens.',
    focus: [52, 62],
    ratio: 2,
  },
  {
    src: img('courtyard-rain-garden-tour-detail-20261214'),
    alt: 'Rear townhome patios beside raised farm boxes and four planted rain gardens that feed a shared courtyard pond',
    chapter: 'Rain gardens',
    lead: 'Rain finds',
    accent: 'a garden.',
    note: 'Rain runs from the roofs into planted gardens. The pond is on hold and is not in the current cost estimate.',
    focus: [50, 72],
    ratio: 1650 / 929,
  },
  {
    src: img('accessible-front-door-tour-detail-20261214'),
    alt: 'Two students on a concrete walk, one walking and one using a wheelchair, approaching a step-free dark front door under a small metal awning on an orange townhouse',
    chapter: 'Arrival',
    lead: 'A front door',
    accent: 'with no steps.',
    note: 'Roll or walk right up to the door at grade.',
    focus: [70, 52],
  },
  {
    src: img('townhouse-cutaway-furnished-tour-20261214'),
    alt: 'Section through an attached townhouse row showing the shared walls, separate stairs, and furnished central two-bedroom home',
    chapter: 'Inside the row',
    lead: 'Open',
    accent: 'the walls.',
    note: 'Attached homes share their walls. Each has its own stair and two private bedrooms upstairs.',
    focus: [58, 62],
  },
  {
    src: img('townhouse-cutaway-unfurnished-tour-20261214'),
    alt: 'The same townhouse row cut open, empty, showing the stairs, kitchens and bathrooms',
    chapter: 'Inside the row, empty',
    lead: 'Before',
    accent: 'move-in day.',
    note: 'Unfurnished, the way the homes are handed over. You bring your own things.',
    focus: [50, 55],
  },
  {
    src: img('townhouse-kitchen-living-furnished-tour-20261214'),
    alt: 'Townhouse living room with a sofa and dining table beside a dark walnut kitchen with a built-in dishwasher',
    chapter: 'Kitchen and living',
    lead: 'A kitchen',
    accent: 'to share.',
    note: 'Dark walnut cabinets, a built-in dishwasher and room at the table.',
    focus: [55, 55],
  },
  {
    src: img('townhouse-kitchen-living-furnished-opposite-20261222'),
    alt: 'The townhouse living room seen from the kitchen, with the dining table in front, a sofa, a window, the front door and the stair',
    chapter: 'Kitchen and living, looking back',
    lead: 'Now',
    accent: 'turn around.',
    note: 'From the kitchen: the table, the sofa, the front door and the stair up to the bedrooms.',
    focus: [50, 50],
    turn: true,
  },
  {
    src: img('townhouse-kitchen-living-unfurnished-tour-20261214'),
    alt: 'Empty townhouse kitchen and living room with a stair, a small bathroom and wood floors',
    chapter: 'Kitchen and living, empty',
    lead: 'Room to',
    accent: 'make it yours.',
    note: 'The same kitchen and living room with nothing in it yet.',
    focus: [60, 45],
  },
  {
    src: img('townhouse-kitchen-living-unfurnished-opposite-20261222'),
    alt: 'The empty townhouse living room seen from the kitchen, with wood floors, a window, the front door and the stair',
    chapter: 'Kitchen and living, empty, looking back',
    lead: 'Empty,',
    accent: 'wall to wall.',
    note: 'The same view toward the front door, before anything moves in.',
    focus: [50, 50],
    turn: true,
  },
  {
    src: img('accessible-furnished-interior-tour-detail-20261214'),
    alt: 'Open kitchen and living room with a roll-under counter section, a student in a wheelchair at the counter and another on the sofa',
    chapter: 'Accessible kitchen and living',
    lead: 'A kitchen',
    accent: 'at every height.',
    note: 'In the single-level accessible homes, part of the counter rolls under, with room to turn.',
    focus: [35, 55],
    ratio: 1650 / 929,
  },
  {
    src: img('accessible-furnished-interior-opposite-20261222'),
    alt: 'The accessible living room seen from the counter, with a student on the sofa, a dining table, a window and the front door',
    chapter: 'Accessible living, looking back',
    lead: 'All on',
    accent: 'one level.',
    note: 'From the counter: the sofa, the table and the front door, with no steps between them.',
    focus: [50, 50],
    turn: true,
  },
  {
    src: img('bathroom-tour-detail'),
    alt: 'Bathroom with a tub and shower curtain, a wood vanity and a mirror, with a bedroom desk seen through the open door',
    chapter: 'Bathroom',
    lead: 'A bathroom',
    accent: 'upstairs.',
    note: 'Upstairs beside the bedrooms, with a tub and shower.',
    focus: [42, 55],
  },
  {
    src: img('bathroom-opposite-20261222'),
    alt: 'The bathroom seen from inside, with the vanity on the left, the tub on the right and a bedroom through the open door',
    chapter: 'Bathroom, looking back',
    lead: 'A few steps',
    accent: 'from bed.',
    note: 'Looking out past the vanity and the tub to a bedroom.',
    focus: [50, 50],
    turn: true,
  },
  {
    src: img('accessible-bathroom-large-shower-tour-detail-20261214'),
    alt: 'Bathroom with a wall-mounted sink, grab bars and a wide curbless shower with a folding seat',
    chapter: 'Accessible bathroom',
    lead: 'A shower',
    accent: 'with no curb.',
    note: 'The accessible homes have a curbless shower, grab bars, a folding seat and a sink you can roll under.',
    focus: [70, 50],
  },
  {
    src: img('accessible-bathroom-large-shower-opposite-20261222'),
    alt: 'The accessible bathroom seen from the shower, with the folding seat, open floor, a wall-mounted sink and a wood door',
    chapter: 'Accessible bathroom, looking back',
    lead: 'Open floor',
    accent: 'to the door.',
    note: 'From the shower: the folding seat, the sink you can roll under and the way out.',
    focus: [50, 50],
    turn: true,
  },
  {
    src: img('private-bedroom-tour-detail-20261214'),
    alt: 'Private bedroom at night with a student studying at a desk by the window, a made single bed, a bookshelf and a wall lamp',
    chapter: 'Bedroom',
    lead: 'A room',
    accent: 'of your own.',
    note: 'A private bedroom, lit warm for an evening of study.',
    focus: [38, 50],
  },
  {
    src: img('private-bedroom-opposite-20261222'),
    alt: 'The bedroom seen from the window side, with the bed, a wall lamp, a bookshelf, a student at the desk and a closed wood door',
    chapter: 'Bedroom, looking back',
    lead: 'A door',
    accent: 'you can close.',
    note: 'The other side of the room: the bed, the bookshelf and the door.',
    focus: [50, 50],
    turn: true,
  },
  {
    src: img('option-one-bedroom-furnished-tour-detail-20261214'),
    alt: 'Cutaway of two stacked one-bedroom flats under a metal roof, each furnished with a bedroom, kitchen and living room',
    chapter: 'Stacked flats',
    lead: 'One above',
    accent: 'the other.',
    note: 'Two one-bedroom flats stacked in a pair, each with its own door and kitchen. Every first-floor flat is built for accessibility.',
    focus: [50, 50],
  },
  {
    src: img('option-one-bedroom-unfurnished-tour-detail-20261214'),
    alt: 'The same two stacked one-bedroom flats, empty',
    chapter: 'Stacked flats, empty',
    lead: 'Each flat,',
    accent: 'its own home.',
    note: 'The same flats unfurnished, the way they are handed over.',
    focus: [50, 50],
  },
  {
    src: img('foodshare-community-kitchen-tour-detail-20261214'),
    alt: 'FoodShare West interior with grocery shelves, a shared table, and a kitchen with a sink, dishwasher, stove, and prep counter',
    chapter: 'FoodShare West',
    lead: 'The pantry',
    accent: 'that stays.',
    note: 'FoodShare West keeps serving the community, with a pantry and a community kitchen.',
    focus: [50, 55],
  },
  {
    src: img('foodshare-community-kitchen-opposite-20261222'),
    alt: 'FoodShare West seen from the kitchen, with a shared table by the windows, full pantry shelves and glass doors open to campus',
    chapter: 'FoodShare West, looking back',
    lead: 'Doors open',
    accent: 'to campus.',
    note: 'From the kitchen: the shared table, the shelves and the way out to the green.',
    focus: [50, 50],
    turn: true,
  },
]

// How much scrolling each scene gets before the next. Opposite views are the same room again, so they take less.
const stretch = scenes.map(scene => (scene.turn ? 0.75 : 1))
const starts = stretch.map((_, i) => stretch.slice(0, i).reduce((sum, part) => sum + part, 0))
const walkLength = starts[starts.length - 1]
/** Progress through the walk (0 to 1) as a scene number with a fraction. */
const sceneAt = (progress: number) => {
  const at = progress * walkLength
  let i = scenes.length - 1
  while (i > 0 && starts[i] > at) i--
  return Math.min(scenes.length - 1, i + (at - starts[i]) / stretch[i])
}

/* ------------------------------------------------------------------ */
/* 1. Walk through Riverknoll (scroll-driven)                          */
/* ------------------------------------------------------------------ */

function ScrollWalk() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const backdrops = useRef<(HTMLImageElement | null)[]>([])
  const pictures = useRef<(HTMLImageElement | null)[]>([])
  const captions = useRef<(HTMLDivElement | null)[]>([])
  const bar = useRef<HTMLDivElement>(null)
  const counter = useRef<HTMLSpanElement>(null)
  const hint = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  // Skipped (Stef, Dec 21) or already scrolled through (Stef, Dec 22): the section is one screen showing the
  // last frame, the page keeps its place, and scrolling either way is plain page scrolling.
  const { folded, foldedRef, fold, unfold, traveling } = usePinnedWalk('campus-tour', section)
  const count = scenes.length

  useEffect(() => {
    let frame = 0
    let lastActive = -1
    const draw = () => {
      frame = 0
      const node = section.current
      const pinned = stage.current
      if (!node || !pinned) return
      const viewport = window.innerHeight
      const rect = node.getBoundingClientRect()
      const travel = Math.max(1, rect.height - viewport)

      // Pin the stage by hand: fixed while the section fills the screen.
      pinned.style.height = `${viewport}px`
      if (foldedRef.current || rect.top > 0) {
        Object.assign(pinned.style, { position: 'absolute', top: '0px', left: '0px', width: '100%' })
      } else if (rect.bottom < viewport) {
        Object.assign(pinned.style, { position: 'absolute', top: `${travel}px`, left: '0px', width: '100%' })
      } else {
        Object.assign(pinned.style, { position: 'fixed', top: '0px', left: `${rect.left}px`, width: `${rect.width}px` })
      }

      // Overall progress through the scenes, 0 to count - 1.
      const raw = foldedRef.current ? count - 1 : sceneAt(clamp(-rect.top / travel))
      const index = Math.min(count - 1, Math.floor(raw))
      const local = raw - index
      // Hold each scene for the first part of its stretch, then move on to the next.
      const dive = index === count - 1 ? 0 : smooth(0.5, 1, local)
      const turning = Boolean(scenes[index + 1]?.turn)

      backdrops.current.forEach((backdrop, i) => {
        if (!backdrop) return
        const opacity = i === index ? 1 : i === index + 1 ? dive : 0
        backdrop.style.opacity = opacity.toFixed(3)
        backdrop.style.visibility = opacity > 0.001 ? 'visible' : 'hidden'
      })

      pictures.current.forEach((picture, i) => {
        if (!picture) return
        // Every picture rests at its full size, so all of it is on screen (Stef, Dec 22).
        let opacity = 0
        let scale = 1
        let blur = 0
        let slide = 0
        let edge = 0
        if (i === index || i === index + 1) {
          const next = i === index + 1
          const presence = next ? dive : 1 - dive
          if (turning && !reduced) {
            // Turn around: both views pass by side by side, blended where they meet, as one sweep of the camera.
            opacity = next && dive < 0.001 ? 0 : 1
            slide = next ? 90 * (1 - dive) : -90 * dive
            edge = 10 * smooth(0, 0.15, Math.min(dive, 1 - dive))
          } else {
            opacity = presence
            scale = reduced ? 1 : next ? 0.94 + 0.06 * dive : 1 + 0.14 * dive * dive
            blur = reduced ? 0 : (1 - presence) * 5
          }
        }
        picture.style.opacity = opacity.toFixed(3)
        picture.style.visibility = opacity > 0.001 ? 'visible' : 'hidden'
        picture.style.transform = `translate(calc(-50% + ${slide.toFixed(2)}%), -50%) scale(${scale.toFixed(4)})`
        picture.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none'
        picture.style.setProperty('--edge', `${edge.toFixed(2)}%`)
      })

      captions.current.forEach((caption, i) => {
        if (!caption) return
        const presence = i === index ? 1 - dive : i === index + 1 ? dive : 0
        const shown = smooth(0.35, 1, presence)
        caption.style.opacity = shown.toFixed(3)
        caption.style.transform = `translateY(${((1 - shown) * (i === index ? -18 : 28)).toFixed(1)}px)`
        caption.style.filter = shown < 0.98 ? `blur(${((1 - shown) * 6).toFixed(2)}px)` : 'none'
        caption.style.visibility = shown > 0.001 ? 'visible' : 'hidden'
      })

      if (bar.current) bar.current.style.transform = `scaleX(${(raw / (count - 1)).toFixed(4)})`
      const current = dive > 0.5 ? index + 1 : index
      if (counter.current) counter.current.textContent = String(current + 1).padStart(2, '0')
      if (hint.current) hint.current.style.opacity = String(1 - smooth(0, 0.25, raw))
      if (current !== lastActive) {
        lastActive = current
        setActive(current)
      }
    }
    const request = () => { if (!frame) frame = requestAnimationFrame(draw) }
    draw()
    // Load every render early so no scene pops in late during a dive.
    scenes.forEach(scene => { const preload = new Image(); preload.src = scene.src })
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
    }
  }, [count, folded, foldedRef, reduced])

  // Skip ends the walk in place on the last scene; the page stays where it is.
  const skip = useCallback(() => {
    if (stage.current) fold('top', stage.current.getBoundingClientRect().top)
  }, [fold])

  const jump = useCallback((i: number, behavior: ScrollBehavior = reduced ? 'instant' : 'smooth') => {
    const node = section.current
    if (!node) return
    traveling.current = true
    const travel = node.offsetHeight - window.innerHeight
    const top = node.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + (starts[i] / walkLength) * travel + 2, behavior })
  }, [reduced, traveling])

  const replay = useCallback(() => { unfold(); jump(0, 'instant') }, [jump, unfold])

  return (
    <section ref={section} aria-label="Walk through Riverknoll" className="relative bg-[#0f0d0b] text-white" style={{ height: folded === null ? `${Math.round(walkLength * 142) + 100}svh` : `${folded}px` }}>
      <style>{walkStyles}</style>
      {/* Tap anywhere on the walk for the next scene; the last tap moves on to the explorer. */}
      <div ref={stage} data-folded={folded === null ? undefined : ''} onClick={event => { if (foldedRef.current) return; if ((event.target as HTMLElement).closest('button')) return; if (active >= count - 1) skip(); else jump(active + 1) }} className={`absolute left-0 top-0 z-30 h-screen w-full overflow-hidden bg-[#0f0d0b] ${folded === null ? 'cursor-pointer' : ''}`}>
        {scenes.map((scene, i) => (
          <img key={scene.src} ref={node => { backdrops.current[i] = node }} src={wash(scene.src)} alt="" aria-hidden className="rk-wash absolute inset-0 h-full w-full object-cover" style={{ opacity: i === 0 ? 1 : 0 }} />
        ))}
        {scenes.map((scene, i) => (
          <img
            key={scene.src}
            ref={node => { pictures.current[i] = node }}
            src={scene.src}
            alt={scene.alt}
            aria-hidden={i !== active}
            loading={i < 2 ? 'eager' : 'lazy'}
            decoding="async"
            className="rk-shot absolute will-change-transform"
            style={{ transformOrigin: `${scene.focus[0]}% ${scene.focus[1]}%`, transform: 'translate(-50%, -50%)', opacity: i === 0 ? 1 : 0, '--ratio': scene.ratio } as CSSProperties}
          />
        ))}

        {/* Shade so the caption reads on any render. */}
        <div className="rk-shade pointer-events-none absolute inset-0" />

        {/* One centered line: title, counter, skip. Nothing wraps, even on a narrow phone. */}
        <div className="pointer-events-none absolute inset-x-0 top-20 flex justify-center px-4 sm:top-[4.75rem]">
          <div className="flex items-center gap-2.5 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em] text-white/90 sm:gap-3.5 sm:rounded-full sm:bg-black/45 sm:py-1.5 sm:pl-5 sm:pr-1.5 sm:text-xs sm:tracking-[0.2em] sm:backdrop-blur">
          <span>Walk through Riverknoll</span>
          {/* Once folded, phones drop the counter to make room for "Watch again". */}
          <span aria-hidden="true" className={`text-white/40 ${folded === null ? '' : 'max-sm:hidden'}`}>·</span>
          <span className={`tabular-nums ${folded === null ? '' : 'max-sm:hidden'}`}><span ref={counter}>01</span> / {String(count).padStart(2, '0')}</span>
          <button type="button" onClick={folded === null ? skip : replay} title={folded === null ? 'Go past the tour' : 'Play the tour from the first picture'} className="no-min-size pointer-events-auto ml-1 rounded-full border border-white/35 bg-black/30 px-2.5 py-1 text-[11px] font-semibold normal-case tracking-normal text-white backdrop-blur transition-colors hover:bg-black/50 sm:px-3 sm:text-xs">
            {folded === null ? <>Skip<span className="max-sm:sr-only"> the walk</span></> : <>Watch<span className="max-sm:sr-only"> the tour</span> again</>}
          </button>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 px-5 pb-10 sm:px-10 sm:pb-14">
          <div className="relative min-h-[9.5rem] max-w-2xl sm:min-h-[11rem]">
            {scenes.map((scene, i) => (
              <div key={scene.src} ref={node => { captions.current[i] = node }} className="absolute inset-x-0 bottom-0 will-change-transform" style={{ opacity: i === 0 ? 1 : 0 }} aria-hidden={i !== active}>
                <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f2a36b] sm:text-xs">{String(i + 1).padStart(2, '0')} · {scene.chapter}</div>
                <h3 className="font-semibold tracking-tight text-white" style={{ fontSize: 'clamp(2rem, 5.2vw, 4rem)', lineHeight: 1.05, color: '#fff' }}>
                  {scene.lead} <em className="font-normal italic text-white/90" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{scene.accent}</em>
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-6 text-white/80 sm:text-base sm:leading-7">{scene.note}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 h-px w-full max-w-2xl bg-white/20">
            <div ref={bar} className="h-px origin-left bg-[#f2a36b]" style={{ transform: 'scaleX(0)' }} />
          </div>
        </div>

        {folded === null && <nav aria-label="Scenes" className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col gap-2.5 sm:flex">
          {scenes.map((scene, i) => (
            <button
              key={scene.src}
              type="button"
              onClick={() => jump(i)}
              aria-label={`Go to ${scene.chapter}`}
              title={scene.chapter}
              aria-current={i === active ? 'step' : undefined}
              className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-[#f2a36b]' : 'w-2 bg-white/45 hover:bg-white/80'}`}
            />
          ))}
        </nav>}

        <div ref={hint} className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/70">Scroll or tap</div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* 2. Open up a home (tap to dive in, back to pull out)                */
/* ------------------------------------------------------------------ */

type Room = { id: string; label: string; furnished: string; unfurnished?: string; alt: string }
type Spot = { label: string; x: number; y: number; room?: string; layout?: string; note?: string }
type Layout = {
  id: string
  name: string
  tag: string
  summary: string
  furnished: string
  unfurnished: string
  alt: string
  spots: Spot[]
  rooms: Room[]
}

const rooms: Record<string, Room> = {
  kitchen: { id: 'kitchen', label: 'Kitchen and living', furnished: img('townhouse-kitchen-living-furnished-tour-20261214'), unfurnished: img('townhouse-kitchen-living-unfurnished-tour-20261214'), alt: 'Townhouse living room beside a dark walnut kitchen with a built-in dishwasher' },
  accessibleKitchen: { id: 'accessibleKitchen', label: 'Kitchen and living', furnished: img('accessible-furnished-interior-tour-detail-20261214'), alt: 'Open kitchen and living room with a roll-under counter section and a sofa' },
  bedroom: { id: 'bedroom', label: 'Bedroom', furnished: img('private-bedroom-tour-detail-20261214'), alt: 'Private bedroom with a desk by the window, a single bed and a bookshelf' },
  bathroom: { id: 'bathroom', label: 'Bathroom', furnished: img('bathroom-tour-detail'), alt: 'Bathroom with a tub and shower curtain, a wood vanity and a mirror' },
  accessibleBathroom: { id: 'accessibleBathroom', label: 'Accessible bathroom', furnished: img('accessible-bathroom-large-shower-tour-detail-20261214'), alt: 'Bathroom with a wall-mounted sink and a wide curbless shower with grab bars and a folding seat' },
  door: { id: 'door', label: 'Front door', furnished: img('accessible-front-door-tour-detail-20261214'), alt: 'Step-free dark front door under a small metal awning on an orange townhouse' },
}

const layouts: Layout[] = [
  {
    id: 'townhouse',
    name: 'Attached townhouse',
    tag: 'Two private bedrooms',
    summary: 'Homes in a row share their side walls. Each has its own front door and stair, a kitchen and living room below, and two bedrooms and a bathroom above.',
    furnished: img('townhouse-cutaway-furnished-tour-20261214'),
    unfurnished: img('townhouse-cutaway-unfurnished-tour-20261214'),
    alt: 'Section through attached townhouses with separate stairs beside their shared walls and two private bedrooms in the central unit',
    spots: [
      { label: 'Bedroom', x: 29, y: 36, room: 'bedroom' },
      { label: 'Bathroom', x: 49, y: 31, room: 'bathroom' },
      { label: 'Bedroom', x: 69, y: 36, room: 'bedroom' },
      { label: 'Kitchen', x: 58, y: 62, room: 'kitchen' },
      { label: 'Living room', x: 67, y: 81, room: 'kitchen' },
      { label: 'Front door', x: 25, y: 80, room: 'door' },
      { label: 'Shared wall', x: 79, y: 52, note: 'The wall between two homes. Shared walls are built for fire safety.' },
    ],
    rooms: [rooms.kitchen, rooms.bedroom, rooms.bathroom, rooms.door],
  },
  {
    id: 'flats',
    name: 'Stacked one-bedroom flats',
    tag: 'One bedroom each',
    summary: 'Two flats, one above the other, each with its own entrance and electric kitchen. Every first-floor flat is built for accessibility. An indoor stair leads to the upper flat.',
    furnished: img('option-one-bedroom-furnished-tour-detail-20261214'),
    unfurnished: img('option-one-bedroom-unfurnished-tour-detail-20261214'),
    alt: 'Cutaway of two stacked one-bedroom flats with separate entrances, electric kitchens, and an indoor stair to the upper flat',
    spots: [
      { label: 'Bedroom', x: 19, y: 33, room: 'bedroom' },
      { label: 'Bathroom', x: 37, y: 28, room: 'bathroom' },
      { label: 'Kitchen', x: 40, y: 64, room: 'accessibleKitchen' },
      { label: 'Living room', x: 18, y: 66, room: 'accessibleKitchen' },
      { label: 'Bedroom', x: 59, y: 67, room: 'bedroom' },
      { label: 'Front door', x: 11, y: 80, room: 'door' },
      { label: 'Stair to the upper flat', x: 83, y: 58, note: 'The upper flat has its own entrance and an indoor stair.' },
    ],
    rooms: [rooms.accessibleKitchen, rooms.bedroom, rooms.bathroom, rooms.accessibleBathroom, rooms.door],
  },
]

// The order the tour visits each home's rooms, as marker positions: in the front door, then through the rooms.
const routes: Record<string, number[]> = { townhouse: [5, 4, 3, 1, 0], flats: [5, 3, 2, 4, 1] }
const routeSpots = (layout: Layout) => (routes[layout.id] ?? []).map(i => layout.spots[i]).filter(Boolean)
/** Rooms in walking order, then any the route does not pass. */
function tourRooms(layout: Layout) {
  const seen: string[] = []
  routeSpots(layout).forEach(spot => { if (spot.room && !seen.includes(spot.room)) seen.push(spot.room) })
  layout.rooms.forEach(room => { if (!seen.includes(room.id)) seen.push(room.id) })
  return seen
}
const TOUR_MS = 3400

const site: { src: string; alt: string; spots: Spot[] } = {
  src: img('courtyard-site-plan-tour-20261214'),
  alt: 'Oblique golden-hour view of proposed Riverknoll rowhomes, the Red Barn, Kimball Drive, parking and surrounding RIT campus',
  spots: [
    { label: 'Townhome rows', x: 47, y: 71, layout: 'townhouse' },
    { label: 'Stacked flats', x: 26, y: 50, layout: 'flats' },
  ],
}

type View =
  | { level: 'site' }
  | { level: 'home'; layout: string }
  | { level: 'room'; layout: string; room: string }

type Motion = 'dive' | 'pull' | 'slide' | 'slideback' | 'fade'
type Shot = { key: string; src: string; alt: string; fit: 'cover' | 'contain'; origin: string; pop?: boolean }
type Show = 'furnished' | 'unfurnished' | 'compare'

/** The site's existing small copy of a render, used for the room cards. */
const thumb = (src: string) => src.replace(/\.webp$/, '-small.webp')
/** Room numbers follow the room order of each home: 01, 02, ... */
const numberOf = (layout: Layout, id: string) => String(layout.rooms.findIndex(candidate => candidate.id === id) + 1).padStart(2, '0')
/** A room opens as a card inset over a blurred copy of its cutaway. */
const popBox = 'inset-[5%] h-[90%] w-[90%] rounded-xl'

function roomShot(room: Room, furnished: boolean, origin: string): Shot {
  const bare = !furnished && room.unfurnished
  return { key: `${room.id}-${bare ? 'u' : 'f'}`, src: bare ? room.unfurnished! : room.furnished, alt: room.alt, fit: 'cover', origin, pop: true }
}

function Explorer() {
  const [view, setView] = useState<View>({ level: 'site' })
  const [furnished, setFurnished] = useState(true)
  const [compareOn, setCompareOn] = useState(false)
  const [split, setSplit] = useState(50)
  const [note, setNote] = useState<string | null>(null)
  const [previous, setPrevious] = useState<{ shot: Shot; motion: Motion } | null>(null)
  const [motion, setMotion] = useState<Motion>('fade')
  const [origin, setOrigin] = useState('50% 50%')
  const reduced = useReducedMotion()
  const timer = useRef<number>(0)

  const layout = view.level === 'site' ? null : layouts.find(candidate => candidate.id === view.layout) ?? layouts[0]
  const room = view.level === 'room' && layout ? layout.rooms.find(candidate => candidate.id === view.room) ?? layout.rooms[0] : null

  // Compare works where both pictures exist: the two cutaways and the townhouse kitchen.
  const pair = view.level === 'home' && layout
    ? { furnished: layout.furnished, unfurnished: layout.unfurnished, fit: 'contain' as const, alt: layout.alt }
    : room?.unfurnished ? { furnished: room.furnished, unfurnished: room.unfurnished, fit: 'cover' as const, alt: room.alt } : null
  const compare = compareOn && !!pair
  const show: Show = compare ? 'compare' : furnished ? 'furnished' : 'unfurnished'

  const shot: Shot = compare && pair
    ? { key: `${view.level}-${room?.id ?? layout?.id}-cmp`, src: pair.unfurnished, alt: `${pair.alt}, unfurnished`, fit: pair.fit, origin, pop: !!room }
    : view.level === 'site'
    ? { key: 'site', src: site.src, alt: site.alt, fit: 'cover', origin }
    : view.level === 'home' && layout
      ? { key: `${layout.id}-${furnished}`, src: furnished ? layout.furnished : layout.unfurnished, alt: layout.alt, fit: 'contain', origin }
      : roomShot(room ?? layouts[0].rooms[0], furnished, origin)

  const current = useRef(shot)
  current.current = shot

  const go = useCallback((next: View, how: Motion, at?: { x: number; y: number }) => {
    const point = at ? `${at.x}% ${at.y}%` : '50% 50%'
    setPrevious({ shot: { ...current.current, origin: point }, motion: how })
    setOrigin(point)
    setMotion(how)
    setNote(null)
    setView(next)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setPrevious(null), 1000)
  }, [])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  // Guided tour: plays through the rooms in walking order, then returns to the cutaway.
  const [touring, setTouring] = useState(false)
  const tourTimer = useRef(0)
  const tourIndex = useRef(0)
  const viewRef = useRef(view)
  viewRef.current = view
  const stopTour = useCallback(() => { window.clearTimeout(tourTimer.current); setTouring(false) }, [])
  const tourStep = useCallback(() => {
    const now = viewRef.current
    if (now.level === 'site') { setTouring(false); return }
    const home = layouts.find(candidate => candidate.id === now.layout) ?? layouts[0]
    const list = tourRooms(home)
    if (tourIndex.current >= list.length) {
      setTouring(false)
      go({ level: 'home', layout: home.id }, 'pull', now.level === 'room' ? home.spots.find(spot => spot.room === now.room) : undefined)
      return
    }
    const id = list[tourIndex.current++]
    const how: Motion = now.level === 'room' ? 'slide' : 'dive'
    go({ level: 'room', layout: home.id, room: id }, how, how === 'dive' ? home.spots.find(spot => spot.room === id) : undefined)
    tourTimer.current = window.setTimeout(tourStep, TOUR_MS)
  }, [go])
  const startTour = () => {
    if (view.level === 'site') return
    setCompareOn(false)
    tourIndex.current = 0
    setTouring(true)
    tourStep()
  }
  useEffect(() => () => window.clearTimeout(tourTimer.current), [])
  useEffect(() => {
    if (!touring) return
    const onKey = (event: KeyboardEvent) => { if (event.key !== 'Tab') stopTour() }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [touring, stopTour])

  const back = () => {
    if (view.level === 'room') {
      const spot = layout?.spots.find(candidate => candidate.room === view.room)
      go({ level: 'home', layout: view.layout }, 'pull', spot)
    } else if (view.level === 'home') {
      const spot = site.spots.find(candidate => candidate.layout === view.layout)
      go({ level: 'site' }, 'pull', spot)
    }
  }

  const step = (direction: number) => {
    if (view.level !== 'room' || !layout) return
    const ids = layout.rooms.map(candidate => candidate.id)
    const at = ids.indexOf(view.room)
    const next = ids[(at + direction + ids.length) % ids.length]
    go({ level: 'room', layout: layout.id, room: next }, direction > 0 ? 'slide' : 'slideback')
  }
  const touch = useRef<{ x: number; y: number } | null>(null)
  const onTouchStart = (event: ReactTouchEvent) => { touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY } }
  const onTouchEnd = (event: ReactTouchEvent) => {
    const start = touch.current
    touch.current = null
    if (!start) return
    const dx = event.changedTouches[0].clientX - start.x
    const dy = event.changedTouches[0].clientY - start.y
    if (compare) return
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1)
  }

  const pick = (next: Show) => {
    if (next === show) return
    go(view, 'fade')
    setCompareOn(next === 'compare')
    if (next !== 'compare') setFurnished(next === 'furnished')
    setSplit(50)
  }
  const dragging = useRef(false)
  const slideTo = (event: ReactPointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    setSplit(Math.min(100, Math.max(0, ((event.clientX - box.left) / box.width) * 100)))
  }

  useEffect(() => {
    if (view.level !== 'room') return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') back() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const tabs = [{ id: 'site', label: 'Site' }, ...layouts.map(candidate => ({ id: candidate.id, label: candidate.id === 'townhouse' ? 'Townhouse' : 'Flats' }))]
  const here = view.level === 'site' ? 'site' : view.layout
  const openTab = (id: string) => {
    if (id === 'site') { if (view.level !== 'site') go({ level: 'site' }, 'pull', site.spots.find(spot => spot.layout === layout?.id)); return }
    if (view.level === 'site') { go({ level: 'home', layout: id }, 'dive', site.spots.find(spot => spot.layout === id)); return }
    if (id === view.layout) { if (view.level === 'room') back(); return }
    const order = layouts.map(candidate => candidate.id)
    go({ level: 'home', layout: id }, order.indexOf(id) < order.indexOf(view.layout) ? 'slideback' : 'slide')
  }

  const cards = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const card = cards.current?.querySelector<HTMLElement>('[aria-pressed="true"]')
    card?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced ? 'auto' : 'smooth' })
  }, [room?.id, reduced])

  const leaving = previous ? `rk-out-${reduced ? 'fade' : previous.motion}` : ''
  const entering = `rk-in-${reduced ? 'fade' : motion}`
  const spots = view.level === 'site' ? site.spots : view.level === 'home' && layout ? layout.spots : []


  return (
    <section id="riverknoll-explore" aria-labelledby="riverknoll-explorer" onPointerDownCapture={event => { if (touring && !(event.target as HTMLElement).closest('[data-tour]')) stopTour() }} className="bg-[#0f0d0b] px-4 pb-12 pt-12 text-white sm:px-8 sm:pb-16 sm:pt-16">
      <style>{explorerKeyframes}</style>
      <div className="mx-auto max-w-6xl">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f2a36b] sm:text-xs">Explore</div>
            <h2 id="riverknoll-explorer" className="mt-2 font-semibold tracking-tight text-white" style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)', lineHeight: 1.1, color: '#fff' }}>
              Open up <em className="font-normal italic text-white/90" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>a home.</em>
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/70 sm:text-base">Pick a place above, tap a home to look inside, then tap a numbered room to open it, or play the tour.</p>
          </div>
          {view.level !== 'site' && (
            <div role="group" aria-label="Show furniture" className="flex rounded-full border border-white/20 p-1 text-xs font-semibold sm:text-sm">
              {(['furnished', 'unfurnished', ...(pair ? ['compare'] : [])] as Show[]).map(value => (
                <button key={value} type="button" aria-pressed={show === value} onClick={() => pick(value)} className={`rounded-full px-3 py-1.5 capitalize transition ${show === value ? 'bg-white text-[#1f1b16]' : 'text-white/75 hover:text-white'}`}>
                  {value}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_18rem]">
          <div className="min-w-0">
          <div role="group" aria-label="Choose a place" className="mb-3 flex w-max max-w-full gap-1 overflow-x-auto rounded-full border border-white/15 bg-white/[0.04] p-1 [scrollbar-width:none]">
            {tabs.map(tab => (
              <button key={tab.id} type="button" aria-pressed={here === tab.id} onClick={() => openTab(tab.id)} className={`min-h-9 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm ${here === tab.id ? 'bg-white text-[#1f1b16]' : 'text-white/75 hover:text-white'}`}>
                {tab.label}
              </button>
            ))}
          </div>
          <div className="relative isolate aspect-[3/2] touch-pan-y overflow-hidden rounded-2xl bg-[#17130f] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
            {room && layout && (
              <img key={`backdrop-${layout.id}`} src={layout.furnished} alt="" aria-hidden className="rk-in-fade absolute inset-0 -z-10 h-full w-full scale-110 object-cover blur-[14px] brightness-50" />
            )}
            {previous && (
              <img key={`out-${previous.shot.key}`} src={previous.shot.src} alt="" aria-hidden className={`absolute ${previous.shot.pop ? popBox : 'inset-0 h-full w-full'} ${previous.shot.fit === 'cover' ? 'object-cover' : 'object-contain'} ${leaving}`} style={{ transformOrigin: previous.shot.origin }} />
            )}
            <img key={`in-${shot.key}`} src={shot.src} alt={shot.alt} className={`absolute ${shot.pop ? `${popBox} shadow-[0_18px_40px_-10px_rgba(0,0,0,0.75)]` : 'inset-0 h-full w-full'} ${shot.fit === 'cover' ? 'object-cover' : 'object-contain'} ${entering}`} style={{ transformOrigin: origin } as CSSProperties} />

            {compare && pair && (
              <>
                <div className={`pointer-events-none absolute z-[1] overflow-hidden ${room ? popBox : 'inset-0'}`}>
                  <img src={pair.furnished} alt="" aria-hidden className={`absolute inset-0 h-full w-full ${pair.fit === 'cover' ? 'object-cover' : 'object-contain'}`} style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }} />
                  <span className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_8px_rgba(0,0,0,0.5)]" style={{ left: `${split}%` }}>
                    <span className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-lg" />
                  </span>
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-semibold">Furnished</span>
                  <span className={`absolute ${room ? 'right-12' : 'right-2.5'} top-2.5 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-semibold`}>Unfurnished</span>
                </div>
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Compare furnished and unfurnished"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(split)}
                  className={`absolute z-[1] ${room ? popBox : 'inset-0'} cursor-ew-resize touch-pan-y focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#f2a36b]`}
                  onPointerDown={event => { dragging.current = true; event.currentTarget.setPointerCapture(event.pointerId); slideTo(event) }}
                  onPointerMove={event => { if (dragging.current) slideTo(event) }}
                  onPointerUp={() => { dragging.current = false }}
                  onPointerCancel={() => { dragging.current = false }}
                  onKeyDown={event => {
                    if (event.key === 'ArrowLeft') { setSplit(value => Math.max(0, value - 5)); event.preventDefault() }
                    if (event.key === 'ArrowRight') { setSplit(value => Math.min(100, value + 5)); event.preventDefault() }
                  }}
                />
              </>
            )}

            {room && layout && (
              <>
                <button type="button" onClick={back} aria-label={`Close ${room.label}`} className="absolute right-[calc(5%+6px)] top-[calc(5%+6px)] z-[3] flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-xl leading-none text-white backdrop-blur hover:bg-black/80">×</button>
                {!compare && (
                  <div className="rk-spot pointer-events-none absolute bottom-[5%] left-[5%] right-[5%] z-[2] rounded-b-xl bg-gradient-to-t from-black/70 to-transparent px-3 pb-2.5 pt-6 text-sm font-semibold">
                    <span className="mr-1.5 tabular-nums text-[#f2a36b]">{numberOf(layout, room.id)}</span>{room.label}
                  </div>
                )}
              </>
            )}


            {touring && room && <div key={`bar-${room.id}`} className="rk-tourbar pointer-events-none absolute bottom-[calc(5%+4px)] left-[calc(5%+12px)] right-[calc(5%+12px)] z-[3] h-[3px] overflow-hidden rounded bg-white/25" />}

            {spots.map(spot => {
              const { layout: toLayout, room: toRoom } = spot
              const open = toLayout
                ? () => go({ level: 'home', layout: toLayout }, 'dive', spot)
                : toRoom && layout
                  ? () => go({ level: 'room', layout: layout.id, room: toRoom }, 'dive', spot)
                  : () => setNote(spot.note ?? null)
              return (
                <button
                  key={`${view.level}-${spot.label}-${spot.x}`}
                  type="button"
                  onClick={open}
                  className="rk-spot group absolute z-[2] -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                >
                  {toRoom && layout ? (
                    <span className="relative flex h-6 min-w-6 items-center justify-center rounded-full border-[1.5px] border-white bg-[#14100c]/85 px-1 text-[11px] font-bold tabular-nums shadow transition group-hover:bg-[#b8500c] group-focus-visible:bg-[#b8500c]">
                      <span className="absolute inset-0 animate-ping rounded-full bg-[#f2a36b]/40 motion-reduce:hidden" />
                      <span className="relative">{numberOf(layout, toRoom)}</span>
                    </span>
                  ) : (
                    <span className="relative flex h-4 w-4 items-center justify-center">
                      <span className="absolute inset-0 animate-ping rounded-full bg-[#f2a36b]/70 motion-reduce:hidden" />
                      <span className="relative h-3 w-3 rounded-full border-2 border-white bg-[#b8500c] shadow" />
                    </span>
                  )}
                  <span className={`pointer-events-none absolute left-1/2 ${toRoom ? 'top-7' : 'top-5'} -translate-x-1/2 whitespace-nowrap rounded-full bg-black/65 px-2 py-0.5 text-[10px] font-semibold text-white opacity-90 backdrop-blur transition group-hover:bg-[#b8500c] group-focus-visible:bg-[#b8500c] sm:text-xs`}>{spot.label}</span>
                </button>
              )
            })}


            {note && (
              <div role="status" className="absolute z-[3] bottom-3 right-3 max-w-[16rem] rounded-xl bg-black/70 p-3 text-xs leading-5 text-white/90 backdrop-blur sm:bottom-4 sm:right-4 sm:text-sm">
                {note}
                <button type="button" onClick={() => setNote(null)} className="ml-2 text-white/60 hover:text-white" aria-label="Close note">×</button>
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3 pt-3 empty:hidden">
              {view.level !== 'site' && (
              <button type="button" onClick={back} className="min-h-9 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#1f1b16] shadow hover:bg-white sm:text-sm">
                ← {view.level === 'room' ? 'Back to the cutaway' : 'Back to the site'}
              </button>
            )}
          </div>
          </div>

          <aside className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            {view.level === 'site' ? (
              <>
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">Riverknoll Renewal</div>
                <h3 className="mt-2 font-semibold text-white" style={{ fontSize: '1.25rem', lineHeight: 1.3, color: '#fff' }}>Pick a home</h3>
                <ul className="mt-3 space-y-2">
                  {layouts.map(candidate => (
                    <li key={candidate.id}>
                      <button type="button" onClick={() => go({ level: 'home', layout: candidate.id }, 'dive', site.spots.find(spot => spot.layout === candidate.id))} className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 px-3 py-2.5 text-left text-sm transition hover:border-[#f2a36b]">
                        <span className="flex items-center gap-3"><img src={thumb(candidate.furnished)} alt="" aria-hidden className="h-12 w-16 flex-none rounded-lg object-cover" /><span><span className="block font-semibold">{candidate.name}</span><span className="block text-xs text-white/60">{candidate.tag}</span></span></span>
                        <span aria-hidden className="text-[#f2a36b]">→</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </>
            ) : layout && (
              <>
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/60">{layout.tag}</div>
                <h3 className="mt-2 font-semibold text-white" style={{ fontSize: '1.25rem', lineHeight: 1.3, color: '#fff' }}>{room ? room.label : layout.name}</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">{room ? room.alt + '.' : layout.summary}</p>
                <button type="button" data-tour aria-pressed={touring} onClick={() => (touring ? stopTour() : startTour())} className={`mt-4 flex min-h-11 items-center gap-2 rounded-full px-4 py-2 text-sm font-bold text-[#1f1b16] transition ${touring ? 'bg-white' : 'bg-[#f2a36b] hover:bg-[#f5b584]'}`}>
                  {touring ? '■ Stop the tour' : '▶ Play the tour'}
                </button>
                <div ref={cards} role="group" aria-label="Rooms" className="-mx-5 mt-4 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:grid lg:grid-cols-2 lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
                  {layout.rooms.map(candidate => (
                    <button
                      key={candidate.id}
                      type="button"
                      aria-pressed={room?.id === candidate.id}
                      onClick={() => {
                        if (room?.id === candidate.id) return
                        const spot = layout.spots.find(s => s.room === candidate.id)
                        const order = layout.rooms.map(r => r.id)
                        go({ level: 'room', layout: layout.id, room: candidate.id }, room ? (order.indexOf(candidate.id) < order.indexOf(room.id) ? 'slideback' : 'slide') : 'dive', spot)
                      }}
                      className={`w-32 flex-none snap-start overflow-hidden rounded-xl border bg-white/[0.03] text-left transition lg:w-auto ${room?.id === candidate.id ? 'border-[#f2a36b] ring-1 ring-[#f2a36b]' : 'border-white/15 hover:border-white/50'}`}
                    >
                      <img src={thumb(candidate.furnished)} alt="" aria-hidden loading="lazy" className="block aspect-[4/3] w-full object-cover" />
                      <span className={`block px-2.5 py-2 text-xs font-semibold ${room?.id === candidate.id ? 'text-[#f2a36b]' : 'text-white/85'}`}><span className="mr-1 tabular-nums text-[#f2a36b]">{numberOf(layout, candidate.id)}</span>{candidate.label}</span>
                    </button>
                  ))}
                </div>
                {compare
                  ? <p className="mt-3 text-xs text-white/50">Drag across the picture to compare.</p>
                  : room && <p className="mt-3 text-xs text-white/50">Swipe the picture for the next room, or scroll the cards.</p>}
              </>
            )}
          </aside>
        </div>
        <p className="mt-3 text-xs leading-5 text-white/50">AI-generated concept illustrations.</p>
      </div>
    </section>
  )
}

const explorerKeyframes = `
.rk-tourbar::after { content: ''; position: absolute; inset: 0; background: #f2a36b; transform-origin: left; animation: rk-fill ${TOUR_MS}ms linear both }
@keyframes rk-fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }
@keyframes rk-in-dive { from { opacity: 0; transform: scale(1.35); filter: blur(10px) } to { opacity: 1; transform: none; filter: none } }
@keyframes rk-out-dive { from { opacity: 1; transform: none; filter: none } to { opacity: 0; transform: scale(2.8); filter: blur(8px) } }
@keyframes rk-in-pull { from { opacity: 0; transform: scale(2.4); filter: blur(8px) } to { opacity: 1; transform: none; filter: none } }
@keyframes rk-out-pull { from { opacity: 1; transform: none; filter: none } to { opacity: 0; transform: scale(0.82); filter: blur(6px) } }
@keyframes rk-in-slide { from { opacity: 0; transform: translateX(14%) scale(1.04) } to { opacity: 1; transform: none } }
@keyframes rk-out-slide { from { opacity: 1; transform: none } to { opacity: 0; transform: translateX(-14%) scale(0.96) } }
@keyframes rk-in-fade { from { opacity: 0 } to { opacity: 1 } }
@keyframes rk-out-fade { from { opacity: 1 } to { opacity: 0 } }
.rk-in-dive { animation: rk-in-dive 900ms cubic-bezier(.2,.7,.1,1) both }
.rk-out-dive { animation: rk-out-dive 750ms cubic-bezier(.55,0,.8,.3) both }
.rk-in-pull { animation: rk-in-pull 850ms cubic-bezier(.2,.7,.1,1) both }
.rk-out-pull { animation: rk-out-pull 700ms ease-in both }
.rk-in-slide { animation: rk-in-slide 700ms cubic-bezier(.2,.7,.1,1) both }
.rk-out-slide { animation: rk-out-slide 600ms ease-in both }
.rk-in-fade { animation: rk-in-fade 500ms ease-out both }
@keyframes rk-in-slideback { from { opacity: 0; transform: translateX(-14%) scale(1.04) } to { opacity: 1; transform: none } }
@keyframes rk-out-slideback { from { opacity: 1; transform: none } to { opacity: 0; transform: translateX(14%) scale(0.96) } }
.rk-in-slideback { animation: rk-in-slideback 700ms cubic-bezier(.2,.7,.1,1) both }
.rk-out-slideback { animation: rk-out-slideback 600ms ease-in both }
.rk-out-fade { animation: rk-out-fade 500ms ease-out both }
.rk-spot { animation: rk-in-fade 500ms 450ms ease-out both }
`

const walkStyles = `
/* The site's phone rule (img { height: auto }) sits outside Tailwind's layers and beats h-full; put the heights back here. */
[data-rk] img.h-full { height: 100% }
[data-rk] img.h-12 { height: 3rem }
[data-rk] img.h-\\[90\\%\\] { height: 90% }
/* Every screen shows the whole render over a soft wash of itself, so nothing is cut off (Stef, Dec 22).
   --bar is the page's own bar across the top, which the picture sits below. */
.rk-wash { transform: scale(1.2); filter: brightness(.55) saturate(1.1) }
.rk-shot {
  --bar: 57px;
  left: 50%;
  top: calc(50% + var(--bar) / 2);
  width: min(100%, calc((100vh - var(--bar)) * var(--ratio, 1.5)));
  max-width: none;
  height: auto;
  aspect-ratio: var(--ratio, 1.5);
  -webkit-mask-image: linear-gradient(to right, transparent, #000 max(var(--edge, 0%), var(--rest, 1.2%)), #000 calc(100% - max(var(--edge, 0%), var(--rest, 1.2%))), transparent);
  mask-image: linear-gradient(to right, transparent, #000 max(var(--edge, 0%), var(--rest, 1.2%)), #000 calc(100% - max(var(--edge, 0%), var(--rest, 1.2%))), transparent);
}
.rk-shade { background: radial-gradient(75% 85% at 0% 100%, rgba(10,8,6,.9) 0%, rgba(10,8,6,.58) 40%, rgba(10,8,6,0) 72%), linear-gradient(to bottom, rgba(10,8,6,.55) 0%, rgba(10,8,6,0) 20%) }
@media (max-aspect-ratio: 1/1) {
  .rk-shot { --rest: 0%; top: 40% }
  .rk-shade { background: linear-gradient(to top, rgba(10,8,6,.8) 0%, rgba(10,8,6,.4) 24%, rgba(10,8,6,0) 46%), linear-gradient(to bottom, rgba(10,8,6,.5) 0%, rgba(10,8,6,0) 18%) }
}
`

/** The scroll walk, shown near the top of the page. */
export function RiverknollWalkthrough() {
  return (
    <div data-rk className="relative bg-[#0f0d0b]">
      <ScrollWalk />
    </div>
  )
}

/**
 * "Open up a home", shown at the end of the story (Stef, Dec 18).
 * Paused (Stef, Dec 21): hidden from the main preview so the rest of the page can be reviewed
 * without it. It still shows when the address ends in ?home=1, so work on it can go on there.
 */
export function RiverknollExplorer() {
  const [show, setShow] = useState(false)
  useEffect(() => { setShow(new URLSearchParams(window.location.search).get('home') === '1') }, [])
  if (!show) return null
  return (
    <div data-rk className="relative bg-[#0f0d0b]">
      <style>{walkStyles}</style>
      <Explorer />
    </div>
  )
}
