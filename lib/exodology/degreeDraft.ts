// Exodology degree path (draft). Every course below beyond the four online courses is a proposal:
// nothing here is offered yet or earns college credit. Text is adapted from the draft four course
// outline and course catalog for the Exodology page and the advisor planner.

export type Concentration = 'housing' | 'enterprise' | 'building' | 'people' | 'open'
export type Kind = 'core' | 'foundation' | 'elective' | 'program' | 'gened' | 'free' | 'coop'

export type DraftCourse = {
  code: string
  title: string
  kind: Kind
  credits: number
  /** One line on what it is */
  line: string
  /** Modules or topics, in order */
  topics?: string[]
  /** The main piece of work students produce */
  work?: string
  /** Core courses it feeds (foundations) */
  feeds?: string[]
  /** Prerequisites: every inner list must be met by one of its codes */
  needs?: string[][]
  concentration?: Concentration
  /** Live on Projxodus today as an online course */
  online?: boolean
  length?: string
}

export const CONCENTRATIONS: Record<Exclude<Concentration, 'open'>, string> = {
  housing: 'Housing and Community Development',
  enterprise: 'Social Enterprise and Philanthropy',
  building: 'Regenerative Building',
  people: 'People, Power and Place',
}

export const CORE: DraftCourse[] = [
  {
    code: 'EXO 101', title: 'Foundations of Exodology', kind: 'core', credits: 3, online: true, length: '6 weeks',
    line: 'Who does this system serve, and who does it leave out?',
    topics: ['Home Story', 'Thinking in systems', 'Did it serve its people?', 'The environment and the home', 'Ethics with people, not for them', 'Listening first', 'Writing for real readers', 'Practitioner voices'],
    work: 'A Home Story and part 1 of your Exodology Model paper.',
  },
  {
    code: 'EXO 201', title: 'Applied Exodology', kind: 'core', credits: 3, online: true, length: '8 weeks', needs: [['EXO 101']],
    line: 'How does a home actually get built?',
    topics: ['One tiny home', 'Seeing by hand', 'Plan, section, elevation', 'Three dimensions', 'How buildings are organized', 'The wood frame', 'Comfort without waste', 'Codes and safety', 'Material list and cost', 'Food and water at home'],
    work: 'One tiny home drawn every way, a building notebook and a costed material list.',
  },
  {
    code: 'EXO 301', title: 'Strategic Exodology', kind: 'core', credits: 3, online: true, length: '10 weeks', needs: [['EXO 201']],
    line: 'How do we pay for it, govern it and keep it safe?',
    topics: ['Reading the money', 'Money over time', 'The development cycle', 'The project budget', 'Affordable housing finance', 'Nonprofits and cooperatives', 'Fundraising and grants', 'Comparing materials over their whole life', 'Circular stewardship', 'Risk, approvals and do no harm'],
    work: 'A feasibility report on a real local site and a draft nonprofit or cooperative plan.',
  },
  {
    code: 'EXO 401 I', title: 'Exodology Research and Capstone I', kind: 'core', credits: 3, online: true, length: '15 weeks online', needs: [['EXO 301']],
    line: 'Can we lead a real project with the people it serves?',
    topics: ['Pick the project', 'Learning plan', 'Listening in the field', 'Midpoint report'],
    work: 'A live Projxodus initiative, led as a team with a weekly coach.',
  },
  {
    code: 'EXO 401 II', title: 'Exodology Research and Capstone II', kind: 'core', credits: 3, length: 'One semester', needs: [['EXO 401 I']],
    line: 'The capstone continues: design with residents and present in public.',
    topics: ['Design with residents', 'Stewardship proposal', 'Community showcase'],
    work: 'A community showcase, a final paper and a public portfolio.',
  },
]

