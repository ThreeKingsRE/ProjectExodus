import type { ExpandedExodologyLesson } from './types'

const lesson: ExpandedExodologyLesson = {
  "id": "f-m7-l4",
  "title": "Scenario Builder: Energy Exit Planning",
  "duration": "20 min",
  "type": "interactive",
  "content": {
    "introduction": "Design an energy exit strategy for a hypothetical community.\n\nPicture a small neighborhood of about forty homes, a corner store and a school, in a cold northern town. Power comes from the regional grid and most homes heat with gas. Winter outages have been getting longer, and bills keep rising. Residents have asked you to help them think through how to depend less on a grid and fuel supply they cannot control.\n\nThe goal is not to cut the community off. It is to make sure the things that matter most keep working, to bring more of the energy under the community's own control, and to do it in steps people can afford. Work through each step for this neighborhood, or for your own if you prefer.",
    "gameType": "guided-exercise",
    "steps": [
      {
        "instruction": "Assess current energy use",
        "prompt": "List major energy uses in a community: heating, cooling, lighting, cooking, transportation, industrial",
        "guidance": "Estimate which uses take the most energy over a year. In cold places heating is usually the largest by far, followed by transport. Lighting is small.",
        "tip": "Utility bills, if residents will share them, are the best data you will get."
      },
      {
        "instruction": "Identify critical loads",
        "prompt": "Which uses are critical (must continue in outage)? Which are deferrable?",
        "guidance": "Critical loads keep people safe: heat in winter, refrigeration for medicine, a phone charged, a well pump. Deferrable loads can wait a day, like laundry or charging a car.",
        "example": "For the neighborhood: heat for older residents, the school as a warming center, the store's freezers.",
        "tip": "Ask who in the community is most at risk in an outage. Their needs set the critical list."
      },
      {
        "instruction": "Evaluate local resources",
        "prompt": "What renewable resources are available? Solar, wind, hydro, biomass potential?",
        "guidance": "Look at what is actually there: south facing roofs, open land, a stream, wood waste. Also count the quickest win of all, which is using less through insulation and air sealing.",
        "tip": "Saving energy is almost always cheaper than making it. Fix the building before buying panels."
      },
      {
        "instruction": "Design hybrid system",
        "prompt": "How would you combine grid connection with local generation and storage?",
        "guidance": "Keep the grid connection for normal days. Add shared solar and batteries sized for the critical loads, and consider electric heat pumps so heating can run on power the community makes.",
        "example": "Shared panels on the school roof with a battery that can run the school as a warming center through a two day outage.",
        "tip": "Shared systems cost less per home than forty separate ones, and they give neighbors a reason to work together."
      },
      {
        "instruction": "Plan transition path",
        "prompt": "What sequence of investments moves from current state to energy autonomy?",
        "guidance": "Order steps by cost and benefit: weatherize first, then the shared backup for critical loads, then more generation, then heat pumps as old furnaces wear out. Note how each step is paid for, such as savings, grants, a cooperative or a community fundraiser.",
        "tip": "Autonomy here means control over the things that matter, not cutting the cord. A community can stay on the grid and still be far less exposed."
      }
    ],
    "synthesis": "You have built an energy plan that protects people first, uses what the place already has, shares costs among neighbors and moves in steps the community can pay for. That is what an ethical energy exit looks like: less dependence, more control, and nobody left in the cold while it happens.",
    "completionRequirement": "Complete all design steps"
  },
  "learningObjectives": [
    "Separate critical from deferrable energy loads",
    "Design a hybrid system that keeps the grid as backup",
    "Sequence energy investments by cost, benefit and who is most at risk"
  ],
  "keyTerms": [
    {
      "term": "Critical load",
      "definition": "An energy use that must keep running in an outage to keep people safe, such as heat in winter or refrigeration for medicine."
    },
    {
      "term": "Weatherization",
      "definition": "Improving a building's insulation and air sealing so it needs less energy to heat and cool."
    }
  ]
}

export default lesson
