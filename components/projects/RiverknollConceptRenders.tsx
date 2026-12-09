import Image from 'next/image'

const renderDirectory = '/images/riverknoll-renewal'

const stops = [
  {
    id: 'arrival',
    before: /^## Latest version\b/i,
    heading: 'From the street to FoodShare West',
    note: 'Follow the sidewalk past the townhouses, through the courtyard, and into the proposed campus pantry.',
    renders: [
      { file: 'townhouse-street', title: 'Townhouses from the street', alt: 'Two-story orange townhouses with black metal roofs, benches, and a bike rack along the sidewalk' },
      { file: 'townhouse-courtyard', title: 'The shared courtyard', alt: 'Planted courtyard facing orange townhouses with white gutters and black standing-seam roofs' },
      { file: 'foodshare-west', title: 'FoodShare West entrance', alt: 'Step-free paved approach to the glazed FoodShare West entry' },
      { file: 'foodshare-pantry', title: 'Inside the pantry', alt: 'FoodShare West concept with grocery shelving and a shared table reached by a wide aisle' },
    ],
  },
  {
    id: 'homes',
    before: /^## Timeline\b/i,
    heading: 'Inside the homes',
    note: 'The 2031 townhouse study pairs two private upstairs bedrooms with an open kitchen and living room. The last two views explore other room layouts.',
    renders: [
      { file: 'townhouse-cutaway', title: 'Two private bedrooms', alt: 'Two-story townhouse cutaway with two private single bedrooms above a shared kitchen and living room' },
      { file: 'townhouse-kitchen-living', title: 'Shared kitchen and living room', alt: 'Eye-level view of the open townhouse ground floor with a sofa, dining table, and full kitchen' },
      { file: 'option-one-bedroom', title: 'Option · one bedroom', alt: 'One-student layout with a private bedroom and open kitchen and living area' },
      { file: 'option-single-and-double', title: 'Option · single and double', alt: 'Two-bedroom cutaway with one bed in a private single and two beds in a shared double' },
    ],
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
    <section aria-labelledby={`riverknoll-tour-${id}`} className="my-6 rounded-xl border border-[var(--border)] bg-[var(--muted)]/25 p-3 sm:my-8 sm:p-5">
      <h3 id={`riverknoll-tour-${id}`} className="text-base font-bold leading-tight sm:text-xl">{stop.heading}</h3>
      <p className="mt-1 text-sm leading-6 text-[var(--muted-foreground)]">{stop.note}</p>
      <div className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stop.renders.map(({ file, title, alt }) => (
          <figure key={file} className="min-w-0 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--card)]">
            <a href={`${renderDirectory}/${file}-tour.webp`} className="block transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-[-2px]">
              <Image
                src={`${renderDirectory}/${file}-tour-small.webp`}
                unoptimized
                alt={alt}
                width={768}
                height={512}
                className="aspect-[3/2] h-auto w-full"
              />
              <span className="sr-only">Open full-size rendering</span>
            </a>
            <figcaption className="px-2 py-2 text-xs font-semibold leading-4 sm:px-3 sm:text-sm sm:leading-5">{title}</figcaption>
          </figure>
        ))}
      </div>
      {id === 'arrival' && <p className="mt-2 text-xs leading-5 text-[var(--muted-foreground)]">AI-generated concept illustrations. Select any image to see it full size.</p>}
    </section>
  )
}
