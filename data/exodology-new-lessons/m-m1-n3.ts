import type { NewExodologyLesson } from './types'

const lesson: NewExodologyLesson = {
  "id": "m-m1-n3",
  "title": "Write Your Team Contract",
  "duration": "20 min",
  "type": "interactive",
  "content": {
    "introduction": "Most team projects that fail do not fail on ideas. They fail because nobody agreed how decisions get made, or what happens when someone stops showing up. A team contract is a short page you write together in the first week, while everyone is still getting along. Answer each step as a team.",
    "gameType": "guided-exercise",
    "steps": [
      {
        "instruction": "How you decide",
        "prompt": "How will your team make decisions: everyone agrees, majority vote, or something else? Who breaks a tie?",
        "guidance": "Write down the rule for small decisions and the rule for big ones. They can be different."
      },
      {
        "instruction": "How you split the work",
        "prompt": "Who leads on what? Name a lead for the weekly update, the contact sheet, the budget and the initiative page.",
        "tip": "Rotate the weekly update lead so everyone practices writing honestly about the project."
      },
      {
        "instruction": "How you talk",
        "prompt": "Where do you talk between meetings, how fast do you reply, and when is it fine to be offline?",
        "guidance": "Agree on one place for team messages so nothing gets lost."
      },
      {
        "instruction": "When something goes wrong",
        "prompt": "What will you do if a teammate goes quiet, misses work, or disagrees strongly?",
        "guidance": "Name a first step, such as a private check in, and a second step, such as bringing it to your coach. Decide this now, before it is personal."
      },
      {
        "instruction": "How you treat the people you work with",
        "prompt": "Write your team's promise to residents and partners: consent, privacy, credit and honesty.",
        "guidance": "Include the course rule that nobody is named in public without their permission."
      }
    ],
    "synthesis": "Sign the contract as a team and share it with your coach. Come back to it at the midpoint and change anything that is not working. At the end of the course, each member reviews how the team lived up to it.",
    "completionRequirement": "Complete all steps"
  },
  "learningObjectives": [
    "Agree on decisions, roles and conflict steps as a team",
    "Set a team promise to the people the project serves"
  ],
  "keyTerms": [
    {
      "term": "Team contract",
      "definition": "A short written agreement on how a team decides, splits work, communicates and handles problems."
    }
  ]
}

export default lesson