export const FOUNDATIONS: DraftCourse[] = [
  { code: 'EXF 110', title: 'Drawing to Notice', feeds: ['EXO 201'], line: 'Students learn to see a place by drawing it.', topics: ['Line, lettering and quick sketches', 'Drawing a room and a street from life', 'Simple paper models'], work: 'A sketchbook of one neighborhood block.' },
  { code: 'EXF 120', title: 'Design Thinking for Communities', feeds: ['EXO 101', 'EXO 401'], line: 'A fast loop of listening, framing and testing with real people.', topics: ['Observing and interviewing', 'Framing the problem with the people who have it', 'Rough prototypes and quick feedback'], work: 'A one page problem statement written with a resident.' },
  { code: 'EXF 130', title: 'Math for Builders', feeds: ['EXO 201', 'EXO 301'], line: 'The math a job site and a budget actually use.', topics: ['Measuring, area and volume', 'Slopes, ratios and unit costs', 'Simple interest and loan payments'], work: 'A material takeoff and cost for one small room.' },
  { code: 'EXF 140', title: 'Tools and Site Safety', feeds: ['EXO 201', 'EXO 401'], line: 'Working safely with tools and with volunteers.', topics: ['Hand and power tools, protective gear', 'Reading a site for hazards', 'Supervising volunteers safely'], work: 'A safety plan for a one day volunteer build.' },
  { code: 'EXF 150', title: 'Food, Water and Energy at Home', feeds: ['EXO 201'], line: 'What one household can grow, save and produce.', topics: ['Small growing systems, soil and hydroponic', 'Rainwater and saving water', 'Efficient heating, cooling and solar basics'], work: 'A plan for one home to cut a utility bill or grow some of its food.' },
  { code: 'EXF 160', title: 'Money Basics for Changemakers', feeds: ['EXO 301'], line: 'Personal and project money in plain terms.', topics: ['Budget and net worth', 'Reading a simple financial statement', 'Spreadsheet skills for a project budget'], work: 'A one year budget for a small community project.' },
  { code: 'EXF 170', title: 'Starting Something', feeds: ['EXO 401'], line: 'Testing an idea before building it.', topics: ['Who has the problem, and how do you know?', 'A one page mission and business model', 'A five minute pitch'], work: 'Ten conversations logged, and a pitch based on what they taught.' },
  { code: 'EXF 180', title: 'Giving and Nonprofit Basics', feeds: ['EXO 301'], line: 'How nonprofits work and how to judge one.', topics: ['Legal forms and what a board does', 'Ethical fundraising', 'Reading a nonprofit’s public filings'], work: 'A short review of one local nonprofit’s finances and governance.' },
  { code: 'EXF 185', title: 'Grant Writing Workshop', feeds: ['EXO 301', 'EXO 401'], line: 'Asking for money clearly and honestly.', topics: ['Finding the right funder', 'Need statement, plan and budget', 'Reporting back to a funder'], work: 'A two page grant request for a real initiative.' },
  { code: 'EXF 190', title: 'Organizing with Neighbors', feeds: ['EXO 101', 'EXO 401'], line: 'Bringing people together to act.', topics: ['One on one conversations and finding shared interests', 'Running a fair meeting', 'Sharing decisions and handling conflict'], work: 'Plan and run one small neighborhood meeting.' },
  { code: 'EXF 195', title: 'Dignity-Centered Practice', feeds: ['EXO 101', 'EXO 401'], line: 'Working with people in hard moments.', topics: ['Listening without judgment', 'Privacy, consent and names', 'Knowing when and how to refer someone for help'], work: 'A personal practice guide to follow in fieldwork.' },
  { code: 'EXF 198', title: 'How Local Approvals Work', feeds: ['EXO 301'], line: 'How a project gets permission to happen.', topics: ['Zoning, variances and site plan review', 'Public hearings and public comment', 'Following one real local case'], work: 'A timeline map of the approvals one real project needs.' },
].map((c) => ({ ...c, kind: 'foundation' as const, credits: 1, length: 'About 3 weeks, pass or fail' }))

const E = (code: string, title: string, concentration: Concentration, needs: string[][], line: string, topics: string[], work: string): DraftCourse =>
  ({ code, title, kind: 'elective', credits: 3, concentration, needs, line, topics, work, length: 'About 14 weeks' })

