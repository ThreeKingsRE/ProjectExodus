import Image from 'next/image'

const renderDirectory = '/images/riverknoll-renewal'
const refinedRenders = new Set([
  'townhouse-street',
  'townhouse-courtyard',
  'foodshare-west',
  'foodshare-community-kitchen',
  'option-one-bedroom-furnished',
  'option-one-bedroom-unfurnished',
  'option-single-and-double-furnished',
  'option-single-and-double-unfurnished',
])

export function initiativeCoverImage(slug: string, savedCover: string | null | undefined) {
  // Replace the existing Riverknoll cover while honoring later organizer uploads.
  const previousCourtyard = 'data:image/webp;base64,UklGRhjDBwBXRUJQVlA4IAzDBwBQdxKdASqIBq0DPl0ij'
  return slug === 'riverknoll-renewal' && savedCover?.startsWith(previousCourtyard)
    ? `${renderDirectory}/courtyard-patio-cover-detail.webp`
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
    title: 'Option · one bedroom',
    unfurnished: 'Empty one-bedroom apartment beside its open kitchen and living area',
    furnished: 'One-student layout with a furnished private bedroom and open kitchen and living area',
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
    before: /^## Latest version\b/i,
    heading: 'From the street to FoodShare West',
    note: 'Follow the sidewalk past the townhouses, through the courtyard, and into the campus pantry and community kitchen.',
    renders: [
      { file: 'townhouse-street', title: 'Townhouses from the street', alt: 'Two-story orange townhouses with black metal roofs, benches, and a bike rack along the sidewalk' },
      { file: 'townhouse-courtyard', title: 'Backyard patios and courtyard', alt: 'Townhouse patios beside a winding path, raised vegetable beds, a planted pond, and a shared outdoor table' },
      { file: 'foodshare-west', title: 'FoodShare West entrance', alt: 'Step-free paved approach to the glazed FoodShare West entry' },
      { file: 'foodshare-community-kitchen', title: 'Pantry and community kitchen', alt: 'FoodShare West interior with grocery shelves, a shared table, and a kitchen with a sink, dishwasher, stove, and prep counter' },
    ],
  },
  {
    id: 'homes-unfurnished',
    before: /^## Timeline\b/i,
    heading: 'Inside the homes · unfurnished',
    note: 'Explore the townhouse with two private bedrooms and two alternative layouts with the rooms empty. Each kitchen includes a dishwasher, dark wood cabinets, and a light ceiling.',
    renders: homeRenders('unfurnished'),
  },
  {
    id: 'homes-furnished',
    before: /^## Timeline\b/i,
    heading: 'Inside the homes · furnished',
    note: 'See the same rooms with example furniture for sleeping, studying, cooking, and spending time together.',
    renders: homeRenders('furnished'),
  },
] as const

export function placeRiverknollRenders(paragraphs: string[]) {
  return stops.map(({ before, id }) => {
    const index = paragraphs.findIndex(paragraph => before.test(paragraph.trim()))
    return { id, index: index === -1 ? paragraphs.length : index }
  })
}

export function RiverknollConceptRenders({ id }: { id: (typeof stops)[number]['id'] }) {
  const stop = stops.find(candidate => candidate.id === id)
  if (!stop) return null

  return (
    <section aria-labelledby={`riverknoll-tour-${id}`} className="my-5 sm:my-6">
      <h3 id={`riverknoll-tour-${id}`} className="text-base font-bold leading-tight sm:text-xl">{stop.heading}</h3>
      <p className="mt-1 text-sm leading-6 text-[var(--muted-foreground)]">{stop.note}</p>
      <div className="mt-2 grid grid-cols-2 gap-1 sm:gap-1.5 lg:grid-cols-4">
        {stop.renders.map(({ file, title, alt }) => {
          const imagePath = `${renderDirectory}/${file}-tour${refinedRenders.has(file) ? '-detail' : ''}`
          return (
            <figure key={file} className="min-w-0 overflow-hidden rounded-md border border-[var(--border)]">
              <a href={`${imagePath}.webp`} className="block transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-[-2px]">
                <Image
                  src={`${imagePath}-small.webp`}
                  unoptimized
                  alt={alt}
                  width={768}
                  height={512}
                  className="aspect-[3/2] h-auto w-full"
                />
                <span className="sr-only">Open full-size rendering</span>
              </a>
              <figcaption className="px-2 py-1.5 text-xs font-semibold leading-4 sm:text-sm sm:leading-5">{title}</figcaption>
            </figure>
          )
        })}
      </div>
      {id === 'arrival' && <p className="mt-2 text-xs leading-5 text-[var(--muted-foreground)]">AI-generated concept illustrations. Select any image to see it full size.</p>}
    </section>
  )
}
