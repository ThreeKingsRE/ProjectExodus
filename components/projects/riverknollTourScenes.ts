// The campus tour's pictures, in order. The scroll-through tour and the slideshow at the top of the page both
// read this one list, so they always show the same pictures in the same order (Stef, Dec 22).

const img = (stem: string) => `/images/riverknoll-renewal/${stem}.webp`

export type Scene = {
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

/** Homes and site only: FoodShare West has its own pictures in section 4 of the story (Stef, Dec 22). */
export const scenes: Scene[] = [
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
]
