import type { ExpandedExodologyLesson } from './types'

const lesson: ExpandedExodologyLesson = {
  "id": "a-m1-l3",
  "title": "Interactive: Build Your First Dependency Map",
  "duration": "30 min",
  "type": "interactive",
  "content": {
    "introduction": "Apply the dependency mapping methodology to a real system you use. This exercise walks you through creating your first complete dependency map.\n\nA dependency map is a drawing of what you rely on and what those things rely on in turn. Pen and paper work fine. Put yourself or your household in the middle, the functions you need around you, and the chains behind each one spreading outward. By the end you will see which few points, if they failed, would take down several things at once. Those are where alternatives matter most.\n\nIf you share a home, map it together. Housemates notice dependencies you will miss, and a shared map leads to shared fixes.",
    "gameType": "guided-exercise",
    "steps": [
      {
        "instruction": "Choose a system to map",
        "prompt": "Which system will you map first?",
        "options": [
          "Your household food system",
          "Your household energy system",
          "Your household water system",
          "Your transportation system"
        ],
        "guidance": "Pick whichever feels most important or vulnerable to you."
      },
      {
        "instruction": "Identify core functions",
        "prompt": "List 3 to 5 specific functions this system provides for you (e.g., \"refrigerated food storage\" not just \"food\")",
        "example": "For energy: lighting, heating, cooking, refrigeration, communication devices",
        "guidance": "Specific functions are easier to replace than whole systems. You can find a second way to keep food cold long before you can replace the grid."
      },
      {
        "instruction": "Trace first layer dependencies",
        "prompt": "For each function, what immediate source provides it?",
        "example": "Lighting ← Electrical outlets ← Grid connection ← Utility company",
        "guidance": "Write the source closest to you first: the outlet, the tap, the store, the bus stop."
      },
      {
        "instruction": "Trace second layer dependencies",
        "prompt": "Go one layer deeper: what does each first layer source depend on?",
        "example": "Utility company ← Power plants ← Fuel supply (natural gas pipeline, coal delivery)",
        "guidance": "You will notice the same items appearing under different functions, like electricity, fuel or one employer's paycheck. Circle the repeats.",
        "tip": "Two layers is enough for a first map. Going deeper is useful later, for the dependencies you decide to act on."
      },
      {
        "instruction": "Mark critical nodes",
        "prompt": "Circle any point where failure would cascade to multiple functions",
        "guidance": "These are your highest priorities for building alternatives"
      },
      {
        "instruction": "Assess exit friction",
        "prompt": "For each dependency, rate replacement difficulty from 1 to 5 (1 is easy, 5 is very difficult)",
        "guidance": "Consider cost, knowledge required, time needed, and social acceptance",
        "tip": "Rate what it would take for your household or building together, not just for you alone. Shared fixes are often easier."
      },
      {
        "instruction": "Identify leverage points",
        "prompt": "Find dependencies where one intervention could address multiple vulnerabilities",
        "example": "Installing solar panels might address multiple energy dependencies simultaneously",
        "guidance": "Look where a critical node and low friction meet. A better insulated home, for example, cuts what you need for heating, cooling and backup power all at once."
      }
    ],
    "synthesis": "You have a first dependency map with its critical nodes, how hard each link is to replace and where one action helps in several places. Keep it. The next lessons in Applied Exodology build on it, and you will come back to it when you design your first parallel system.",
    "completionRequirement": "Complete all steps and submit your dependency map to finish this lesson"
  },
  "learningObjectives": [
    "Map a household system two layers deep",
    "Find critical nodes where one failure cascades",
    "Spot leverage points where one action helps several functions"
  ],
  "keyTerms": [
    {
      "term": "Critical node",
      "definition": "A point in a dependency map whose failure would take down several functions at once."
    },
    {
      "term": "Exit friction",
      "definition": "How hard it is to replace a dependency, in cost, skill, time and social acceptance."
    }
  ]
}

export default lesson
