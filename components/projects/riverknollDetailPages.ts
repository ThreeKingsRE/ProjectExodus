// The pages behind section 6 of Riverknoll Renewal (Stef, Dec 21): cost comparisons, RIT's housing money,
// RIT's stated reasons weighed against the numbers, and news links. No pitch deck or financial model here.
// Figures checked Dec 21, 2026 at each linked source. Estimates and conversions are marked as ours.
// The story text itself lives in the initiative's data, with one link to each of these pages.
export const RIVERKNOLL_DETAIL_PAGES: { id: string; title: string; label: string; blocks: string[] }[] = [
  {
    id: "costs",
    title: "What it would cost, next to RIT’s own housing",
    label: "What it would cost, next to RIT’s own housing",
    blocks: [
      "| Project | Beds | Reported cost | A bed, in 2026 dollars (our conversion) |\n| --- | --- | --- | --- |\n| [Global Village, new build, 2010](https://www.rit.edu/news/rit-celebrates-opening-global-village) | 414 | $57M | about $249,000 |\n| [The Lodge in Henrietta, private new build of wood-frame townhouses, 2017](https://christa.com/project/riverwood-student-housing-the-lodge/) | 687 | $44M | about $97,000 |\n| [University Commons, new build, 1998 to 2001](https://www.wilmorite.com/wp-content/uploads/2023/02/RIT-University-Commons.pdf) | 864 | $17.7M | about $51,000 |\n| [Riverknoll renovation RIT planned in 2019](https://www.dasny.org/sites/default/files/inline-files/RIT%202019%20Financing%20Type%20I%2009.10.19%20SES.pdf) | 497 | $28M | about $81,000 |\n| [Residence hall refresh, 13 halls, 2022 to 2026](https://www.rit.edu/news/refreshed-residence-halls-ready-students) | 3,000 to 3,500 | $50M | about $15,000 to $18,000, a lighter refresh |\n| Riverknoll Renewal, our plan (model v25) | 497 | about $71.6M all in | about $144,000, which is $243 a sq ft to build and about $422 all in |",
      "We brought older costs to 2026 dollars with the [ENR Building Cost Index](https://www.oregon.gov/das/Risk/Documents/RiskReport-BuildingCostIndex.pdf). New buildings and renovations aren’t like for like, and the private projects report a builder’s price, so read each row with its type in mind.",
      "[Compare the 2031 housing options](https://www.projxodus.com/community/projects/riverknoll-renewal/preview/riverknoll-2031-444-744-keep-open)"
    ],
  },
  {
    id: "rit-money",
    title: "What RIT takes in and spends",
    label: "What RIT takes in and spends",
    blocks: [
      "| From RIT’s audited statements, years ending June 30 | 2026 | 2025 |\n| --- | --- | --- |\n| Operating revenue | $778.7M | $794.5M |\n| Housing and dining sales | $112.1M | $108.0M |\n| Operating expenses | $769.9M | $759.0M |\n| Operating surplus | $8.7M | $35.5M |\n| Endowment | $1.68B | $1.48B |\n| Total net assets | $2.48B | $2.28B |\n| Long-term debt owed | $377.7M | $390.3M |",
      "Source: [RIT’s FY2026 audited financial statements](https://www.rit.edu/controller/sites/rit.edu.controller/files/2026-11/FY2026%20RIT%20Financial%20Statements%20Signed.pdf). They report housing and dining together and don’t mention Riverknoll.",
      "RIT is still spending on its other housing. Its [October 2026 capital budget](https://www.rit.edu/fa/sites/rit.edu.fa/files/October%202026%20Capital%20Listing.pdf) lists $14.5M for residence hall masonry, $7M for residence hall roofs, $7.7M for smart locks and $13M for an NTID residence hall renovation. It has no line for Riverknoll and no new residence hall."
    ],
  },
  {
    id: "riverknoll-income",
    title: "What Riverknoll brings in",
    label: "What Riverknoll brings in",
    blocks: [
      "RIT doesn’t publish what Riverknoll earns or costs to run. At this year’s [RIT housing rates](https://www.rit.edu/housing/rates), a townhouse room is $6,184 to $7,164 a year, and those rates went up 5% to 7.5% this year ([Reporter](https://reporter.rit.edu/9010/campus/out-of-budget/)). If Riverknoll’s 444 beds were full at those rates, it would bring in roughly $2.7M to $3.2M a year, under 3% of RIT’s housing and dining sales (our estimate)."
    ],
  },
  {
    id: "rit-reasons",
    title: "What RIT has said, and how it holds up",
    label: "What RIT has said, and how it holds up",
    blocks: [
      "“Continued investment in the complex is neither feasible nor sustainable.” That’s the one reason in RIT’s November 9 emails, after what RIT calls an evaluation of the complex’s condition ([Reporter](https://reporter.rit.edu/8904/news/riverknoll-to-be-permanently-closed-after-2027-academic-year/), [13WHAM](https://13wham.com/news/local/rit-students-speak-out-after-university-announces-riverknoll-closure)). RIT hasn’t published that evaluation or what the repairs would cost. In 2019 RIT put a full renovation of Riverknoll at about $28M, about $40M in today’s dollars (our conversion). To be fair to RIT, its operating surplus fell from $35.5M to $8.7M last year, and its leaders have announced $6.4M of budget cuts and a cost review. Its endowment grew by about $208M over the same year, though donors restrict much of an endowment, so it can’t all be spent on housing.",
      "“Riverknoll serves upperclass students, so many current residents are expected to graduate in May.” RIT gave this to [13WHAM](https://13wham.com/news/local/rit-students-speak-out-after-university-announces-riverknoll-closure). RIT hasn’t said how many residents will still need housing after May. In our survey, about 8 in 10 people who answered live in Riverknoll now, and most said affordable housing near campus is extremely important.",
      "Affordability, RIT says, is covered by “a range of housing configurations and rental rates” and nearby off-campus options. That’s also from RIT’s statement to [13WHAM](https://13wham.com/news/local/rit-students-speak-out-after-university-announces-riverknoll-closure). On [RIT’s own rates](https://www.rit.edu/housing/rates), the closest options cost more than a $6,762 Riverknoll single: an RIT Inn double is $760 more a year, a Perkins Green two-bedroom room $1,046 more, a residence hall shared room $3,328 more and a Global Village double with a kitchen $4,536 more. Residents told reporters that off-campus places cost about twice what they pay now.",
      "RIT has planned for this since 2022. RIT’s [2022 campus master plan](https://www.rit.edu/news/rit-readies-campus-master-plan-will-guide-future-growth-and-development) called for adding “a residential facility to allow for Riverknoll to be retired.” The October 2026 capital budget has no new residence hall in it, so Riverknoll would close before the building that was meant to replace it.",
      "What would settle this: RIT’s condition evaluation and its repair estimate, what Riverknoll earns and costs each year, and RIT’s plan for the residents who need housing after May. We’ll keep asking for them, and we’ll share whatever RIT sends."
    ],
  },
  {
    id: "news",
    title: "In the news",
    label: "In the news: 6 articles",
    blocks: [
      "[Reporter: Riverknoll to be permanently closed (Nov 9, 2026)](https://reporter.rit.edu/8904/news/riverknoll-to-be-permanently-closed-after-2027-academic-year/)\n[WROC: Students concerned about the closure (Nov 10, 2026)](https://www.rochesterfirst.com/news/education/rit-will-close-riverknoll-apartment-complex-after-spring-2027/amp/)\n[WHEC: Riverknoll to close at the end of the year (Nov 10, 2026)](https://www.whec.com/top-news/rit-complex-riverknoll-to-close-at-the-end-of-academic-year/)\n[13WHAM: Students frustrated by the closure (Nov 11, 2026)](https://13wham.com/news/local/rit-students-speak-out-after-university-announces-riverknoll-closure)\n[Reporter: Riverknomore (Dec 11, 2026)](https://reporter.rit.edu/8996/news/riverknomore/)\n[Reporter: Out of Budget (Dec 15, 2026)](https://reporter.rit.edu/9010/campus/out-of-budget/)"
    ],
  },
]
