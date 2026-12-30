# The Willow Bend stories: story bible for Projxodus Kids

Stef, Dec 25: the kids curriculum should read like children's books, with the same characters
from grade to grade, so a kid who starts young and moves up keeps meeting old friends. Calm, kind
and true. This page is the rulebook for every episode. Code: `lib/kids/story/` (cast, places,
types); episodes: `data/kids-stories/<world>/<band>.ts`.

## The town

**Willow Bend** is a small, made-up river town. Nothing in it is a real place, person, school or
brand.

| Place | What happens there |
| --- | --- |
| Hilltop Park | Wind, sun, kites, the view of the whole town |
| Willow Creek | Water, frogs, rain, the little bridge |
| The community garden | Food, seeds, Nana Esi's plot, worms |
| The Fix-It Shed | Repairing, reusing, building, sorting |
| Maple Street | Homes, the friends' houses, neighbors |
| The old train depot | Library and meeting room; later the solar roof project |
| Willow Bend School | Class projects, the school garden |
| The Saturday market | Selling and sharing food, swapping things |
| The Big River | Where Willow Creek goes; hydropower, fish |
| Hartley Farm | A family farm at the edge of town; soil, animals, crops |
| The town hall | Where the town decides things together (older bands) |

## The friends

| Friend | Leads | Sprouts (about 8) | Trailblazers (about 12) | High school (about 16, main site) |
| --- | --- | --- | --- | --- |
| Juni | Sun & Wind Power | flies kites, wonders where the wind goes | builds small solar gadgets, keeps an energy notebook | leads the depot solar roof project |
| Rio | Water Wonders | loves the creek, notices every drip | tests creek water, maps where rain flows | builds rain gardens with neighbors |
| Mo | Healthy Soil | keeps a worm bin, loves dirt | helps at Hartley Farm, studies soil | runs soil tests for local farms |
| Tess | Zero Waste Heroes | fixes toys, saves things to reuse | runs the Saturday repair table | starts a reuse shop with the town |
| Kai | Green Buildings | draws houses, builds box forts | measures warm and bright rooms, sketches better homes | helps neighbors design an efficient home |
| Ama | Grow Your Food | helps Nana Esi in the garden | saves seeds, sells at the market | organizes the town garden network |

Pronouns, so every book agrees: Juni (she), Rio (he), Mo (he), Tess (she), Kai (he), Ama (she),
Nana Esi (she), Sprout (they).

Also in every book:

- **Nana Esi**, Ama's grandmother. She has gardened all her life, tells stories about how things
  used to be done, and always asks "what do you think?" before she answers. The only regular adult.
- **Sprout**, a seedling friend (the mascot, until the artist's design arrives). In Sprouts books
  Sprout asks the questions kids are thinking. In Trailblazers Sprout is a small sapling. At high
  school level Sprout is a young tree on Hilltop Park that the friends planted years ago.

Each friend leads their own world, and the others visit. Everyone appears in more than one world,
so a kid meets the whole group wherever they start.

## How the stories grow up

- **Sprouts (ages 6 to 10, friends about 8):** a short picture-book episode. 6 to 8 pages, 2 to 4
  short sentences a page, one big idea, words a 2nd or 3rd grader can read or follow when read
  aloud (reading level grade 2 to 4). Gentle problem, kind fix, lots of noticing. Sprout asks one
  question out loud.
- **Trailblazers (ages 11 to 13, friends about 12):** a longer chapter of the same idea. 6 to 9
  pages, 3 to 6 sentences a page, real numbers and how it works, the friends test and measure
  things, small disagreements solved by listening. Reading level grade 5 to 7. Each world's
  Trailblazers book follows one town project across its chapters.
- **High school (about 16, main site):** a short story opener before the lesson: the friends at
  16 working on a real town project with real trade-offs. Same places, callbacks to what they did
  when they were younger.

**Callbacks:** a Trailblazers episode may remember the Sprouts one ("Juni still had the kite from
the summer she was eight"). Never required to understand the story.

## Story rules

1. **True science only.** Every fact in an episode comes from the lesson it retells, and the
   episode lists each fact with a source page we checked (`facts`). Numbers are rounded the way the
   source rounds them. If a fact can't be checked, leave it out.
2. **Calm and kind.** No villains, no danger, no scary words, no disasters described. Problems are
   puzzles the friends solve together. Sad or hard topics (pollution, hunger) are named gently and
   always end with what people do about them.
3. **Everyone's ideas matter.** The friends ask the people a problem affects, listen, and build
   with them. This is the heart of Projxodus.
4. **No real people, places, brands or products.** No ages or details that point to a real child.
5. **Grown-up topics, kid-sized.** Money becomes "saving up" or "sharing the cost"; laws and
   policy become "the town agreeing on a rule together"; careers become "people whose job is to...".
   Nothing about prices, loans or law details at Sprouts level.
6. **Every episode ends the same way:** a big idea, a "tell it back" question, and one thing to try
   away from the screen with no special materials.
7. **Families of all kinds.** Mention family members naturally; never make it the point.
8. **Low stimulation.** No ALL CAPS, at most one exclamation mark a page, no sound effects.

## Episode shape (lib/kids/story/types.ts)

- `title`, `lead`, `with`, `place`
- `pages`: `{ text, picture }`; the picture line says what the artist should draw
- `bigIdea`, `words` (word and kid meaning), `tellBack`, `tryIt` (title and steps), `facts`
  (claim and https source), optional `callback`

## Art

Every `picture` line is a brief for the artist. Until art arrives, kids see the line as a "Draw
it" idea, which doubles as an activity. The friends' look is the artist's to design; keep text
free of skin color and hair details so the art can decide.

## How the stories reach the site (Dec 25)

- Every kids lesson module is told as one Willow Bend chapter: 178 for Sprouts, 178 for Trailblazers
  (data/kids-stories/<world>/<band>.ts). Modules that share a slug share one chapter.
- Lesson pages show the chapter (with "Draw it" boxes where the art will go), Read to me, Word match
  and the chapter's quiz. "Read it as a picture book" opens the same chapter in the Story Library reader.
- World pages open with "Meet the friends" at that age. Parent teaching guides use the chapter.
- The main site's High School edition opens each book with the friends at 16 (lib/kids/story/high-school.ts).
- Stars: a chapter counts as its module's first lesson, so earlier stars still count.
- Run `npx tsx scripts/kids-stories-check.ts --strict` after any edit; npm test runs it too.
- Art: every `picture` line is a brief for the artist. Swap the emoji placeholders in lib/kids/story/cast.ts
  and the scene art in lib/kids/story/render.ts when drawings arrive.
