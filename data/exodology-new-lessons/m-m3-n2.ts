import type { NewExodologyLesson } from './types'

const lesson: NewExodologyLesson = {
  "id": "m-m3-n2",
  "title": "Keep a Contact Sheet and Tally",
  "duration": "25 min",
  "type": "interactive",
  "content": {
    "introduction": "Teams that talk to many people often forget what they heard. A contact sheet records who you talked to and how to reach them again. A tally records what people said, so you can count patterns instead of remembering the loudest voice. Set both up now and update them every week.",
    "gameType": "guided-exercise",
    "steps": [
      {
        "instruction": "Set up the contact sheet",
        "prompt": "Create a private sheet with columns for name, role, how to reach them, date, what they agreed to, and follow up.",
        "guidance": "Keep this private to your team. It holds personal details and is never posted."
      },
      {
        "instruction": "Record consent",
        "prompt": "Add a column for what each person agreed to: quote, name, photo, recording.",
        "tip": "If you are not sure what someone agreed to, treat it as no until you ask again."
      },
      {
        "instruction": "Set up the tally",
        "prompt": "Create a second sheet with one row per belief from your learning plan and columns for supports, contradicts, and new idea.",
        "guidance": "After each conversation, add a mark under each belief it touched, with a short note in the person's own words."
      },
      {
        "instruction": "Count weekly",
        "prompt": "Write down this week's totals: how many people you talked to and what the tally shows so far.",
        "guidance": "This goes straight into your weekly update."
      },
      {
        "instruction": "Look for who is missing",
        "prompt": "Whose voices are not on your sheet yet? List two groups you still need to hear from.",
        "example": "Older residents who do not use email, night shift workers, people who already moved out."
      }
    ],
    "synthesis": "You now have a record that shows who you heard, what they said and who you have not reached yet. It will carry your midpoint report and keep your team honest about the evidence.",
    "completionRequirement": "Complete all steps"
  },
  "learningObjectives": [
    "Keep a private contact sheet with consent recorded",
    "Tally what people said against your learning plan"
  ],
  "keyTerms": [
    {
      "term": "Tally",
      "definition": "A running count of what people said for and against each belief a project rests on."
    }
  ]
}

export default lesson
