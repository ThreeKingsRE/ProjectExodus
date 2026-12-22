import Image from 'next/image'
import { RiverknollRenderLink } from './RiverknollCoverSlideshow'

const renderDirectory = '/images/riverknoll-renewal'
const refinedRenders = new Set([
  'accessible-front-door',
  'courtyard-rain-garden',
  'accessible-furnished-interior',
  'private-bedroom',
  'bathroom',
  'accessible-bathroom-large-shower',
  'foodshare-west',
  'foodshare-community-kitchen',
  'option-one-bedroom-furnished',
  'option-one-bedroom-unfurnished',
  'option-single-and-double-furnished',
  'option-single-and-double-unfurnished',
])

const revisedRenders = new Set([
  'accessible-front-door',
  'courtyard-rain-garden',
  'foodshare-west',
  'foodshare-community-kitchen',
  'accessible-furnished-interior',
  'private-bedroom',
  'accessible-bathroom-large-shower',
  'townhouse-cutaway-furnished',
  'townhouse-cutaway-unfurnished',
  'townhouse-kitchen-living-furnished',
  'townhouse-kitchen-living-unfurnished',
  'option-one-bedroom-furnished',
  'option-one-bedroom-unfurnished',
  'option-single-and-double-furnished',
  'option-single-and-double-unfurnished',
  'courtyard-site-plan',
])

export function initiativeCoverImage(slug: string, savedCover: string | null | undefined) {
  // Replace the existing Riverknoll cover while honoring later organizer uploads.
  const previousCourtyard = 'data:image/webp;base64,UklGRhjDBwBXRUJQVlA4IAzDBwBQdxKdASqIBq0DPl0ij'
  return slug === 'riverknoll-renewal' && savedCover?.startsWith(previousCourtyard)
    ? `${renderDirectory}/courtyard-patio-cover-detail-20261214.webp`
    : savedCover
}

const homeViews = [
  {
    file: 'townhouse-cutaway',
    title: 'Attached townhouse cutaway',
    unfurnished: 'Section through attached unfurnished townhouses with separate stairs beside their shared walls and two private bedrooms in the central unit',
    furnished: 'Section through an attached townhouse row showing the shared walls, separate stairs, and furnished central two-bedroom home',
  },
  {
    file: 'townhouse-kitchen-living',
    title: 'Shared kitchen and living room',
    unfurnished: 'View from inside the empty living room toward dark walnut kitchen cabinets and a built-in dishwasher',
    furnished: 'Townhouse living room with a sofa and dining table beside a dark walnut kitchen with a built-in dishwasher',
  },
  {
    file: 'option-one-bedroom',
    title: 'Stacked one-bedroom flats',
    unfurnished: 'Unfurnished cutaway of two stacked one-bedroom flats with separate entrances, electric kitchens, and an indoor stair to the upper flat',
    furnished: 'Furnished cutaway of two stacked one-bedroom flats with separate entrances, electric kitchens, and an indoor stair to the upper flat',
  },
  {
    file: 'option-single-and-double',
    title: 'Option · single and double',
    unfurnished: 'Empty two-bedroom layout with a smaller private single and a larger shared double',
    furnished: 'Two-bedroom layout with one bed in the private single and two beds in the shared double',
  },
]

function homeRenders(style: 'unfurnished' | 'furnished') {
  return homeViews.map(view => ({
    file: `${view.file}-${style}`,
    title: view.title,
    alt: view[style],
  }))
}

// The same rooms facing the other way. Wherever these pictures flip, each one comes right after its pair (Stef, Dec 22).
const oppositeViews: Record<string, { title: string; alt: string }> = {
  'accessible-furnished-interior': { title: 'Accessible living room, looking back', alt: 'The accessible living room seen from the counter, with a student on the sofa, a dining table, a window and the front door' },
  'private-bedroom': { title: 'Private bedroom, looking back', alt: 'The bedroom seen from the window side, with the bed, a wall lamp, a bookshelf, a student at the desk and a closed wood door' },
  'bathroom': { title: 'Bathroom, looking back', alt: 'The bathroom seen from inside, with the vanity on the left, the tub on the right and a bedroom through the open door' },
  'accessible-bathroom-large-shower': { title: 'Accessible bathroom, looking back', alt: 'The accessible bathroom seen from the shower, with the folding seat, open floor, a wall-mounted sink and a wood door' },
  'townhouse-kitchen-living-furnished': { title: 'Living room, looking back', alt: 'The townhouse living room seen from the kitchen, with the dining table in front, a sofa, a window, the front door and the stair' },
  'townhouse-kitchen-living-unfurnished': { title: 'Living room, looking back', alt: 'The empty townhouse living room seen from the kitchen, with wood floors, a window, the front door and the stair' },
  'foodshare-community-kitchen': { title: 'Looking back to the doors', alt: 'FoodShare West seen from the kitchen, with a shared table by the windows, full pantry shelves and glass doors open to campus' },
}

