import type { ExpandedExodologyLesson } from './types'

const lesson: ExpandedExodologyLesson = {
  "id": "f-m5-l4",
  "title": "Interactive: Food System Mapping",
  "duration": "20 min",
  "type": "interactive",
  "content": {
    "introduction": "Map your own food dependencies and identify potential exit points.\n\nMost people have never traced a single meal back to where it came from. When you do, you start to see how long and fragile some of those chains are, and how much of what you eat depends on trucks, warehouses and prices you never think about.\n\nThe point is not to grow everything yourself. Very few people can, and trying alone usually fails. The point is to see where you are exposed, and to find one step, ideally with other people, that makes you and your community a little less so.",
    "gameType": "guided-exercise",
    "steps": [
      {
        "instruction": "List what you ate yesterday",
        "prompt": "Write down every food item consumed in the last 24 hours",
        "guidance": "Include snacks, drinks and anything eaten out. Note where you got each one: a store, a dining hall, a restaurant, a garden, a friend.",
        "tip": "If yesterday was unusual, use a typical day instead."
      },
      {
        "instruction": "Trace items backward",
        "prompt": "For 3 items, trace: Where did you get it? Where did the store get it? Where was it produced?",
        "guidance": "Pick one processed food, one fresh food and one drink. Labels, store staff and company websites can tell you more than you expect.",
        "example": "A bag of rice: campus store, from a regional distributor, grown in another state or country, milled and shipped by truck.",
        "tip": "Count the steps. Each one is a place where a delay or price jump can reach you."
      },
      {
        "instruction": "Identify dependencies",
        "prompt": "What systems does your food depend on? What would break first in a disruption?",
        "guidance": "Think beyond the farm: fuel, refrigeration, roads, payment systems, your own income and time to cook. Which of these failing would hit you fastest?",
        "tip": "Money is a food dependency too. For many students, a missed paycheck breaks the food chain before any truck does."
      },
      {
        "instruction": "Rate your food autonomy",
        "prompt": "On a scale of 1 to 5, how able are you to meet food needs if supply chains failed for 2 weeks?",
        "guidance": "Be honest. A 1 or 2 is normal. Note what would move you up one point: a stocked pantry, cooking skills, a neighbor to share with, a local farm or food pantry you know.",
        "tip": "Knowing where the nearest food pantry is counts. Using one is part of a healthy food system, not a failure."
      },
      {
        "instruction": "Identify one exit opportunity",
        "prompt": "What is one realistic step to increase your food autonomy?",
        "guidance": "Choose something you can start this month, and look for a version you can do with others: a shared garden plot, a buying club, a farm share split between roommates, volunteering at a pantry.",
        "example": "Riverknoll's tenants asked RIT for a permanent home for the FoodShare West pantry, and the Riverknoll Renewal plan on Projxodus accepts that as a requirement. Food security can be built into housing, not left to chance.",
        "tip": "One small shared step beats a big solo plan you never start."
      }
    ],
    "synthesis": "You traced where your food comes from, saw what it depends on, rated how exposed you are and picked one step to take. Exodology treats food as a shared system: the strongest exits from fragile food chains are the ones neighbors build together.",
    "completionRequirement": "Complete all steps to finish this lesson"
  },
  "learningObjectives": [
    "Trace food items back through their supply chains",
    "Identify the dependencies most likely to fail first",
    "Choose one shared, realistic step toward food security"
  ],
  "keyTerms": [
    {
      "term": "Food security",
      "definition": "Reliable access to enough affordable, nutritious food."
    },
    {
      "term": "Buying club",
      "definition": "A group that pools orders to buy food in bulk directly from producers or distributors at lower prices."
    }
  ]
}

export default lesson
