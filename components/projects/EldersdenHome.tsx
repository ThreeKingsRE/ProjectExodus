// EldersDEN in the Riverknoll Renewal layout (Stef, Dec 22). EldersDEN has no renders yet, so the cover
// is a line drawing traced from the front elevation in the CAD drawings (title block left out), and the
// tour's place on the page holds a floor-by-floor walk through the home, from the saved story.

import { ArrowRight } from 'lucide-react'
import { EldersdenDrawings } from './EldersdenDrawings'

const LINE = '#eef3f6'
const PAPER = '#22323c'
const GRID = 'rgba(238,243,246,0.07)'

/** One window: a frame with its panes. */
function Window({ x, y, w, h, cols = 2, rows = 2 }: { x: number; y: number; w: number; h: number; cols?: number; rows?: number }) {
  return <g>
    <rect x={x} y={y} width={w} height={h} />
    {Array.from({ length: cols - 1 }, (_, i) => <line key={`c${i}`} x1={x + (w / cols) * (i + 1)} y1={y} x2={x + (w / cols) * (i + 1)} y2={y + h} />)}
    {Array.from({ length: rows - 1 }, (_, i) => <line key={`r${i}`} x1={x} y1={y + (h / rows) * (i + 1)} x2={x + w} y2={y + (h / rows) * (i + 1)} />)}
  </g>
}