export const ELECTIVES: DraftCourse[] = [
  E('EXO 310', 'Affordable Housing Finance', 'housing', [['EXO 301']], 'How affordable homes actually get paid for.', ['Why affordable housing rarely pays for itself, and the size of the gap', 'Tax credits and how investors use them', 'Vouchers, care waivers and rent that follows the person', 'Land trusts, cooperatives and limited equity ownership', 'Stacking grants, loans and donations into one budget'], 'A funding plan that closes the gap on a real project budget, such as Riverknoll Renewal.'),
  E('EXO 315', 'Land, Zoning and Approvals', 'housing', [['EXO 301']], 'From an empty lot to a permit.', ['How land is found, valued and bought, including city owned lots', 'Reading a zoning code and a zoning map', 'Variances, special permits and site plan review', 'Public hearings, neighbors’ concerns and how to answer them', 'Environmental review and utilities'], 'An approvals package for one real site: what is allowed, what needs permission, and a timeline.'),
  E('EXO 320', 'Homes for Every Age', 'housing', [['EXO 201']], 'Designing homes people can stay in as they age.', ['Aging in place and what makes a home unsafe', 'Universal design: entries, baths, stairs and lifts', 'Live in care and shared homes', 'Paying for care and paying for housing are different problems', 'Designing with older residents, not just for them'], 'A design review of a real senior home plan, done with at least two older adults.'),
  E('EXO 325', 'Rehab and Reuse', 'housing', [['EXO 201']], 'Saving buildings and materials instead of replacing them.', ['Surveying an old building: structure, moisture, hazards', 'Lead, asbestos and when to call a professional', 'Saving appliances, fixtures and materials', 'Adapting buildings to new uses', 'Costing rehab against new construction'], 'A rehab or rebuild study of one real building, with a salvage list.'),
  E('EXO 330', 'Nonprofit Formation and Governance', 'enterprise', [['EXO 301']], 'Starting a mission driven organization the right way.', ['Choosing a legal form: nonprofit, cooperative, benefit company', 'Incorporation and tax exempt status, step by step', 'Bylaws, boards and conflicts of interest', 'Including residents in governance', 'Annual filings and open reporting'], 'A formation packet for a real initiative: mission, draft bylaws, board plan and first year calendar.'),
  E('EXO 335', 'Fundraising and Grants', 'enterprise', [['EXF 185', 'EXO 301']], 'Raising money and keeping trust.', ['Who gives and why', 'Grants from foundations and government', 'Community events and small donors', 'Crowdfunding and in kind gifts of materials and labor', 'Thanking, reporting and never overpromising'], 'A twelve month fundraising plan and one complete grant application.'),
  E('EXO 340', 'Mission-Driven Business Models', 'enterprise', [['EXO 301']], 'Earning income that keeps a mission alive.', ['Social enterprise models and their trade offs', 'Cooperatives and shared ownership', 'Pricing for people with little money', 'Circular models: reuse, repair and take back', 'When to stay small'], 'A business model and five year budget for a social enterprise tied to an initiative.'),
  E('EXO 345', 'Measuring Impact Honestly', 'enterprise', [['EXO 301']], 'Knowing whether the work helped.', ['Choosing what to count, and what not to', 'Surveys and interviews done with residents', 'Before and after comparisons and their limits', 'Sharing results that are not flattering', 'Open data on a public platform'], 'An impact report for a real initiative, with its data published openly.'),
  E('EXO 350', 'Leading Volunteer and Co-op Builds', 'building', [['EXO 201'], ['EXF 140']], 'Running a build where most of the hands are unpaid or learning.', ['Breaking a build into tasks volunteers can do', 'Scheduling, supervision and paid crew leads', 'Safety, insurance and liability', 'Training apprentices on the job', 'Keeping volunteers coming back'], 'A build plan for one real project: tasks, crew sizes, supervision, safety and a training schedule.'),
  E('EXO 355', 'Low-Cost and Alternative Building Systems', 'building', [['EXO 201']], 'Comparing ways to build walls, floors and roofs.', ['Wood frame as the baseline', 'Dry stack and block systems', 'Insulated concrete forms and panel systems', 'Prefab and modular', 'Choosing by cost, skill needed, durability, fire safety and supply'], 'A side by side comparison of two systems for one real design, with costs.'),
  E('EXO 360', 'Neighborhood Food, Water and Energy', 'building', [['EXO 201']], 'Systems shared across a block, not just one home.', ['Community gardens and shared growing', 'Water reuse and storm water', 'Shared solar and heat', 'Who owns and maintains shared systems', 'Planning with neighbors'], 'A shared systems plan for a real block or housing site.'),
  E('EXO 365', 'Materials Life Cycle Lab', 'building', [['EXO 301']], 'Measuring what materials really cost the world over their whole life.', ['Life cycle basics: making, moving, using, ending', 'Material flow: where things come from and where they go', 'Reading published life cycle studies', 'Local sourcing and transport', 'Turning results into design choices'], 'A life cycle comparison that changes one decision in a real design.'),
  E('EXO 370', 'Organizing and Tenant Rights', 'people', [['EXO 101'], ['EXF 190']], 'Helping residents act together.', ['The history of tenant movements', 'Housing law basics for renters', 'Building a tenant group and choosing goals', 'Negotiating with owners and institutions', 'Keeping a group going after the first win'], 'An organizing plan written with a real resident group.'),
  E('EXO 375', 'Participatory Design Studio', 'people', [['EXO 201']], 'Residents and students design a real space together.', ['Setting up fair design sessions', 'Tools anyone can use: models, maps, photos, drawings', 'Turning many voices into one design', 'Checking the design back with residents', 'Presenting together'], 'A design made with residents, presented by students and residents side by side.'),
  E('EXO 380', 'Dignity-Centered Practice', 'people', [['EXO 101'], ['EXF 195']], 'Working with people facing housing loss, illness, crisis or old age.', ['What housing loss does to people', 'Listening, privacy and consent in depth', 'Working with social workers and care providers', 'Protecting people from being displaced by a project', 'Caring for yourself in hard work'], 'A field placement journal and a practice plan reviewed by a mentor.'),
  E('EXO 385', 'Public Storytelling and Open Initiatives', 'people', [['EXO 101']], 'Telling a project’s story honestly and running it in the open.', ['Writing for neighbors, officials and funders', 'Photos and stories with permission', 'Keeping every version of the work public', 'Media interviews and public comment', 'Answering criticism openly'], 'A public initiative page for a real project, with its story, versions and sources.'),
  E('EXO 390', 'Special Topics', 'open', [], 'Changes with current needs, for example disaster recovery, student housing or rural homes.', [], 'Set by the topic each time it runs.'),
  E('EXO 399', 'Independent Study', 'open', [], 'A student designed deep dive with a faculty mentor.', [], 'A paper, a design or a public project.'),
]