function withOpposite<T extends { file: string; title: string; alt: string }>(render: T) {
  const opposite = oppositeViews[render.file]
  return opposite ? [render, { ...render, file: `${render.file}-opposite-20261222`, ...opposite }] : [render]
}

const stops = [
  {
    id: 'arrival',
    // Stays with the opening section even when the RIT timeline section follows it.
    before: /^## (Who we[’']ve asked|Latest version)\b/i,
    heading: 'Arrive at Riverknoll',
    note: 'Roll or walk right up to a front door with no steps, then head around back to the courtyard, where rain runs through a garden.',
    renders: [
      { file: 'accessible-front-door', title: 'A front door at grade', alt: 'Two students on a concrete walk, one walking and one using a wheelchair, approaching a step-free dark front door under a small metal awning on an orange townhouse, with flowering trees and daffodils' },
      { file: 'courtyard-rain-garden', title: 'Courtyard, patios and rain garden', alt: 'Rear townhome patios beside raised farm boxes and four planted rain gardens that feed a shared courtyard pond' },
      { file: 'courtyard-site-plan', title: 'Riverknoll site perspective', alt: 'Oblique golden-hour view of proposed Riverknoll rowhomes, the Red Barn, Kimball Drive, parking and surrounding RIT campus' },
    ],
  },
  {
    id: 'foodshare',
    before: /^## The tenants' demands\b/i,
    heading: 'FoodShare West, the pantry that stays',
    note: 'The tenants asked that FoodShare West keep serving the community. The plan gives it a permanent home with a pantry and a community kitchen.',
    renders: [
      { file: 'foodshare-west', title: 'FoodShare West entrance', alt: 'Step-free paved approach to the glazed FoodShare West entry' },
      { file: 'foodshare-community-kitchen', title: 'Pantry and community kitchen', alt: 'FoodShare West interior with grocery shelves, a shared table, and a kitchen with a sink, dishwasher, stove, and prep counter' },
    ],
  },
  {
    id: 'homes-featured',
    before: /^## Timeline\b/i,
    heading: 'Inside a home',
    note: 'Step into a ground floor accessible home, then see a private bedroom and a bathroom, lit warm for an evening in.',
    renders: [
      { file: 'accessible-furnished-interior', title: 'Accessible kitchen and living room', alt: 'Furnished open kitchen and living room in the evening with dark wood cabinets, stainless appliances, a roll-under counter section where a resident in a wheelchair pours tea, and a friend on the sofa' },
      { file: 'private-bedroom', title: 'A private bedroom', alt: 'Private bedroom at night with a student studying at a desk by the window, a made single bed with rust-colored throw, a bookshelf and a wall lamp' },
      { file: 'bathroom', title: 'Bathroom', alt: 'Bathroom with a tub and shower curtain, wood vanity with a mirror and wall lights, a night light by the floor, and a view through the mirror into the bedroom' },
      { file: 'accessible-bathroom-large-shower', title: 'Accessible bathroom', alt: 'Bathroom with a wall-mounted sink and a wide curbless shower with an open curtain, grab bars, and a folding seat' },
    ],
  },
  {
    id: 'homes-furnished',
    before: /^## Timeline\b/i,
    heading: 'More layouts · furnished',
    note: 'See other rooms and layouts with example furniture for sleeping, studying, cooking, and spending time together.',
    renders: homeRenders('furnished'),
  },
  {
    id: 'homes-unfurnished',
    before: /^## Timeline\b/i,
    heading: 'The same layouts · unfurnished',
    note: 'Prefer to bring your own? Here are the rooms empty. Each kitchen includes a dishwasher, dark wood cabinets, and a light ceiling.',
    renders: homeRenders('unfurnished'),
  },
] as const

const waterFeatureNote = 'The pond and micro-hydro are on hold and are excluded from the current cost estimate.'

function renderImageStem(file: string) {
  if (/-\d{8}$/.test(file)) return `${renderDirectory}/${file}` // already the full, dated name
  return `${renderDirectory}/${file}-tour${refinedRenders.has(file) ? '-detail' : ''}${revisedRenders.has(file) ? '-20261214' : ''}`
}