/** The front of the home, as drawn: three stories under a gable roof. */
export function EldersdenHomeSketch({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 600 400" role="img" aria-label="Line drawing of the EldersDEN home's front: three stories under a gable roof, with a wide window and a glass door on the ground floor" className={`block h-auto w-full ${className}`}>
    <defs>
      <pattern id="eldersden-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke={GRID} strokeWidth="1" /></pattern>
    </defs>
    <rect width="600" height="400" fill={PAPER} />
    <rect width="600" height="400" fill="url(#eldersden-grid)" />
    <g fill="none" stroke={LINE} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
      {/* Ground line */}
      <line x1="120" y1="362" x2="488" y2="362" />
      {/* Walls */}
      <rect x="196" y="140" width="208" height="222" />
      {/* Roof, eaves past the walls, with the truss at the ridge */}
      <path d="M180 142 L300 64 L420 142" />
      <path d="M186 146 L300 72 L414 146" strokeWidth="1.4" />
      <line x1="180" y1="142" x2="420" y2="142" strokeWidth="1.4" />
      <path d="M300 72 L300 92 M288 84 L300 92 L312 84" strokeWidth="1.4" />
      {/* Third floor: narrow, wide, narrow */}
      <Window x={218} y={166} w={14} h={30} cols={1} rows={3} />
      <Window x={268} y={168} w={64} h={22} cols={3} rows={2} />
      <Window x={368} y={166} w={14} h={30} cols={1} rows={3} />
      {/* Second floor */}
      <Window x={218} y={226} w={14} h={48} cols={1} rows={5} />
      <Window x={284} y={232} w={30} h={24} />
      <Window x={358} y={232} w={30} h={30} />
      {/* Ground floor: the wide window and the glass door */}
      <Window x={236} y={312} w={74} h={38} cols={4} rows={3} />
      <rect x="344" y="300" width="36" height="62" />
      <Window x={348} y={304} w={28} h={54} cols={3} rows={5} />
      <circle cx="350" cy="334" r="1.6" fill={LINE} stroke="none" />
    </g>
    <text x="300" y="386" textAnchor="middle" fill={LINE} opacity="0.6" fontSize="11" fontWeight="600" letterSpacing="2.4">THE FRONT · 3 STORIES · 25.5 FT WIDE</text>
  </svg>
}

/** The three floors, top to bottom, in the same type as the Riverknoll tour: a numbered label, a lead with an italic ending, a note. */
const FLOORS = [
  {
    level: 'Third floor',
    lead: 'A suite for',
    accent: 'your caregiver.',
    note: 'The person who looks after you lives right upstairs, in a private suite of their own. It’s part of your lease, so they never pay rent for it.',
  },
  {
    level: 'Second floor',
    lead: 'Your own room,',
    accent: 'your own bath.',
    note: 'Each of you gets a bedroom and a bath with a roll-in shower from day one. The base design has two of you, with room for a third or fourth if that’s what you want.',
  },
  {
    level: 'Ground floor',
    lead: 'A kitchen and living room',
    accent: 'to share.',
    note: 'Where you cook, eat and spend the day together. I’m still checking two things here: a step-free way in, and the elevator stopping on this floor. Tell me what else it needs.',
  },
]

const FACTS = [
  ['Size', 'About 2,869 sq ft, 25.5 by 37.5 ft'],
  ['Getting around', '2 flights of stairs and a small 2-person elevator'],
  ['Baths', '4 toilets and 3 showers'],
  ['Doors', '3 doors to the outside'],
  ['Walls', 'System 3E perlite block, with wood frame priced side by side'],
  ['Heat', 'Ductless wall-mounted heat pumps, no ducts'],
]

const EYEBROW = 'text-[11px] font-semibold uppercase tracking-[0.22em] sm:text-xs'
const SERIF = { fontFamily: "'Playfair Display', Georgia, serif" }

/** The floor-by-floor walk and the drawings: the place the Riverknoll page gives its tour. */
export function EldersdenHomeWalk() {
  return <section aria-labelledby="eldersden-walk" className="bg-[#1b2830] text-white">
    <div className="mx-auto max-w-6xl !max-w-6xl px-4 py-10 sm:px-8 sm:py-16">
      <div className={`${EYEBROW} text-white/80`}>Walk through the home</div>
      <h2 id="eldersden-walk" className="mt-2 font-semibold tracking-tight text-white" style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)', lineHeight: 1.1, color: '#fff' }}>
        One home, <em className="font-normal italic text-white/90" style={SERIF}>three floors.</em>
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-6 text-white/70 sm:text-base sm:leading-7">Drawn from my floor plans. Renders are on the way, and nothing here is final until you’ve had your say.</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-12">
        <FloorStack />
        <ol className="space-y-8 sm:space-y-10">
          {FLOORS.map((floor, i) => <li key={floor.level}>
            <div className={`${EYEBROW} mb-3 text-[#8fd1bf]`}>{String(i + 1).padStart(2, '0')} · {floor.level}</div>
            <h3 className="font-semibold tracking-tight text-white" style={{ fontSize: 'clamp(1.6rem, 3.4vw, 2.5rem)', lineHeight: 1.08, color: '#fff' }}>
              {floor.lead} <em className="font-normal italic text-white/90" style={SERIF}>{floor.accent}</em>
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-6 text-white/80 sm:text-base sm:leading-7">{floor.note}</p>
          </li>)}
        </ol>
      </div>
      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/15 pt-6 sm:grid-cols-3">
        {FACTS.map(([label, value]) => <div key={label}><dt className="text-xs text-white/60">{label}</dt><dd className="mt-1 text-sm leading-6 text-white/90 sm:text-base">{value}</dd></div>)}
      </dl>
      <div className="mt-12 border-t border-white/15 pt-10 sm:mt-16">
        <div className={`${EYEBROW} mb-3 text-[#8fd1bf]`}>04 · The drawings</div>
        <h3 className="font-semibold tracking-tight text-white" style={{ fontSize: 'clamp(1.6rem, 3.4vw, 2.5rem)', lineHeight: 1.08, color: '#fff' }}>
          Plans, section <em className="font-normal italic text-white/90" style={SERIF}>and elevations.</em>
        </h3>
        <p className="mb-6 mt-3 max-w-lg text-sm leading-6 text-white/80 sm:text-base sm:leading-7">Tap a sheet to see it larger. These are early drawings, and your ideas will change them.</p>
        <EldersdenDrawings />
      </div>
    </div>
  </section>
}

