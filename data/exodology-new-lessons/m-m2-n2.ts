import type { NewExodologyLesson } from './types'

const lesson: NewExodologyLesson = {
  "id": "m-m2-n2",
  "title": "Write Your Learning Plan",
  "duration": "30 min",
  "type": "interactive",
  "content": {
    "introduction": "Your learning plan lists the beliefs your project rests on and how you will test each one with the people involved. It is a living document: you will update it every few weeks, and your midpoint report compares it with what you found.",
    "gameType": "guided-exercise",
    "steps": [
      {
        "instruction": "List your beliefs",
        "prompt": "Write down every belief your project depends on. Aim for at least eight.",
        "guidance": "Cover the need, the people, the design, the money, the approvals and the people who will do the work.",
        "example": "Tenants would move into new homes during construction if rents stayed the same. The site can hold the same number of beds as today. A local lender would finance part of the cost."
      },
      {
        "instruction": "Rate how sure you are",
        "prompt": "Mark each belief as a fact you have checked, a strong hunch, or a guess.",
        "tip": "Be hard on yourselves. Most teams find that their biggest beliefs are guesses."
      },
      {
        "instruction": "Find the riskiest ones",
        "prompt": "Which three beliefs, if wrong, would sink the project?",
        "guidance": "These are the ones you test first. A project built on an untested risky belief can waste a whole semester."
      },
      {
        "instruction": "Plan a test for each",
        "prompt": "For each of the three, write who you will talk to or what you will look up, and what result would prove you wrong.",
        "example": "Belief: tenants want new homes on the same site. Test: ten conversations with current tenants by week four. Wrong if: most would rather move elsewhere."
      },
      {
        "instruction": "Set dates",
        "prompt": "Put a week next to each test, and add the learning plan to your initiative page.",
        "tip": "Post it publicly. People who see their own concern on your list are more likely to talk to you."
      }
    ],
    "synthesis": "You now know what you are betting on and how you will find out if you are wrong. Bring the plan to your coach, and update it whenever a test comes back.",
    "completionRequirement": "Complete all steps"
  },
  "learningObjectives": [
    "List and rate the beliefs a project rests on",
    "Plan tests for the riskiest beliefs"
  ],
  "keyTerms": [
    {
      "term": "Learning plan",
      "definition": "A list of the beliefs a project depends on, how sure the team is of each, and how each will be tested."
    }
  ]
}

export default lesson