// Best pictures first: the flip-through opens with the strongest exteriors and rooms,
// then follows the story order for everything else.
const galleryPriority = [
  'courtyard-rain-garden',
  'accessible-front-door',
  'accessible-furnished-interior',
  'townhouse-kitchen-living-furnished',
  'foodshare-west',
  'foodshare-community-kitchen',
  'private-bedroom',
  'courtyard-site-plan',
  'townhouse-cutaway-furnished',
  'accessible-bathroom-large-shower',
]

export function riverknollGallerySlides(coverImage: string | null | undefined) {
  const rank = (file: string) => {
    const at = galleryPriority.indexOf(file)
    return at === -1 ? galleryPriority.length : at
  }
  const rest = stops
    .flatMap(({ id, renders }) => renders.map(render => ({ ...render, id })))
    .sort((a, b) => rank(a.file) - rank(b.file)) // stable: unranked keep story order
    .flatMap(withOpposite)
    .map(({ id, file, title, alt }) => ({
      src: `${renderImageStem(file)}.webp`,
      title: id === 'homes-furnished' ? `${title} · furnished` : id === 'homes-unfurnished' ? `${title} · unfurnished` : title,
      alt,
      note: file === 'courtyard-rain-garden' ? waterFeatureNote : undefined,
    }))
  return [
    ...(coverImage ? [{ src: coverImage, title: 'Riverknoll courtyard', alt: 'Riverknoll townhomes and courtyard gardens', note: waterFeatureNote }] : []),
    ...rest,
  ]
}

export function placeRiverknollRenders(paragraphs: string[]) {
  return stops.map(({ before, id }) => {
    const index = paragraphs.findIndex(paragraph => before.test(paragraph.trim()))
    return { id, index: index === -1 ? paragraphs.length : index }
  })
}

export function RiverknollConceptRenders({ id, compact = false }: { id: (typeof stops)[number]['id']; compact?: boolean }) {
  const stop = stops.find(candidate => candidate.id === id)
  if (!stop) return null
  const renders = id === 'foodshare' ? stop.renders.flatMap(withOpposite) : stop.renders

  return (
    <section aria-labelledby={`riverknoll-tour-${id}`} className={compact ? '' : 'my-5 sm:my-6'}>
      <h3 id={`riverknoll-tour-${id}`} className={compact ? 'text-sm font-semibold leading-tight' : 'text-base font-semibold leading-tight sm:text-xl'}>{stop.heading}</h3>
      <p className="mt-1 text-sm leading-6 text-[var(--init-mut,var(--muted-foreground))]">{stop.note}</p>
      <div className={`mt-2 grid grid-cols-2 gap-1 sm:gap-1.5 ${id === 'homes-featured' || id === 'arrival' ? 'sm:grid-cols-3' : id === 'foodshare' ? '' : 'lg:grid-cols-4'}`}>
        {renders.map(({ file, title, alt }, position) => {
          const imagePath = renderImageStem(file)
          // FoodShare: the entrance across the top, then the two facing views of the kitchen side by side.
          const across = id === 'foodshare' && position === 0
          return (
            <figure key={file} className={`min-w-0 overflow-hidden rounded-xl bg-[var(--init-tint,var(--card))] shadow-[0_10px_24px_-16px_rgba(59,42,20,0.6)] ${across ? 'col-span-2' : (id === 'homes-featured' && position === 0) || (id === 'arrival' && file === 'courtyard-site-plan') ? 'col-span-2 sm:col-span-1' : ''}`}>
              <RiverknollRenderLink href={`${imagePath}.webp`} group={renders.map(render => `${renderImageStem(render.file)}.webp`)}>
                <Image
                  src={`${imagePath}${across ? '' : '-small'}.webp`}
                  unoptimized
                  alt={alt}
                  width={768}
                  height={512}
                  className="aspect-[3/2] h-auto w-full bg-neutral-900/90 object-contain"
                />
              </RiverknollRenderLink>
              <figcaption className="px-2.5 py-1.5 text-xs font-medium leading-4 text-[var(--init-mut,var(--muted-foreground))] sm:text-sm sm:leading-5">
                {title}
                {file === 'courtyard-rain-garden' && (
                  <span className="mt-1 block text-xs font-normal leading-5">
                    {waterFeatureNote}
                  </span>
                )}
              </figcaption>
            </figure>
          )
        })}
      </div>
      {id === 'arrival' && <p className="mt-2 text-xs leading-5 text-[var(--muted-foreground)]">AI-generated concept illustrations. Select any image to open the slideshow.</p>}
    </section>
  )
}
