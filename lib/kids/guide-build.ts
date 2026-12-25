/**
 * Teaching guides for grown-ups, built from each lesson's own text (no made-up facts): the big
 * ideas, words to know, what to ask, hands-on and offline activities, and the quiz with answers.
 * Pure functions (no server-only import) so the tests can run them.
 *
 * How the guide asks parents to teach comes from well-studied home practices:
 * - Read together, then have the kid tell it back in their own words ("narration").
 *   https://simplycharlottemason.com/blog/how-to-do-narration
 * - Talk about the reading with recall, open-ended and "connect it to your life" questions
 *   (dialogic reading, CROWD prompts). https://www.readingrockets.org/article/dialogic-reading-having-conversation-about-books
 * - Teach mixed ages together on one topic, with different depth for each kid.
 *   https://demmelearning.com/blog/homeschool-multiple-ages/
 */

export interface GuideActivity { title: string; steps: string[] }
export interface GuideLesson {
  id: string
  title: string
  minutes: number
  parts: string[]          // the lesson's section headings, in order
  bigIdeas: string[]       // the lesson's own "key point" lines
  words: string[]          // bold words in the lesson's paragraphs
  wonder: string[]         // the lesson's fun facts and questions to think about
  activities: GuideActivity[]
  drawIt: string[]         // picture ideas the kid can draw (offline)
  ask: string[]            // questions for the grown-up to ask
}

const decode = (s: string) => s
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&lsquo;/g, '\u2019').replace(/&ldquo;|&rdquo;/g, '"')
  .replace(/&mdash;/g, ', ').replace(/&ndash;/g, '-')
export const plain = (html: string) => decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()
const uniq = (xs: string[]) => [...new Set(xs.map(x => x.trim()).filter(Boolean))]
const unquote = (s: string) => s.replace(/^["\u201c]+|["\u201d]+$/g, '').trim()

const ACTIVITY_HEADING = /\b(try|detective|activity|challenge|your turn|explore|experiment|make|build|hunt|game|project|mission|investigat|observe|draw|craft|plant|test|you can help|at home|you can do)\b/i

/** Pull the teachable parts out of one lesson's HTML. */
export function guideFromHtml(id: string, title: string, minutes: number, html: string): GuideLesson {
  const parts = uniq([...html.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi)].map(m => plain(m[1])))
  const bigIdeas = uniq([...html.matchAll(/<blockquote[^>]*scavenger-quote[^>]*>([\s\S]*?)<\/blockquote>/gi)]
    .map(m => unquote(plain(m[1].replace(/<cite[\s\S]*?<\/cite>/gi, ''))))).slice(0, 4)
  const words = uniq([...html.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)]
    .flatMap(m => [...m[1].matchAll(/<strong>([\s\S]*?)<\/strong>/gi)].map(s => plain(s[1]).replace(/[!.,:;]+$/, ''))))
    .filter(w => w.length > 2 && w.length < 32 && !/^[A-Z\s!]+$/.test(w)).slice(0, 8)
  const wonder = uniq([
    ...[...html.matchAll(/<div class="(?:fun-fact|did-you-know|think-about-it|reflection-question)"[^>]*>([\s\S]*?)<\/div>/gi)]
      .map(m => plain(m[1].replace(/<h4[\s\S]*?<\/h4>/gi, ''))),
  ]).slice(0, 3)
  const drawIt = uniq([...html.matchAll(/class="image-placeholder" data-caption="([^"]*)"/g)].map(m => decode(m[1]))).slice(0, 4)

  // Hands-on: the lesson's activity boxes, and any section whose heading invites doing something
  const activities: GuideActivity[] = []
  for (const m of html.matchAll(/<div class="activity-box"[^>]*>([\s\S]*?)<\/div>/gi)) {
    const head = m[1].match(/<h4[^>]*>([\s\S]*?)<\/h4>/i)
    const steps = [...m[1].matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map(x => plain(x[1]))
    const text = steps.length ? steps : [plain(m[1].replace(/<h4[\s\S]*?<\/h4>/gi, ''))]
    activities.push({ title: head ? plain(head[1]) : 'Try this together', steps: text.filter(Boolean) })
  }
  const sections = html.split(/(?=<h[23][^>]*>)/i)
  for (const sec of sections) {
    const h = sec.match(/^<h[23][^>]*>([\s\S]*?)<\/h[23]>/i)
    if (!h || !ACTIVITY_HEADING.test(plain(h[1]))) continue
    const body = sec.slice(h[0].length)
    const items = [...body.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map(x => plain(x[1]))
    const paras = [...body.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(x => plain(x[1]))
    const steps = [...paras.slice(0, 1), ...items, ...paras.slice(1, 2)].filter(Boolean).slice(0, 8)
    if (steps.length) activities.push({ title: plain(h[1]), steps })
  }

  // Questions to ask: recall each part, connect bold words to home, and talk about the big idea
  const ask: string[] = []
  const story = parts.filter(p => !ACTIVITY_HEADING.test(p) && !/summary|remember|review|quiz|happy ending/i.test(p))
  for (const p of story.slice(1, 4)) ask.push(`What did we find out in \u201c${p}\u201d?`)
  for (const w of words.slice(0, 2)) ask.push(`Can we find anything to do with \u201c${w}\u201d around our home or neighborhood?`)
  if (bigIdeas[0]) ask.push(`We read \u201c${bigIdeas[0]}\u201d What do you think that means?`)
  ask.push('What was the most surprising part? Why?')

  return { id, title, minutes, parts, bigIdeas, words, wonder, activities: activities.slice(0, 3), drawIt, ask }
}