const P = (code: string, title: string): DraftCourse => ({ code, title, kind: 'program', credits: 3, line: 'An existing course from another college.' })
export const PROGRAM: DraftCourse[] = [
  P('PRG 1', 'Financial accounting'), P('PRG 2', 'Principles of microeconomics'), P('PRG 3', 'Statistics'), P('PRG 4', 'Design thinking and concept development'),
  P('PRG 5', 'Drawing or design foundations'), P('PRG 6', 'Fundamentals of building systems'), P('PRG 7', 'Business ethics'), P('PRG 8', 'Real estate development'),
  P('PRG 9', 'Sustainable built environment'), P('PRG 10', 'Circular or applied entrepreneurship'),
]

export const REQUIREMENTS: { kind: Kind; label: string; credits: number; note: string }[] = [
  { kind: 'gened', label: 'General education', credits: 40, note: 'Writing, a first year seminar, math, science and liberal arts' },
  { kind: 'core', label: 'Exodology core', credits: 15, note: 'EXO 101, 201, 301 and 401 I and II' },
  { kind: 'foundation', label: 'Foundations', credits: 6, note: 'Any six one credit EXF courses' },
  { kind: 'program', label: 'Program courses', credits: 30, note: 'Ten existing courses in business, design, building and sustainability' },
  { kind: 'elective', label: 'Exodology electives', credits: 18, note: 'Six upper level EXO courses, at least four in one concentration' },
  { kind: 'free', label: 'Free electives', credits: 12, note: 'Anything, including a minor' },
]
export const TOTAL_CREDITS = 121
export const COOP_TERMS = 2

