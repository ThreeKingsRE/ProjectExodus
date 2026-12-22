// EldersDEN in the Riverknoll Renewal layout (Stef, Dec 22). EldersDEN has no renders yet, so the cover
// is a line drawing traced from the front elevation in the CAD drawings (title block left out), and the
// tour's place on the page holds a floor-by-floor walk through the home, from the saved story.

import { ArrowRight } from 'lucide-react'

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
    <text x="300" y="386" textAnchor="middle" fill={LINE} opacity="0.55" fontSize="11" letterSpacing="2" fontFamily="ui-monospace, monospace">FRONT · 25.5 FT WIDE · 3 STORIES</text>
  </svg>
}

/** The three floors, top to bottom, with what the saved story says about each. */
const FLOORS = [
  {
    level: 'Third floor',
    title: 'The caregiver’s suite',
    text: 'The live-in caregiver has a private suite of their own. It is part of the seniors’ lease, at no cost to the caregiver.',
  },
  {
    level: 'Second floor',
    title: 'Two senior suites in the base design',
    text: 'Each senior has their own bedroom and bath, with a roll-in shower and a handheld shower head from day one.',
  },
  {
    level: 'Ground floor',
    title: 'The shared kitchen and living room',
    text: 'Where the household cooks, eats and spends the day together. The research asks us to check two things on the drawings here: a step-free way in at one door, and the elevator stopping on this floor.',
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

/** The floor-by-floor walk: the place the Riverknoll page gives its tour. */
export function EldersdenHomeWalk() {
  return <section aria-labelledby="eldersden-walk" className="bg-[#1b2830] text-white">
    <div className="mx-auto max-w-6xl !max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Walk through the home</p>
      <h2 id="eldersden-walk" className="mt-2 !text-white">One shared home, three floors</h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75 sm:text-base sm:leading-7">Two to four adults 55 and over share the home, each with their own room and bath, and the caregiver who looks after them lives upstairs. Renders are coming; this walk is drawn from the floor plans.</p>
      <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-10">
        <FloorStack />
        <ol className="divide-y divide-white/15 border-y border-white/15">
          {FLOORS.map((floor, i) => <li key={floor.level} className="grid gap-1 py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-6 sm:py-5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/55 sm:pt-1">{3 - i} · {floor.level}</span>
            <span><span className="block text-base font-semibold sm:text-lg">{floor.title}</span><span className="mt-1 block text-sm leading-6 text-white/75">{floor.text}</span></span>
          </li>)}
        </ol>
      </div>
      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/15 pt-6 text-sm sm:grid-cols-3">
        {FACTS.map(([label, value]) => <div key={label}><dt className="text-xs text-white/55">{label}</dt><dd className="mt-0.5 leading-6 text-white/90">{value}</dd></div>)}
      </dl>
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
    {bands.map(band => <text key={band.y} x="158" y={band.y + 50} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="600">{band.label}</text>)}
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
    tiles.push({ label: 'One home, land not included', value: current[1], note: 'Materials only, labor donated' })
    tiles.push({ label: 'Per square foot', value: `$${current[3]} all in`, note: `$${current[2]} for the building alone` })
  }
  if (rent) tiles.push({ label: 'Rent per senior', value: `${rent[1]} a month`, note: 'Utilities included, care arranged separately' })
  if (start) tiles.push({ label: 'First homes', value: start[1], note: 'After the nonprofit forms in 2027' })
  return tiles
}

export function EldersdenKeyNumbers({ tiles, detailsHref }: { tiles: ReturnType<typeof eldersdenKeyNumbers>; detailsHref?: string }) {
  if (tiles.length === 0) return null
  return <div className="rounded-lg border border-[var(--init-line)]">
    <dl className="grid grid-cols-2 divide-[var(--init-line)] sm:grid-cols-4 sm:divide-x [&>div:nth-child(n+3)]:max-sm:border-t [&>div:nth-child(n+3)]:max-sm:border-[var(--init-line)] [&>div:nth-child(even)]:max-sm:border-l [&>div:nth-child(even)]:max-sm:border-[var(--init-line)]">
      {tiles.map(tile => <div key={tile.label} className="min-w-0 px-3 py-3 sm:px-4 sm:py-4">
        <dt className="text-xs text-[var(--init-mut)]">{tile.label}</dt>
        <dd className="mt-1 text-lg font-bold leading-tight text-[var(--init-ink)] sm:text-xl">{tile.value}</dd>
        <dd className="mt-1 text-xs leading-5 text-[var(--init-mut)]">{tile.note}</dd>
      </div>)}
    </dl>
    {detailsHref && <a href={detailsHref} className="group flex items-center justify-between gap-3 border-t border-[var(--init-line)] px-3 py-3 text-sm font-semibold text-[var(--init-ink)] hover:text-[var(--init-accink)] sm:px-4">
      <span>Every version of the plan, side by side</span><ArrowRight size={16} aria-hidden="true" className="shrink-0 text-[var(--init-mut)] transition-transform group-hover:translate-x-0.5" />
    </a>}
  </div>
}
