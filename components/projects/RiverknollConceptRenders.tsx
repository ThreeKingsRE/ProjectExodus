import Image from 'next/image'
import { RiverknollRenderLink } from './RiverknollCoverSlideshow'
import { scenes } from './riverknollTourScenes'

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
      // The same room facing the other way, right after its pair.
      { file: 'foodshare-community-kitchen-opposite-20261222', title: 'Looking back to the doors', alt: 'FoodShare West seen from the kitchen, with a shared table by the windows, full pantry shelves and glass doors open to campus' },
    ],
  },
  {
    // Under "Latest version of the plan" (Stef, Dec 22). `ratio` is each picture's own shape, so nothing is cropped.
    id: 'axons',
    before: /^## What I hope it feels like/i,
    heading: 'The homes, opened up',
    note: 'Two of the homes in the plan with the roof lifted off, so you can see how the rooms connect.',
    renders: [
      { file: 'axon-stacked-flats-20261222', title: 'Stacked flats · the upstairs home', ratio: 1536 / 1024, alt: 'Cutaway from above of two stacked flats with an orange exterior and two front doors. One door opens to a stair up to the top flat, which has a living room, a kitchen, a bathroom and a back room with a window' },
      { file: 'axon-townhouse-20261222', title: 'Two-story townhouse · floor by floor', ratio: 1312 / 1199, alt: 'Two cutaways from above of a two-story townhouse. The first shows the ground floor alone, with a kitchen, a bathroom, closets and a living room. The second shows both floors, with two bedrooms and a bathroom upstairs' },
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

type GallerySlide = { src: string; title: string; alt: string; note?: string; ratio?: number; turn?: boolean }

/**
 * The slideshow at the top of the page: the campus tour's pictures, in the tour's order (Stef, Dec 22).
 * A cover an organizer uploads later comes first; the current one is already in the tour.
 */
export function riverknollGallerySlides(coverImage: string | null | undefined): GallerySlide[] {
  const tour = scenes.map(({ src, chapter, alt, ratio = 1.5, turn }) => ({ src, title: chapter, alt, ratio, turn, note: /courtyard-(patio-cover|rain-garden)/.test(src) ? waterFeatureNote : undefined }))
  return coverImage && !tour.some(slide => slide.src === coverImage)
    ? [{ src: coverImage, title: 'Riverknoll Renewal cover', alt: 'Riverknoll Renewal cover' }, ...tour]
    : tour
}

/** Every picture in the story's own groups (FoodShare and the rest), so tapping one flips through its group. */
export function riverknollGroupSlides(): GallerySlide[] {
  return stops.flatMap(({ id, renders }) => renders.map(({ file, title, alt, ...picture }) => ({
    src: `${renderImageStem(file)}.webp`,
    title: id === 'homes-furnished' ? `${title} · furnished` : id === 'homes-unfurnished' ? `${title} · unfurnished` : title,
    alt,
    note: file === 'courtyard-rain-garden' ? waterFeatureNote : undefined,
    ...(id === 'foodshare' ? { ratio: 1.5, turn: file.includes('-opposite-') } : {}),
    ...('ratio' in picture ? { ratio: picture.ratio } : {}),
  })))
}

/** Where each picture group goes in the story. The axons are left out unless asked for. */
export function placeRiverknollRenders(paragraphs: string[], { axons = false } = {}) {
  return stops.filter(({ id }) => axons || id !== 'axons').map(({ before, id }) => {
    const index = paragraphs.findIndex(paragraph => before.test(paragraph.trim()))
    return { id, index: index === -1 ? paragraphs.length : index }
  })
}

export function RiverknollConceptRenders({ id, compact = false }: { id: (typeof stops)[number]['id']; compact?: boolean }) {
  const stop = stops.find(candidate => candidate.id === id)
  if (!stop) return null

  if (stop.id === 'axons') {
    // Two to a row at one height, each as wide as its own shape needs; one under the other on phones.
    const rows = stop.renders.flatMap((_, i) => i % 2 ? [] : [stop.renders.slice(i, i + 2)])
    const group = stop.renders.map(({ file }) => `${renderImageStem(file)}.webp`)
    return (
      <section aria-labelledby="riverknoll-tour-axons" className={compact ? '' : 'my-5 sm:my-6'}>
        <h3 id="riverknoll-tour-axons" className="text-base font-semibold leading-tight">{stop.heading}</h3>
        <p className="mt-1 text-sm leading-6 text-[var(--init-mut,var(--muted-foreground))]">{stop.note}</p>
        {rows.map((row, r) => <div key={r} className="mt-2 flex flex-col gap-1.5 sm:flex-row">
          {row.map(({ file, title, alt, ratio }) => <figure key={file} style={{ flexGrow: ratio }} className="min-w-0 overflow-hidden rounded-xl bg-[var(--init-tint,var(--card))] sm:basis-0">
            <RiverknollRenderLink href={`${renderImageStem(file)}.webp`} group={group}>
              <Image src={`${renderImageStem(file)}-small.webp`} unoptimized alt={alt} width={960} height={Math.round(960 / ratio)} className="h-auto w-full" />
            </RiverknollRenderLink>
            <figcaption className="px-2.5 py-1.5 text-xs font-medium leading-4 text-[var(--init-mut,var(--muted-foreground))] sm:text-sm sm:leading-5">{title}</figcaption>
          </figure>)}
        </div>)}
      </section>
    )
  }

  return (
    <section aria-labelledby={`riverknoll-tour-${id}`} className={compact ? '' : 'my-5 sm:my-6'}>
      <h3 id={`riverknoll-tour-${id}`} className={compact ? 'text-sm font-semibold leading-tight' : 'text-base font-semibold leading-tight sm:text-xl'}>{stop.heading}</h3>
      <p className="mt-1 text-sm leading-6 text-[var(--init-mut,var(--muted-foreground))]">{stop.note}</p>
      <div className={`mt-2 grid grid-cols-2 gap-1 sm:gap-1.5 ${id === 'homes-featured' || id === 'arrival' ? 'sm:grid-cols-3' : id === 'foodshare' ? '' : 'lg:grid-cols-4'}`}>
        {stop.renders.map(({ file, title, alt }, position) => {
          const imagePath = renderImageStem(file)
          // FoodShare: the entrance across the top, then the two facing views of the kitchen side by side.
          const across = id === 'foodshare' && position === 0
          return (
            <figure key={file} className={`min-w-0 overflow-hidden rounded-xl bg-[var(--init-tint,var(--card))] shadow-[0_10px_24px_-16px_rgba(59,42,20,0.6)] ${across ? 'col-span-2' : (id === 'homes-featured' && position === 0) || (id === 'arrival' && file === 'courtyard-site-plan') ? 'col-span-2 sm:col-span-1' : ''}`}>
              <RiverknollRenderLink href={`${imagePath}.webp`} group={stop.renders.map(render => `${renderImageStem(render.file)}.webp`)}>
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
