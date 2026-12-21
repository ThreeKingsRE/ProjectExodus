import type { ExpandedExodologyLesson } from './types'

const lesson: ExpandedExodologyLesson = {
  "id": "a-m3-l4",
  "title": "Transition Timeline Development",
  "duration": "25 min",
  "type": "interactive",
  "content": {
    "introduction": "Develop a realistic transition timeline for your exit.\n\nA timeline turns a plan into an order of work. It tells you what has to happen first, what can happen at the same time, and where a single delay pushes everything back. Most transitions fail on timing, not on ideas: the new system is not ready when the old one goes away, or people are asked to move before there is somewhere to go.\n\nWork through the steps with a real transition in mind, your own or one you are helping with. The worked example in each step comes from Riverknoll Renewal, a student plan on Projxodus to rebuild campus housing that RIT plans to close, so you can see how each step looks on a real project.",
    "gameType": "guided-exercise",
    "steps": [
      {
        "instruction": "Define the end state",
        "prompt": "What does successful transition look like? Be specific.",
        "guidance": "Describe the end state so plainly that someone else could tell whether you got there. Name who is served, how many, by when, and what they no longer depend on.",
        "example": "Riverknoll Renewal: 497 beds in all electric townhomes, every current tenant offered a place first, the last homes open by September 2031.",
        "tip": "If your end state has no number and no date in it, it is still a wish."
      },
      {
        "instruction": "List all major milestones",
        "prompt": "What are the key achievements on the path to end state?",
        "guidance": "Milestones are things that are either done or not done, like an approval granted or a first group moved in. Leave out ongoing activities such as outreach; they support milestones but are not milestones.",
        "example": "Owner agrees to the plan; environmental review and site plan approved; current tenants move out of the pilot zone; pilot homes open; each later phase opens.",
        "tip": "Include the milestones that belong to other people. In most transitions the slowest ones are approvals and decisions you do not control."
      },
      {
        "instruction": "Sequence milestones",
        "prompt": "Which must happen before others? What are dependencies?",
        "guidance": "For each milestone, ask what has to be true before it can start. Draw arrows if it helps. A milestone that depends on people moving should never come before their new place is ready.",
        "example": "At Riverknoll the pilot zone can only be cleared after current tenants move out in spring 2028, and tenants stay in their own buildings through 2027 to 2028, so building cannot start earlier without breaking a promise to them.",
        "tip": "Promises to people are dependencies too. Write them into the sequence, not into a footnote."
      },
      {
        "instruction": "Estimate durations",
        "prompt": "How long for each milestone? Be realistic about constraints.",
        "guidance": "Use the closest real examples you can find, then add what is specific to your case, like weather, school calendars or how often a board meets. A range is more honest than a single number.",
        "example": "The Riverknoll plan gives approvals and preconstruction a full year, June 2027 to June 2028, because the Town reviews site plans even on college land and state rules treat all phases as one project.",
        "tip": "Ask someone who has done it before. One phone call can save months of guessing."
      },
      {
        "instruction": "Identify critical path",
        "prompt": "Which sequence determines minimum timeline?",
        "guidance": "The critical path is the longest chain of dependent milestones. Anything on it that slips moves the end date. Anything off it has slack.",
        "example": "For Riverknoll the chain is owner sign on, then approvals, then tenant move out, then the pilot build. If the owner signs on after summer 2027, the whole schedule moves back a year.",
        "tip": "Spend your energy on the critical path. Speeding up a step that has slack changes nothing."
      },
      {
        "instruction": "Add buffer and fallbacks",
        "prompt": "Where are you vulnerable to delays? What fallbacks exist?",
        "guidance": "Name the two or three things most likely to go wrong and what you would do if they did. Buffer belongs at the points where people would otherwise be left without the old system or the new one.",
        "example": "The Riverknoll plan says openly that the schedule has little slack and that a full environmental impact statement would add a year. Saying it early lets tenants and the owner plan around it.",
        "tip": "A fallback that keeps people housed, fed or powered matters more than one that keeps the schedule."
      }
    ],
    "synthesis": "You now have an end state, an ordered set of milestones, an honest sense of how long each takes, the chain that sets your earliest finish, and a plan for what happens when it slips. Keep it somewhere you will see it, and change it when the facts change. On Riverknoll Renewal the timeline has been redrawn several times, and every version stays public so people can see why.",
    "completionRequirement": "Complete timeline development"
  },
  "learningObjectives": [
    "Turn a transition plan into ordered, dated milestones",
    "Find the critical path and the points that need buffer",
    "Build promises to affected people into the schedule"
  ],
  "keyTerms": [
    {
      "term": "Critical path",
      "definition": "The longest chain of dependent steps in a plan. A delay anywhere on it delays the finish."
    },
    {
      "term": "Milestone",
      "definition": "A point in a plan that is either reached or not, such as an approval granted or a building opened."
    }
  ]
}

export default lesson
