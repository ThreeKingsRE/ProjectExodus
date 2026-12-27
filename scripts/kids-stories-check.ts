/**
 * Checks every Willow Bend story episode against the story bible's rules (docs/kids-story-bible.md):
 * known friends and places, page counts, reading level, calm text, sourced facts and a sound quiz.
 * Run: npx tsx scripts/kids-stories-check.ts [world] [band] [--strict]  (--strict also needs every module covered)
 */
import { KIDS_STORIES } from '../data/kids-stories'
import { CAST, PLACES } from '../lib/kids/story/cast'
import { TOPICS } from '../data/modules'

const [world, band] = process.argv.slice(2).filter(a => !a.startsWith('--'))
const strict = process.argv.includes('--strict')
const LEVEL = { sprouts: 'ELEMENTARY', trailblazers: 'MIDDLE_SCHOOL' } as const
const LIMITS = { sprouts: { pages: [6, 9], grade: 4.5, sentences: 5 }, trailblazers: { pages: [6, 10], grade: 8, sentences: 7 } } as const

function syl(w: string) { w = w.toLowerCase().replace(/[^a-z]/g, ''); if (!w) return 0; if (w.length <= 3) return 1; w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '').replace(/^y/, ''); const m = w.match(/[aeiouy]{1,2}/g); return Math.max(1, m ? m.length : 1) }
export function fkGrade(text: string) {
  const sentences = Math.max(1, (text.match(/[.!?]+["\u201d']?(\s|$)/g) || []).length)
  const words = text.split(/\s+/).filter(x => /[a-z]/i.test(x))
  const syllables = words.reduce((n, w) => n + syl(w), 0)
  return 0.39 * (words.length / sentences) + 11.8 * (syllables / Math.max(1, words.length)) - 15.59
}

let problems = 0, count = 0
const fail = (where: string, msg: string) => { problems++; console.log(`  ${where}: ${msg}`) }
for (const t of TOPICS.filter(x => x.id !== 'life-skills')) { // Life Skills lives inside the stories, not as its own world
  if (world && t.id !== world) continue
  for (const b of ['sprouts', 'trailblazers'] as const) {
    if (band && b !== band) continue
    const eps = KIDS_STORIES[t.id]?.[b] || {}
    const modules = t.modules.filter(m => m.lessons.some(l => (l.content as Record<string, string>)?.[LEVEL[b]]))
    if (strict) for (const m of modules) if (!eps[m.slug]) fail(`${t.id}/${b}`, `no episode for ${m.slug}`)
    for (const [slug, e] of Object.entries(eps)) {
      count++
      const at = `${t.id}/${b}/${slug}`
      const L = LIMITS[b]
      if (e.module !== slug) fail(at, 'module field does not match its key')
      if (!modules.some(m => m.slug === slug)) fail(at, 'not a module of this world')
      for (const c of [e.lead, ...e.with]) if (!CAST[c]) fail(at, `unknown friend ${c}`)
      if (!PLACES[e.place]) fail(at, `unknown place ${e.place}`)
      if (e.pages.length < L.pages[0] || e.pages.length > L.pages[1]) fail(at, `${e.pages.length} pages (want ${L.pages[0]} to ${L.pages[1]})`)
      const all = e.pages.map(p => p.text).join(' ')
      const g = fkGrade(all)
      if (g > L.grade) fail(at, `reading level grade ${g.toFixed(1)} (want ${L.grade} or less)`)
      e.pages.forEach((p, i) => {
        const s = (p.text.match(/[.!?]+["\u201d']?(\s|$)/g) || []).length
        if (s > L.sentences) fail(at, `page ${i + 1} has ${s} sentences (want ${L.sentences} or fewer)`)
        if ((p.text.match(/!/g) || []).length > 1) fail(at, `page ${i + 1} has more than one exclamation mark`)
        if (/\b[A-Z]{4,}\b/.test(p.text.replace(/\b(NASA|USDA|NOAA|LEED|HVAC|USGS)\b/g, ''))) fail(at, `page ${i + 1} has ALL CAPS`)
        if (/\b(die|dies|dying|dead|death|kill|kills|killed|killing|disaster|catastroph\w*|starv\w*|poison\w*|drown\w*)\b/i.test(p.text)) fail(at, `page ${i + 1} has a word the story rules leave out`)
      })
      if (!e.bigIdea || !e.tellBack) fail(at, 'missing big idea or tell-it-back question')
      if (!e.tryIt?.steps?.length) fail(at, 'missing a try-it activity')
      if (!e.words?.length) fail(at, 'no words to know')
      if (e.facts.length < 2) fail(at, 'fewer than 2 checked facts')
      for (const f of e.facts) if (!/^https:\/\/[^\s]+$/.test(f.source)) fail(at, `fact without an https source: ${f.claim.slice(0, 40)}`)
      if (e.quiz.length < 3 || e.quiz.length > 5) fail(at, `${e.quiz.length} quiz questions (want 3 to 5)`)
      for (const q of e.quiz) if (q.correctIndex < 0 || q.correctIndex >= q.options.length || q.options.length < 2) fail(at, `bad quiz question: ${q.question.slice(0, 40)}`)
    }
  }
}
console.log(`${count} episodes checked, ${problems} problems`)
process.exit(problems ? 1 : 0)
