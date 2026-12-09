import type { ExpandedExodologyLesson } from './types'

const lesson: ExpandedExodologyLesson = {
  id: 'f-m6-l2',
  title: 'When Water Systems Fail',
  duration: '20 min',
  type: 'instruction',
  content: {
    introduction: `Water system failures have become increasingly visible, from Flint to Jackson to Cape Town.

The previous lesson mapped the dependencies of centralized water systems. This lesson looks at what happens when those dependencies break. Each of the three cases below is widely documented, and each failed in a different way: through a policy decision, through drought, and through flooding on top of long neglect. Read together, they show that water crises are rarely purely technical. They are shaped by budgets, institutions, history and power.

Following the case study approach in the Academic Style Guide, each case is read for its context, the actors involved, how the failure unfolded, and who bore the costs. The final section draws out the common patterns and the warning signs that an exit window may be opening or closing.`,

    sections: [
      {
        title: 'Flint, Michigan',
        content: `In 2014, Flint switched water sources to save money. The new source was more corrosive and lacked corrosion control treatment, so lead leached from old pipes into the water. Infrastructure failure combined with governance failure and environmental racism. Years later, residents still don't trust tap water.

**Context.** Flint, a majority Black city, had lost much of its population and industrial base and was under the control of a state appointed emergency manager when, in April 2014, it began drawing water from the Flint River as a temporary measure while a new regional pipeline was built.

**How the failure unfolded.** The river water was more corrosive than the previous supply, and it was not treated with the corrosion control that would have protected old pipes. Lead leached from service lines into homes. Residents complained about the color, smell and taste of their water for many months, and those complaints were widely dismissed. Independent testing by researchers and residents, and a study by local pediatrician Mona Hanna-Attisha showing rising blood lead levels in children, eventually forced officials to acknowledge the problem. The city switched back to its earlier supply in October 2015.

**Governance and justice.** Local democratic control had been suspended, so residents had little voice in the decision. A 2017 report by the Michigan Civil Rights Commission concluded that systemic racism played a role in how the crisis was created and handled.

**Lasting harm.** Lead exposure has long term effects, especially for children, and pipe replacement took years. The loss of trust noted in the original text is itself a lasting cost: people who stop trusting public water may rely on bottled water at great expense. For Exodology, Flint shows how people with low exit capability can be trapped in a failing system with no way to leave and no voice to change it.`
      },
      {
        title: 'Cape Town, South Africa',
        content: `Multiyear drought depleted reservoirs. "Day Zero" announced, the day taps would be turned off. Aggressive conservation reduced consumption 50%. Wealthy residents installed private storage while poorer households, many relying on shared standpipes, bore the hardest restrictions. Day Zero was ultimately avoided.

**Context.** Cape Town relies mainly on surface reservoirs filled by winter rain. A severe drought from around 2015 to 2018 drew those reservoirs down sharply while the city's population continued to grow.

**How the crisis unfolded.** In early 2018 the city announced a projected "Day Zero" on which most household taps would be shut off and residents would collect a daily ration from collection points. The announcement shocked residents into action. Strict limits on household use, steep tariffs, pressure reduction and public campaigns cut consumption dramatically. Day Zero was repeatedly postponed and, with the return of winter rains, never arrived.

**Who bore the costs.** The averted crisis was not experienced equally. Households with money drilled private boreholes or bought storage tanks, partly exiting the shared system. Many residents of informal settlements already depended on shared standpipes and had little room to cut use further, while devices limiting household flow were used to enforce restrictions. Inequalities rooted in apartheid era spatial planning shaped who could adapt.

**Lessons for exit.** Cape Town shows that collective demand reduction can be a powerful response, achieved without anyone leaving the system. It also shows a risk: when the wealthy secure private alternatives, they may have less stake in the shared system, a pattern that raises questions of residual duty.`
      },
      {
        title: 'Jackson, Mississippi',
        content: `Flooding disabled the treatment plant, leaving much of the city's roughly 150,000 residents without reliable running water. Decades of underinvestment, population loss reducing tax base, and climate events created compounding failure.

**Context.** Jackson is Mississippi's capital and a majority Black city. Over several decades it lost population, much of it to surrounding suburbs, which shrank the tax and rate base needed to maintain an aging system. The city had faced repeated boil water notices and federal concerns about water quality for years before the acute crisis.

**How the failure unfolded.** In August 2022, flooding of the Pearl River disrupted operations at the city's main treatment plant, which was already struggling. Water pressure collapsed across much of the city, and residents were left without reliable running water for days. Schools and businesses closed, and bottled water was distributed. An earlier winter storm in 2021 had also left many residents without water for weeks.

**Compounding failure.** No single cause explains Jackson. Underinvestment left little margin; population loss reduced revenue; disputes among city, state and federal authorities slowed repairs; and an extreme weather event pushed the weakened system past its limit. In late 2022 a federal court appointed an interim third party manager to oversee the system.

**Lessons for exit.** Jackson illustrates how exit by some can weaken the system for those who remain. When residents with resources move away, the people left behind inherit a larger share of the costs of an aging system. This is a central concern of the Principle of Distributive Justice and of residual duty.`
      },
      {
        title: 'Patterns',
        content: `Infrastructure age, governance failures, environmental justice issues, climate stress as threat multiplier, slow motion crises before acute events, and loss of trust once broken.

Each of these patterns appears in at least two of the three cases.

1. **Infrastructure age.** Old lead pipes in Flint and an aging treatment plant in Jackson turned manageable stresses into crises.
2. **Governance failures.** Suspended local control in Flint, slow and divided responses in Jackson, and debates over planning in Cape Town all shaped outcomes as much as the physical systems did.
3. **Environmental justice issues.** In every case, low income and Black residents bore a disproportionate share of the harm, and often had the least power to be heard.
4. **Climate stress as threat multiplier.** A threat multiplier does not create a crisis on its own but makes existing weaknesses worse. Drought in Cape Town and flooding in Jackson struck systems that were already vulnerable.
5. **Slow motion crises before acute events.** Each acute moment was preceded by warning signs: resident complaints, repeated boil water notices, falling reservoir levels, deferred maintenance.
6. **Loss of trust once broken.** Trust in public water is quick to lose and slow to rebuild, and its loss drives people toward costly private alternatives.

**Recognizing warning signs.** For Exodology, the slow motion phase is the exit window: the period when planned action is still possible. Warning signs include repeated boil water notices, dismissed complaints, shrinking budgets, deferred maintenance and declining source levels. Recognizing them early allows a soft exodus, such as storage, testing and community organizing, alongside pressure for reform, rather than a hard exodus forced by an emergency.`
      },
      {
        title: 'Implications for Exit',
        content: `These cases complicate any simple story about leaving failing systems.

**Exit is unequal.** The people most harmed in Flint, Cape Town and Jackson were often those with the least exit capability. Those who could leave, by moving away or installing private supplies, often did. Exit equity asks whether exit opportunities are open to everyone, or only to those with money.

**Exit can weaken what remains.** When wealthier users leave a shared system, revenue and political attention can follow them out. Ethical exit therefore includes residual duty: continuing to support investment, repair and accountability for those who stay.

**Voice and exit work together.** In each case, residents, researchers and advocates who documented problems and demanded action were essential to recovery. Leaving well often means building alternatives while also pressing the existing system to improve.`
      }
    ],
    keyTakeaways: [
      'Water failures combine infrastructure, governance, and environmental factors',
      'Environmental justice shapes who experiences water crises',
      'Climate change acts as threat multiplier',
      'Acute water crises are usually preceded by slow motion warning signs that open an exit window',
      'Exit by those with resources can weaken shared systems, creating residual duties to those who remain'
    ],
    references: [
      {
        author: 'Hanna-Attisha, Mona',
        title: "What the Eyes Don't See: A Story of Crisis, Resistance, and Hope in an American City",
        year: 2018,
        publisher: 'One World',
        relevance: 'First hand account by the pediatrician whose research exposed rising lead levels in Flint children.',
        url: 'https://openlibrary.org/works/OL19742800W'
      },
      {
        author: 'Clark, Anna',
        title: 'The Poisoned City: Flint\'s Water and the American Urban Tragedy',
        year: 2018,
        publisher: 'Metropolitan Books',
        relevance: 'Journalistic history of the Flint crisis, linking infrastructure failure to governance and urban decline.',
        url: 'https://openlibrary.org/works/OL19746483W'
      },
      {
        author: 'Bullard, Robert D.',
        title: 'Dumping in Dixie: Race, Class, and Environmental Quality',
        year: 1990,
        publisher: 'Westview Press',
        relevance: 'Foundational environmental justice study showing how environmental harms concentrate in Black and low income communities.',
        url: 'https://openlibrary.org/works/OL3953150W'
      }
    ]
  },
  learningObjectives: [
    'Analyze Flint, Cape Town, and Jackson as case studies',
    'Identify common patterns',
    'Recognize warning signs',
    'Evaluate how unequal exit capability shapes who is harmed when water systems fail'
  ],
  keyTerms: [
    { term: 'Threat Multiplier', definition: 'A pressure, such as climate stress, that does not cause a crisis on its own but worsens existing weaknesses.' },
    { term: 'Environmental Justice', definition: 'The fair distribution of environmental benefits and harms, and fair participation in decisions about them, regardless of race or income.' },
    { term: 'Exit Window', definition: 'The period when exit is possible before collapse becomes inevitable.' },
    { term: 'Exit Equity', definition: 'Equal access to exit opportunities across different groups.' },
    { term: 'Residual Duty', definition: 'Continuing ethical obligations to those who remain in systems we have left.' }
  ]
}

export default lesson
