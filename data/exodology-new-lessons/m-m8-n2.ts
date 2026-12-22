import type { NewExodologyLesson } from './types'

const lesson: NewExodologyLesson = {
  "id": "m-m8-n2",
  "title": "Final Paper and Portfolio",
  "duration": "45 min",
  "type": "interactive",
  "content": {
    "introduction": "Your final paper and portfolio are the record of the semester. The paper has a team section and a personal section for each member. The portfolio is a curated public version of the project that anyone can follow. Use these steps to plan both.",
    "gameType": "guided-exercise",
    "steps": [
      {
        "instruction": "Team section: what happened",
        "prompt": "Tell the story of the project from first idea to showcase, with the key turns and why they happened.",
        "guidance": "Use your weekly updates and midpoint report. Be specific about what evidence changed the plan."
      },
      {
        "instruction": "Team section: where it stands",
        "prompt": "What is finished, what is still open, and who is carrying it forward?"
      },
      {
        "instruction": "Personal section",
        "prompt": "Write about what you learned and how you worked: what you did well, where you struggled, and what you would do differently.",
        "tip": "Each member writes this part alone."
      },
      {
        "instruction": "Choose the portfolio pieces",
        "prompt": "Pick the work that best shows the project: designs and their versions, the proposal, the showcase, and what residents said with permission.",
        "guidance": "Show change over time, not only the final version."
      },
      {
        "instruction": "Check privacy",
        "prompt": "Go through every portfolio item and confirm that nobody is named, pictured or quoted without permission.",
        "tip": "Crop faces or remove details when in doubt."
      },
      {
        "instruction": "Publish",
        "prompt": "Post the portfolio on your initiative page and list where the paper and portfolio can be found."
      }
    ],
    "synthesis": "Your paper explains what you learned; your portfolio shows it. Together with your final Exodology Model, they are what reviewers read before you present and answer questions for the Master Exodologist certificate.",
    "rubric": [
      {
        "criterion": "Honest story",
        "developing": "Mostly highlights; few changes or setbacks shown.",
        "proficient": "Shows key turns and the evidence behind them.",
        "exemplary": "Clear, honest account a stranger could learn from, including what did not work."
      },
      {
        "criterion": "Personal learning",
        "developing": "General statements about teamwork.",
        "proficient": "Specific moments and lessons.",
        "exemplary": "Specific, self critical and linked to how the member will practice next."
      },
      {
        "criterion": "Portfolio",
        "developing": "Final images only; privacy not checked.",
        "proficient": "Versions shown; privacy checked.",
        "exemplary": "Tells the project's story on its own, with every person's consent respected."
      }
    ],
    "completionRequirement": "Complete all steps"
  },
  "learningObjectives": [
    "Write a team and personal account of a capstone",
    "Curate a public portfolio that respects consent"
  ],
  "keyTerms": [
    {
      "term": "Portfolio",
      "definition": "A curated public record of a project, showing its versions and results."
    }
  ]
}

export default lesson
