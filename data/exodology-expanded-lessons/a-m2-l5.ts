import type { ExpandedExodologyLesson } from './types'

const lesson: ExpandedExodologyLesson = {
  "id": "a-m2-l5",
  "title": "Interactive: Design Your System",
  "duration": "30 min",
  "type": "interactive",
  "content": {
    "introduction": "Design a parallel system for one of your key dependencies.\n\nThis is where Exodology turns from analysis into building. A parallel system runs beside the one you depend on now, so you can shift gradually and fall back if something fails. It does not have to be big. A shared garden, a rain barrel system or a neighborhood tool library is a real parallel system.\n\nDesign for the people who will use it, not for how impressive it looks. Each step includes an example from Riverknoll Renewal, a student plan on Projxodus to rebuild campus housing, to show how the same thinking works on a larger project.",
    "gameType": "guided-exercise",
    "steps": [
      {
        "instruction": "Choose a system to replace",
        "prompt": "Select food, energy, or water based on your dependency map priorities.",
        "guidance": "Pick the dependency where your need is high and you can realistically act. If you can do it with neighbors, roommates or a club, even better: shared systems are cheaper and last longer.",
        "tip": "Housing works too if that is what you depend on most. The steps are the same."
      },
      {
        "instruction": "Define minimum functions",
        "prompt": "What is the minimum this system must provide? Be specific about quantities and timing.",
        "guidance": "Start from real demand, not from what you would like to build. How much, for how many people, how often. Check your numbers against something outside your own head.",
        "example": "Riverknoll Renewal set its size at 497 beds, the number RIT itself planned to keep in its 2019 renovation, and sized homes from RIT's own published room sizes. The design meets the demand, not the other way around.",
        "tip": "If you cannot say where a number came from, find a source or mark it as a placeholder."
      },
      {
        "instruction": "Select components",
        "prompt": "What technologies/approaches will you use for each function?",
        "guidance": "For each function, choose the simplest thing that works and can be maintained by the people using it. Compare at least two options side by side and write down why you chose one.",
        "example": "Riverknoll's base is timber frame with metal roofs. A hybrid that uses System 3E perlite blocks on outside and party walls, where fire separation matters, is priced beside it so people can compare.",
        "tip": "Keep the option you did not choose on paper. Someone may ask, and the comparison is part of the work."
      },
      {
        "instruction": "Assess resources needed",
        "prompt": "What money, time, skills, and materials does this require?",
        "guidance": "List what you need and where each piece could come from. Look close to home first: local materials, rescued or donated items, volunteers and people learning a trade.",
        "example": "Riverknoll's plan sources materials from within a couple of miles of the site where it can, and treats its costs as estimates until a local contractor prices them.",
        "tip": "Every item you can rescue or borrow is money you do not have to raise."
      },
      {
        "instruction": "Plan phased implementation",
        "prompt": "What sequence of steps moves from current state to working system?",
        "guidance": "Start with a small pilot that proves the idea, then grow it. Each phase should work on its own, so nothing is left half built if you stop.",
        "example": "Riverknoll is planned in five phases with a pilot first, so the first homes can show whether the design and costs hold before the rest are built."
      },
      {
        "instruction": "Identify integration points",
        "prompt": "How will this work alongside existing systems during transition?",
        "guidance": "Decide where the old and new systems connect, and how you fall back if the new one fails. People should never be left with neither.",
        "example": "At Riverknoll, current tenants stay in their own buildings until spring 2028 and keep their current rate until they graduate, with first right to the new homes.",
        "tip": "Write down who to call and what to do when the new system breaks. That note is part of the design."
      }
    ],
    "synthesis": "You have designed a parallel system that starts from real demand, uses components people can maintain, draws on local and shared resources, grows in phases and connects safely to what exists today. That is the core move of Applied Exodology: leaving is only possible once there is somewhere better to go.",
    "completionRequirement": "Complete full design exercise"
  },
  "learningObjectives": [
    "Size a parallel system from real demand",
    "Compare options side by side and record the choice",
    "Plan a pilot and phases that keep people safe during the switch"
  ],
  "keyTerms": [
    {
      "term": "Parallel system",
      "definition": "An alternative that runs beside an existing system for a while, so people can switch gradually and fall back if needed."
    },
    {
      "term": "Pilot",
      "definition": "A small first version built to test whether a design, its costs and its users' needs hold up before building more."
    }
  ]
}

export default lesson
