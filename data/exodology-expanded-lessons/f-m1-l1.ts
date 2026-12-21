import type { ExpandedExodologyLesson } from './types'

const lesson: ExpandedExodologyLesson = {
  id: 'f-m1-l1',
  title: 'What is Exodology?',
  duration: '20 min',
  type: 'instruction',
  content: {
    introduction: `Exodology is the systematic study of exit, how individuals, communities, and societies leave systems that no longer serve them. Unlike migration studies, which focus on movement between places, or sustainability, which focuses on improving existing systems, Exodology asks a different question: When should we leave, and how do we leave well?

The term derives from "exodus" (departure) and "logos" (study/reason). It is a new field, proposed on Projxodus, built on the idea that some systems cannot be reformed from within and have to be left. This is not about abandonment or collapse, but about intentional, ethical transition.

To be clear about what this is: Exodology, as taught in this course, is a **new field that is being established now**, on Projxodus. It has no long scholarly lineage of its own, no founding texts from past centuries and no settled body of research. What it does have is a set of older, well established fields to draw on, each of which has studied part of the problem of leaving:

- **Exit, voice and loyalty.** The economist Albert O. Hirschman's 1970 book of that name asked how people respond when a firm, organization or state declines: they can leave (exit), complain and push for change (voice), or stay out of attachment (loyalty).
- **Migration studies.** Researchers have long asked why people move. Everett S. Lee's 1966 article "A Theory of Migration," in the journal Demography, set out the familiar idea of push and pull factors and the obstacles that lie between them.
- **Transition studies.** Scholars of socio technical change study how whole systems, such as energy or transport, shift from one configuration to another over decades.
- **Resilience thinking.** Ecologists and social scientists study how systems absorb shocks, when they cross thresholds, and when transforming into something new becomes the better option.
- **Collapse studies.** Historians and archaeologists study why complex societies have broken down, and what happened to the people living in them.
- **Role exit.** Sociologists have studied how individuals leave roles, such as a profession, a marriage or a religious order, and rebuild an identity afterwards.

Exodology's aim is to bring these strands together around one practical question and to teach them to adult learners. Treat it as a working framework, open to testing and correction, rather than as an established science. When this course says "Exodology holds that...", read it as "this course proposes that...".`,

    sections: [
      {
        title: 'The Core Question of Exodology',
        content: `At its heart, Exodology addresses three interconnected questions:

1. **When is exit appropriate?** Not all systems should be exited. Some can be reformed. Exodology provides frameworks for distinguishing between systems worth saving and systems worth leaving.

2. **How do we exit ethically?** Departure has consequences, for those who leave, those who stay, and the system itself. Ethical exit minimizes harm while maximizing the potential for better alternatives.

3. **What comes after exit?** Building viable alternatives is as important as the act of leaving. Exodology studies how postexit systems can thrive.

These three questions map onto a simple sequence: **diagnose, depart, build**. They are worth taking one at a time, because each has a common failure mode.

The first question is easy to skip. People often leave because a system is frustrating, not because it has failed, and frustration is a poor guide. Hirschman's framework is useful here. He pointed out that exit and voice can work against each other: when the people who care most about quality are the first to leave, the organization loses exactly the critics who might have pushed it to improve. A good diagnosis therefore asks whether voice has been tried, whether it has any realistic chance, and what is lost if the most engaged people walk away.

The second question is about who bears the cost. Leaving a system rarely affects only the person who leaves. If a group of better off households in a town switches to private water tanks, the public water utility loses revenue and political support, and the households who cannot afford tanks may end up with a worse service. Ethical exit means looking for those knock on effects in advance.

The third question guards against leaving into nothing. An exit that removes a dependency without replacing what it provided is not a transition; it is a loss.

**Worked example.** Consider a family frustrated with a large supermarket chain. Diagnosis: the problem is price rises and a long drive, not a failure of the food supply itself. Voice is unlikely to change a national chain's pricing. Departure: they gradually move part of their spending to a local farm share and a food cooperative, while still using the supermarket for staples. Building: they join the coop's volunteer rota, which helps it survive. This is a small, partial exit, and that is typical of most real exits.

**Try it.** Pick one system you depend on (a bank, an employer, an energy supplier, a social media platform). Write one sentence answering each of the three questions. Notice which question you find hardest to answer.`
      },
      {
        title: 'What Exodology Is Not',
        content: `It's important to distinguish Exodology from related but different concepts:

**Not Collapse Studies**: Collapse is unplanned, chaotic disintegration. Exodology seeks managed transitions that prevent collapse.

**Not Survivalism**: Exodology is not about individual escape or hoarding resources. It's about collective, ethical transition.

**Not Anti System Ideology**: Exodology doesn't oppose all systems. It provides tools for evaluating when specific systems have failed their purpose.

**Not Migration Studies**: While both involve movement, migration typically means changing location within systems. Exodology addresses changing the systems themselves.

These distinctions mark differences of focus, not walls. Exodology borrows heavily from each of these fields, and it is worth being fair to them.

**Collapse studies** is a serious field, not a doom laden one. Joseph Tainter's The Collapse of Complex Societies (1988), for example, argues that societies can reach a point where adding more complexity brings diminishing returns, leaving them less able to absorb shocks. That kind of analysis is directly useful to Exodology, which asks how people can leave a failing arrangement before it breaks down around them.

**Survivalism** usually focuses on a single household preparing to ride out disaster alone. Exodology shares the interest in reducing dependence, but it treats individual preparedness as at most a starting point, because most needs (water, health care, safety) are met collectively.

**Antisystem ideology** rejects institutions as such. Exodology starts from the opposite assumption: most systems exist because they solve real problems, and leaving one is only justified when it has stopped doing so, or when a better way of meeting the same need is available.

**Migration studies** remains one of Exodology's closest neighbors. Migrants frequently are exiting a system, whether a labor market, a political regime or a place made unlivable, and migration research offers a great deal of evidence about what makes departures succeed or fail.

A simple test helps: if a question is mainly about **how a system breaks down**, it belongs to collapse studies; about **how one household gets through**, to preparedness; about **where people move**, to migration studies. If it is about **whether and how people should deliberately leave a system and what they should build instead**, it is the kind of question Exodology is trying to organize.`
      },
      {
        title: 'Historical Context',
        content: `The concept of exodus has deep historical roots. The Biblical Exodus—the departure of Israelites from Egypt—represents one of humanity's foundational narratives about leaving oppressive systems. Throughout history, we see patterns of exit:

- **The Great Migration** (1916-1970): Six million African Americans left the rural South for northern cities, exiting a system of racial oppression.
- **Moving away from industrial farming**: Some farmers and communities have shifted from industrial agriculture toward agroecology, organic and regenerative methods.
- **Energy Transitions**: Societies have repeatedly transitioned from one energy system to another—wood to coal, coal to oil, and now fossil fuels to renewables.

Exodology tries to learn from these patterns.

A few clarifications make these examples more accurate and more useful.

**The Exodus story.** Scholars debate how far the Biblical account reflects specific historical events, and archaeologists have not found direct evidence of a mass departure on the scale it describes. Its importance here is as a narrative: for centuries it has given language to people leaving oppression, including enslaved African Americans, whose spirituals drew heavily on it.

**The Great Migration.** Historians date it in slightly different ways (often from around 1910 or 1915 to 1970), and the figure of roughly six million people is widely used. Isabel Wilkerson's The Warmth of Other Suns (2010) tells the story through individual lives. It is a strong example of exit because people left a whole system of segregation, low-wage farm labor and violence, not just a place. It also shows exit's limits: many migrants met discrimination in housing and jobs in the North, a reminder that the destination system may carry its own problems.

**Moving away from industrial farming.** This is not the Green Revolution. The Green Revolution of the 1950s to 1970s was the spread of high-yielding crop varieties, synthetic fertilizer, pesticides and irrigation, in other words the spread of industrial agriculture. The shift described above is more recent: farmers and communities moving away from some industrial practices toward agroecology, organic farming and regenerative agriculture. That movement is real but still small compared with conventional farming.

**Energy transitions.** These were real, but slow and usually additive. As Vaclav Smil's Energy Transitions (2010) shows, new energy sources have typically taken many decades to become dominant, and older ones were often added to rather than replaced; the world still burns a great deal of coal, for instance. The current shift toward renewables is under way, but it is far from complete.

The common thread is that large exits took a long time, involved many partial steps, and were shaped by who could afford to move.`
      },
      {
        title: 'The Three Pillars of Exodology',
        content: `Exodology practice rests on three interconnected pillars:

**1. Literacy (Foundations)**: Understanding why systems fail, recognizing when exit is appropriate, and developing ethical frameworks for departure.

**2. Application (Applied)**: Designing and building exit capable systems, decentralized alternatives in food, water, energy, and other domains.

**3. Stewardship (Strategic)**: Guiding large scale transitions, navigating policy, ensuring equity, and maintaining stability during mass exits.

Each pillar is taught in one of the three courses.

On Projxodus, the three pillars correspond to the three learning paths: **Foundations** teaches Literacy, **Applied** teaches Application, and **Strategic** teaches Stewardship. The next lesson looks at how they fit together; here is a quick way to tell them apart.

Imagine a small town whose only grocery store has closed.

- A **Literacy** question: Why did it close, and is this a temporary problem or a sign that the town's food supply has become fragile? Is there anyone who could reopen it (a voice or reform option) before people look elsewhere?
- An **Application** question: What could the town build to meet the need, such as a cooperative store, a weekly farmers' market, or a delivery arrangement with a store in the next town? What would each cost, and who would run it?
- A **Stewardship** question: How do you make sure the new arrangement serves older residents without cars and families on low incomes, not only the people who organized it? How do you work with the county and existing businesses rather than against them?

Each pillar on its own produces a partial answer. Literacy alone gives a good diagnosis and no store. Application alone may build a store that serves only its founders. Stewardship alone may produce a fine policy with nothing practical behind it.

**Apply it.** Think back to the system you chose in the first section. Write down one Literacy question, one Application question and one Stewardship question about it. You will return to these in later lessons.`
      },
      {
        title: 'Architecture, Entrepreneurship, Philanthropy and People',
        content: `Most problems worth solving need architecture, entrepreneurship and philanthropy all at once. That is why Exodology asks every practitioner to work in four ways together. You do not have to be an architect to practice Exodology; you have to think like one about the places and systems people depend on.

**Architecture** means designing the alternative for the people who will live with it, not for ego or profit. A good design starts from real demand: how many people, what they actually need, what they already have.

**Entrepreneurship** means working out what the alternative costs, who pays and how it keeps running. A beautiful plan with no honest budget is still only an idea.

**Philanthropy** means keeping the alternative within reach of the people who need it most: volunteer labor, rescued or donated materials, community fundraising and nonprofit ownership where they fit.

**People** means doing all of this in partnership with the people the work is for. Exodologists design with people, not for them: the people who will live with the result see every plan and every number, their input changes the work, and they can help build it. When it is someone's home, it is their say.

Leave out any one of the four and the work falls short. Architecture without entrepreneurship never gets built. Entrepreneurship without philanthropy prices out the people it was meant for. Philanthropy without architecture gives people something that does not fit their lives.

The Riverknoll Renewal case study in the Research Hub shows all three on one real project: homes sized from the owner's own numbers, a cost checked against nearby builds with the funding gap stated openly, and the current tenants' demands written in as requirements.

**Apply it.** For the system you chose earlier, write one sentence each: what you would design and build, how it would be paid for, and how you would keep it affordable for the people who need it most.`
      }
    ],

    keyTakeaways: [
      'Exodology is the study of ethical exit from systems that no longer serve people or planet',
      'It differs from collapse studies, survivalism, and migration studies',
      'The discipline addresses when to exit, how to exit ethically, and what comes after',
      'Three pillars: Literacy, Application, and Stewardship',
      'Exodology is a new discipline being established now; it draws on older fields such as exit-voice-loyalty theory, migration studies, transition studies, resilience thinking and collapse studies',
      'Exit and voice can work against each other: leaving can remove the people most likely to push for reform, so reform deserves a fair hearing first',
      'Historical exits were usually slow, partial and shaped by who could afford to leave',
      'An Exodologist works through architecture, entrepreneurship, philanthropy and people at once: designing the alternative, paying for it honestly, keeping it within reach, and doing it with the people it is for'
    ],

    references: [
      {
        author: 'Hirschman, Albert O.',
        title: 'Exit, Voice, and Loyalty: Responses to Decline in Firms, Organizations, and States',
        year: 1970,
        publisher: 'Harvard University Press',
        relevance: 'The classic analysis of exit and voice as responses to decline, and of how each can strengthen or undermine the other.',
        url: 'https://openlibrary.org/works/OL2745855W'
      },
      {
        author: 'Wilkerson, Isabel',
        title: "The Warmth of Other Suns: The Epic Story of America's Great Migration",
        year: 2010,
        publisher: 'Random House',
        relevance: 'A detailed history of the Great Migration told through the lives of people who left the Jim Crow South.',
        url: 'https://openlibrary.org/works/OL15380640W'
      },
      {
        author: 'Tainter, Joseph A.',
        title: 'The Collapse of Complex Societies',
        year: 1988,
        publisher: 'Cambridge University Press',
        relevance: 'A foundational work of collapse studies, showing how rising complexity can leave societies less able to absorb shocks.',
        url: 'https://openlibrary.org/works/OL4741769W'
      },
      {
        author: 'Smil, Vaclav',
        title: 'Energy Transitions: History, Requirements, Prospects',
        year: 2010,
        publisher: 'Praeger',
        relevance: 'Shows that past energy transitions were slow, gradual and often additive, a useful corrective to simple stories of switching systems.',
        url: 'https://openlibrary.org/works/OL15692535W'
      },
      {
        author: 'Ebaugh, Helen Rose Fuchs',
        title: 'Becoming an Ex: The Process of Role Exit',
        year: 1988,
        publisher: 'University of Chicago Press',
        relevance: 'A sociological study of how individuals leave significant roles, offering an individual scale model of exit.',
        url: 'https://openlibrary.org/works/OL4280330W'
      }
    ]
  },
  learningObjectives: [
    'Define Exodology in precise terms',
    'Explain how Exodology differs from related fields',
    'Identify the three pillars of Exodology practice',
    'Recognize historical examples of system exit',
    'Name the established fields Exodology draws on and describe what each contributes'
  ],
  keyTerms: [
    {
      term: 'Exodology',
      definition: 'The study and practice of designing ethical exits from systems that no longer serve people or the planet.'
    },
    {
      term: 'System Exit',
      definition: 'A deliberate, planned departure from a dependent relationship with a system.'
    },
    {
      term: 'Exit Capability',
      definition: 'The structural capacity of individuals or communities to leave a system when needed.'
    },
    {
      term: 'Exit, Voice and Loyalty',
      definition: "Albert O. Hirschman's three responses to decline: leaving, speaking up to change things, and staying out of attachment."
    },
    {
      term: 'Push and Pull Factors',
      definition: 'In migration research, the conditions that drive people away from a place and those that draw them toward another.'
    }
  ]
}

export default lesson