export const ALL_DRAFT: DraftCourse[] = [...CORE, ...FOUNDATIONS, ...ELECTIVES, ...PROGRAM]
export const byCode = new Map(ALL_DRAFT.map((c) => [c.code, c]))

/** Terms of the sample four year plan, in order */
export const TERMS = [
  { id: 'y1f', label: 'Year 1 Fall' }, { id: 'y1s', label: 'Year 1 Spring' },
  { id: 'y2f', label: 'Year 2 Fall' }, { id: 'y2s', label: 'Year 2 Spring' }, { id: 'y2u', label: 'Summer after Year 2', summer: true },
  { id: 'y3f', label: 'Year 3 Fall' }, { id: 'y3s', label: 'Year 3 Spring' }, { id: 'y3u', label: 'Summer after Year 3', summer: true },
  { id: 'y4f', label: 'Year 4 Fall' }, { id: 'y4s', label: 'Year 4 Spring' },
] as const
export type TermId = (typeof TERMS)[number]['id']

/** A slot in a plan: a catalog course, or a placeholder such as a general education course */
/** waived: the student chose to take it without its recommended prerequisite */
export type PlanItem = { id: string; code?: string; title: string; kind: Kind; credits: number; term: TermId; done: boolean; waived?: boolean }

const g = (title: string, credits = 3): Omit<PlanItem, 'id' | 'term' | 'done'> => ({ title, kind: 'gened', credits })
const f = (): Omit<PlanItem, 'id' | 'term' | 'done'> => ({ title: 'Free elective', kind: 'free', credits: 3 })
const c = (code: string): Omit<PlanItem, 'id' | 'term' | 'done'> => { const x = byCode.get(code)!; return { code, title: x.title, kind: x.kind, credits: x.credits } }

/** The sample plan from the draft: 121 credits over four years with two co-op terms */
export function samplePlan(): PlanItem[] {
  const rows: [TermId, Omit<PlanItem, 'id' | 'term' | 'done'>[]][] = [
    ['y1f', [g('First year writing'), g('First year seminar', 1), c('EXO 101'), g('Math'), g('General education'), c('EXF 120'), c('EXF 190')]],
    ['y1s', [c('PRG 1'), c('PRG 2'), g('Environment and society'), g('General education'), c('EXF 130'), c('EXF 160'), c('EXF 110')]],
    ['y2f', [c('EXO 201'), c('PRG 5'), c('PRG 4'), g('Science'), g('General education')]],
    ['y2s', [c('PRG 6'), c('PRG 7'), g('General education'), g('General education'), f()]],
    ['y2u', [{ title: 'Co-op 1: builder, nonprofit, housing agency or community group', kind: 'coop', credits: 0 }]],
    ['y3f', [c('EXO 301'), c('PRG 8'), c('PRG 9'), c('EXO 320'), g('General education')]],
    ['y3s', [c('PRG 10'), c('PRG 3'), c('EXO 310'), c('EXO 315'), g('General education')]],
    ['y3u', [{ title: 'Co-op 2, or a startup accelerator with your own initiative', kind: 'coop', credits: 0 }]],
    ['y4f', [c('EXO 401 I'), c('EXO 325'), g('General education'), f(), f(), c('EXF 140')]],
    ['y4s', [c('EXO 401 II'), c('EXO 335'), c('EXO 350'), g('General education'), f()]],
  ]
  let n = 0
  return rows.flatMap(([term, items]) => items.map((x) => ({ ...x, id: `s${n++}`, term, done: false })))
}
