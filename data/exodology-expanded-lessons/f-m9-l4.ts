import type { ExpandedExodologyLesson } from './types'

const lesson: ExpandedExodologyLesson = {
  "id": "f-m9-l4",
  "title": "Barrier Assessment Tool",
  "duration": "20 min",
  "type": "interactive",
  "content": {
    "introduction": "Assess your own barriers to exit across different systems.\n\nKnowing a system no longer serves you is rarely enough to leave it. Something holds you in place, and it is often not what you would guess. This tool helps you name those barriers honestly, so you can work on the one that matters most instead of all of them at once.\n\nNothing here is a judgment. Barriers are normal, and many of them exist for good reasons, like caring for family or paying off a loan. Seeing them clearly is the first step to planning around them.",
    "gameType": "guided-exercise",
    "steps": [
      {
        "instruction": "Choose a system you might want to exit",
        "prompt": "Select: employment, housing, food system, energy system, or other",
        "guidance": "Pick one that has been on your mind. Write one sentence on why it no longer serves you.",
        "example": "Housing: rent takes more than half of my income and my lease ties me to a landlord who does not fix things."
      },
      {
        "instruction": "Assess psychological barriers",
        "prompt": "Rate 1 to 5: Status quo bias, identity attachment, fear of unknown, learned helplessness",
        "guidance": "Status quo bias is preferring what you know. Identity attachment is when the system is part of who you think you are. Learned helplessness is believing nothing you do will change it.",
        "tip": "High scores here often drop fast once you see one example of someone like you who made the change."
      },
      {
        "instruction": "Assess social barriers",
        "prompt": "Rate 1 to 5: Relationship ties, cultural norm pressure, potential stigma, information gaps",
        "guidance": "Ask who would be affected if you left, who would judge you, and what you simply do not know yet.",
        "tip": "Information gaps are the easiest barrier to close. A few conversations can drop that score by two points."
      },
      {
        "instruction": "Assess economic barriers",
        "prompt": "Rate 1 to 5: Debt obligations, benefit dependencies, credential limits, exit costs",
        "guidance": "Benefit dependencies include health insurance, housing or aid tied to a job or school. Credential limits are when the work you could do next needs a license or degree you do not have yet.",
        "tip": "Economic barriers are rarely solved alone. Shared housing, cooperatives and community funding exist because pooling lowers the cost of leaving."
      },
      {
        "instruction": "Identify the biggest barrier",
        "prompt": "Which single barrier is most significant? What would it take to address it?",
        "guidance": "Pick the one barrier that, if it shrank, would make the others easier. Write one concrete action and who could help with it.",
        "example": "Biggest barrier: fear of the unknown. Action: visit two housing cooperatives this month and ask members what the first year was like.",
        "tip": "Set a date. A barrier with an action and a date on it is already smaller."
      }
    ],
    "synthesis": "You named what holds you in place across mind, relationships and money, and chose the one barrier to work on first. Exodology takes barriers seriously because ignoring them is how exits fail. The aim is not to push past them alone, but to find the people and plans that make them smaller.",
    "completionRequirement": "Complete full assessment"
  },
  "learningObjectives": [
    "Name psychological, social and economic barriers to exit",
    "Rate barriers honestly for one real system",
    "Choose one barrier and a concrete action to address it"
  ],
  "keyTerms": [
    {
      "term": "Status quo bias",
      "definition": "The tendency to prefer things as they are, even when a change would leave you better off."
    },
    {
      "term": "Learned helplessness",
      "definition": "Coming to believe your actions cannot change your situation, often after repeated setbacks."
    }
  ]
}

export default lesson
