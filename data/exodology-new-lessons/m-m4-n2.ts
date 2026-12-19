import type { NewExodologyLesson } from './types'

const lesson: NewExodologyLesson = {
  "id": "m-m4-n2",
  "title": "Write a Weekly Update",
  "duration": "20 min",
  "type": "interactive",
  "content": {
    "introduction": "The weekly update is the heartbeat of EXO 401. You write it the day before you meet your coach, and it should take no more than half an hour. Use this exercise to write this week's update, and come back to it every week.",
    "gameType": "guided-exercise",
    "steps": [
      {
        "instruction": "What we did",
        "prompt": "List what your team actually did this week, in a few lines.",
        "tip": "Things you did, not things you meant to do."
      },
      {
        "instruction": "What we learned",
        "prompt": "What did you find out? Link each point to a belief in your learning plan.",
        "guidance": "Include what went against you. A belief that turned out wrong is the most useful thing you can report."
      },
      {
        "instruction": "How it changes the plan",
        "prompt": "What will you do differently because of what you learned?",
        "example": "Tenants told us moving twice would be harder than paying a little more, so we are testing a plan where each building is replaced in one move."
      },
      {
        "instruction": "What comes next",
        "prompt": "What will you do before the next update, and who owns each task?"
      },
      {
        "instruction": "What could stop us",
        "prompt": "Name anything that could block you, and what help you need.",
        "tip": "Your coach can only help with problems you tell them about."
      },
      {
        "instruction": "How many people we talked to",
        "prompt": "Give the number from your contact sheet this week and the running total."
      }
    ],
    "synthesis": "Send this to your coach and post a short public version on your initiative page, leaving out anything private. Over the semester, these updates become the honest record of how your project grew.",
    "completionRequirement": "Complete all steps"
  },
  "learningObjectives": [
    "Write a short, honest weekly update",
    "Link what you learned to changes in the plan"
  ],
  "keyTerms": [
    {
      "term": "Weekly update",
      "definition": "A short written report to a coach covering what the team did, learned and changed, what comes next, what could stop them, and how many people they talked to."
    }
  ]
}

export default lesson