/** A cut through the home: three floor bands, the stair and the elevator shaft beside them. */
function FloorStack() {
  const bands = [
    { y: 70, label: 'Caregiver suite' },
    { y: 160, label: 'Senior suite · Senior suite' },
    { y: 250, label: 'Kitchen · Living room' },
  ]
  return <svg viewBox="0 0 360 350" role="img" aria-label="Cut through the home: caregiver suite on the third floor, two senior suites on the second, shared kitchen and living room on the ground floor, with the stair and the elevator running through all three" className="mx-auto block h-auto w-full max-w-[15rem] sm:max-w-xs lg:mx-0 lg:max-w-md">
    <g fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2" strokeLinejoin="round">
      <path d="M30 70 L180 14 L330 70" />
      <rect x="40" y="70" width="280" height="270" />
      <line x1="40" y1="160" x2="320" y2="160" />
      <line x1="40" y1="250" x2="320" y2="250" />
      {/* Elevator shaft */}
      <rect x="276" y="70" width="44" height="270" strokeWidth="1.4" />
      <path d="M276 70 L320 340 M320 70 L276 340" strokeWidth="1" opacity="0.45" />
      {/* Stair runs */}
      <path d="M60 340 L140 250 M60 250 L140 160" strokeWidth="1.4" opacity="0.7" />
      <line x1="10" y1="340" x2="350" y2="340" />
    </g>
    {bands.map(band => <text key={band.y} x="158" y={band.y + 50} textAnchor="middle" fill="#fff" fontSize="13" fontWeight="600" letterSpacing="0.3">{band.label}</text>)}
    <text x="298" y="332" textAnchor="middle" fill="rgba(255,255,255,0.7)" fontSize="11">lift</text>
  </svg>
}

/** The figures a visitor looks for first, read from the saved story so they never drift from it. */
export function eldersdenKeyNumbers(story: string | null | undefined) {
  const text = story ?? ''
  const current = text.match(/Total: about (\$[\d,]+) a home[^\n]*?\$(\d+) a square foot for the building and \$(\d+) all in/i)
  const rent = text.match(/Rent is (\$[\d,]+) a month per senior/i)
  const start = text.match(/Start building the first homes in ([A-Z][a-z]+ \d{4})/)
  const tiles: { label: string; value: string; note: string }[] = []
  if (current) {
    tiles.push({ label: 'One home', value: `${current[1]} before land`, note: 'Materials only, with the labor donated' })
    tiles.push({ label: 'Per square foot', value: `$${current[3]} all in · $${current[2]} building`, note: 'All in counts fees, site work, insurance and a cushion' })
  }
  if (rent) tiles.push({ label: 'Your rent', value: `${rent[1]} a month, utilities in`, note: 'Care is separate, and you choose it' })
  if (start) tiles.push({ label: 'First homes', value: `Building starts ${start[1]}`, note: 'After the nonprofit forms in 2027' })
  return tiles
}

export function EldersdenKeyNumbers({ tiles, detailsHref }: { tiles: ReturnType<typeof eldersdenKeyNumbers>; detailsHref?: string }) {
  if (tiles.length === 0) return null
  // The same cells as Riverknoll's survey bar: 1px gaps over a line-colored background draw the dividers.
  const cell = 'flex min-h-16 items-center justify-between gap-3 bg-[var(--init-bg)] px-4 py-3 text-left text-[var(--init-ink)]'
  return <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-[var(--init-line)] bg-[var(--init-line)]">
    {tiles.map(tile => <div key={tile.label} className={cell} title={tile.note}>
      <span className="min-w-0"><span className="block text-xs text-[var(--init-mut)]">{tile.label}</span><span className="block text-[13px] font-semibold sm:text-base">{tile.value}</span></span>
    </div>)}
    {detailsHref && <a href={detailsHref} className={`${cell} col-span-2 transition-colors hover:text-[var(--init-accink)]`}>
      <span className="min-w-0"><span className="block text-xs text-[var(--init-mut)]">Every version, side by side</span><span className="block text-[13px] font-semibold sm:text-base">See how the plan changed</span></span>
      <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-[var(--init-mut)]" />
    </a>}
  </div>
}
