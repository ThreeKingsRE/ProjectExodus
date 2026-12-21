import type { NewExodologyLesson } from './types'

const lesson: NewExodologyLesson = {
  "id": "m-m5-n1",
  "title": "Midpoint Report",
  "duration": "40 min",
  "type": "interactive",
  "content": {
    "introduction": "Halfway through the semester, you stop and take stock. The midpoint report compares your learning plan with what you have actually found. It is short, honest, and posted on your initiative page so the people you work with can see what changed.",
    "gameType": "guided-exercise",
    "steps": [
      {
        "instruction": "Restate the project",
        "prompt": "In three sentences: what is the project, who is it for, and what are you trying to finish by the end of the semester?",
        "guidance": "If this has changed since week one, say how and why."
      },
      {
        "instruction": "Beliefs that held up",
        "prompt": "List the beliefs from your learning plan that your evidence supports, with the evidence for each.",
        "guidance": "Use your tally. Give numbers where you can: how many people, which sources."
      },
      {
        "instruction": "Beliefs that did not",
        "prompt": "List the beliefs that turned out wrong or shaky, and what you found instead.",
        "tip": "This is the most important part of the report. Do not hide it."
      },
      {
        "instruction": "What changed",
        "prompt": "What did you change in the project because of what you learned?"
      },
      {
        "instruction": "Who you still need to hear from",
        "prompt": "Which voices are still missing, and how will you reach them in the second half?"
      },
      {
        "instruction": "Plan for the second half",
        "prompt": "List your goals for the rest of the semester, with dates, leading to the stewardship proposal and the showcase."
      }
    ],
    "synthesis": "Post the report on your initiative page next to your first version, so anyone can see how your thinking moved. Share it with the residents you have worked with, and ask them what you got wrong.",
    "rubric": [
      {
        "criterion": "Honesty about evidence",
        "developing": "Mostly reports good news; wrong beliefs are missing or played down.",
        "proficient": "Reports both supported and unsupported beliefs with evidence.",
        "exemplary": "Leads with what changed, gives numbers and sources, and invites correction."
      },
      {
        "criterion": "Voices included",
        "developing": "Relies on a few people or on the team's own views.",
        "proficient": "Includes a range of residents and partners, and names who is missing.",
        "exemplary": "Shows a clear plan to reach missing voices, already under way."
      },
      {
        "criterion": "Plan for the second half",
        "developing": "Vague goals without dates.",
        "proficient": "Dated goals that lead to the proposal and showcase.",
        "exemplary": "Dated goals with owners, risks and a fallback for each."
      }
    ],
    "completionRequirement": "Complete all steps"
  },
  "learningObjectives": [
    "Compare a learning plan with real evidence",
    "Report what changed and why, in public"
  ],
  "keyTerms": [
    {
      "term": "Midpoint report",
      "definition": "A mid semester report showing which of a project's beliefs held up, which did not, and what changed as a result."
    }
  ]
}

export default lesson
