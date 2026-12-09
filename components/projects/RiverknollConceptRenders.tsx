import Image from 'next/image'

const renderDirectory = '/images/riverknoll-renewal'

const renders = {
  street: {
    file: 'townhouse-street-rit-orange.webp',
    alt: 'Street level view of two story orange townhouses with black trim, shaded benches, and a bike rack',
    title: 'Riverknoll from the sidewalk',
    caption: 'RIT orange siding and matte black flashing, gutters, and downspouts on the proposed two story homes.',
  },
  foodshare: {
    file: 'foodshare-west-rit-orange.webp',
    alt: 'Level walkway to the glazed FoodShare West entrance, with pantry shelves visible inside',
    title: 'A step free route to FoodShare West',
    caption: 'The entrance concept shows how students could reach the proposed pantry and community room from the shared path.',
  },
  townhouse: {
    file: 'townhouse-cutaway-rit-orange.webp',
    alt: 'Townhouse cutaway with two separate bedrooms upstairs and a furnished kitchen, dining, and living room downstairs',
    title: 'Inside a two private bedroom townhouse',
    caption: 'The two story 2031 study puts bedrooms upstairs and gives roommates a shared, open kitchen and living area downstairs.',
  },
  single: {
    file: 'option-one-bedroom-rit-orange.webp',
    alt: 'Cutaway showing a private bedroom with one bed beside an open kitchen and living room',
    title: 'One bedroom · one student',
    caption: 'One private bedroom with its own kitchen and living area.',
  },
  mixed: {
    file: 'option-single-and-double-rit-orange.webp',
    alt: 'Two-story cutaway with one single bed in the left bedroom and two beds in the right bedroom',
    title: 'Two bedrooms · three students',
    caption: 'One private single and one shared double, with a shared kitchen and living room.',
  },
  courtyard: {
    file: 'townhouse-courtyard-rit-orange.webp',
    alt: 'Orange townhouses facing a planted courtyard with seating and a walking path',
    title: 'The courtyard between homes',
    caption: 'Front porches, seating, planting, and a shared path give residents places to sit and meet outside.',
  },
}

function ConceptFigure({ render, wide = false, paired = false }: {
  render: (typeof renders)[keyof typeof renders]
  wide?: boolean
  paired?: boolean
}) {
  const src = `${renderDirectory}/${render.file}`
  const sizes = paired
    ? '(min-width: 1152px) 510px, (min-width: 640px) 45vw, 94vw'
    : '(min-width: 1152px) 1040px, 94vw'

  return (
    <figure className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--muted)]/35">
      <a href={src} className="block focus-visible:outline-2 focus-visible:outline-offset-[-2px]">
        <Image
          src={src}
          alt={render.alt}
          width={1536}
          height={1024}
          sizes={sizes}
          className={wide ? 'aspect-[3/2] w-full object-cover sm:aspect-[16/9]' : 'h-auto w-full'}
        />
        <span className="sr-only">Open full size rendering</span>
      </a>
      <figcaption className="px-4 py-3 leading-6 sm:px-5 sm:py-4">
        <strong className="block text-sm font-bold sm:text-base">{render.title}</strong>
        <span className="text-sm text-[var(--muted-foreground)]">{render.caption}</span>
      </figcaption>
    </figure>
  )
}

const placements = [
  { before: /^## Latest version\b/i, id: 'street' },
  { before: /^## The plan\s*$/i, id: 'foodshare' },
  { before: /^## Timeline\b/i, id: 'housing' },
  { before: /^## Walls compared\s*$/i, id: 'courtyard' },
] as const

export function placeRiverknollRenders(paragraphs: string[]) {
  return placements.map(({ before, id }) => {
    const index = paragraphs.findIndex(paragraph => before.test(paragraph.trim()))
    return { id, index: index === -1 ? paragraphs.length : index }
  })
}

export function RiverknollConceptRenders({ id }: { id: (typeof placements)[number]['id'] }) {
  if (id === 'housing') {
    return (
      <section aria-label="Townhouse layouts" className="my-6 space-y-4 sm:my-8">
        <ConceptFigure render={renders.townhouse} />
        <h3 className="pt-2 text-base font-bold sm:text-lg">Other layouts to explore</h3>
        <p>These optional layouts show how the same open living area could work for different numbers of roommates.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <ConceptFigure render={renders.single} paired />
          <ConceptFigure render={renders.mixed} paired />
        </div>
      </section>
    )
  }

  return (
    <div className="my-6 space-y-2 sm:my-8">
      <ConceptFigure render={renders[id]} wide={id !== 'foodshare'} />
      {id === 'street' && <p className="text-xs text-[var(--muted-foreground)]">AI generated concept illustrations for the independent student proposal.</p>}
    </div>
  )
}
