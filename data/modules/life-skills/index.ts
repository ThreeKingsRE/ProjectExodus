// Life Skills: "How You Think, Decide and Grow". Thinking, money and reflection skills for every
// reading level (Stef, Dec 25 and 26). The kids site weaves the same skills into the Willow Bend
// stories as "thinking superpowers" (lib/kids/story/skills.ts) instead of showing this book.
import type { Module as ChapterModule } from '@/types/modules'
import type { Module } from '../index'
import { whereAmI } from './where-am-i'
import { metacognition } from './metacognition'
import { cognitiveBias } from './cognitive-bias'
import { decisionMaking } from './decision-making'
import { procrastination } from './procrastination'
import { neuroplasticityHabits } from './neuroplasticity-habits'
import { epigenetics } from './epigenetics'
import { financialLiteracy } from './financial-literacy'
import { geographyAndPower } from './geography-and-power'
import { whereIdeasComeFrom } from './where-ideas-come-from'

const chapters: ChapterModule[] = [
  whereAmI, metacognition, cognitiveBias, decisionMaking, procrastination,
  neuroplasticityHabits, epigenetics, financialLiteracy, geographyAndPower, whereIdeasComeFrom,
]

// The chapters are written against types/modules (no accreditation block), so they fit the book's type
export const lifeSkillsModules = chapters as unknown as Module[]
