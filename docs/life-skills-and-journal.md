# Life Skills and My Journal (Dec 27)

Stef asked (Dec 25 and 26) for thinking, money and reflection skills woven into every course, for
kids and adults, plus a journal of one's own.

- **Main site:** a seventh book, Life Skills ("How You Think, Decide and Grow"), data/modules/life-skills:
  where am I and a three-month plan, metacognition, cognitive bias, decision-making, procrastination,
  neuroplasticity and habits, epigenetics, financial literacy, geography and power, where ideas come from.
  All six reading levels, quizzes, games and read sources. Ideas taught in our own words; popular books only
  as optional reading; the untraceable "Tesla core of the universe" quote and "vibration" claims left out.
- **Every chapter of every book:** a "Write it in my journal" button (components/journal/ReflectPanel):
  set an intention before, reflect after, and a link to the matching Life Skills chapter (lib/journal/skill-link).
- **My Journal** (/my/journal): the 15-day check-in, the three-month plan, an honest look, free notes and
  everything written, with counts that show growth. Private to the user: every query is scoped to their id,
  nothing else reads the table, and the text is encrypted at rest (lib/journal/crypto.ts).
  Go-live: set JOURNAL_SECRET in Vercel first and never change it (falls back to AUTH_SECRET; changing the key
  makes old entries unreadable). The JournalEntry table is created by the production build's `prisma db push`.
  Preview databases don't have it, so the preview shows "not switched on here yet".
- **Kids:** no Life Skills world. 36 Willow Bend chapters weave a "thinking superpower" into the story
  (lib/kids/story/skills.ts), shown in a box after the big idea and in the parent guide. The Grow Book
  (/kids/grow-book) keeps goals, a 15-day look back and before/after notes from each story on the device only
  (never sent to us, so nothing about the child is collected); the privacy notice says so (version 2026-12-27).
