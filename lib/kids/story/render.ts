/**
 * Turns a Willow Bend story episode into what the kids site already knows how to show: lesson HTML
 * (for the lesson player, read-aloud and stars), a quiz, a teaching guide, and a picture book
 * (for the page-by-page reader). Pure functions, safe to test.
 */
import type { StoryBand, StoryEpisode } from './types'
import { CAST, PLACES } from './cast'
import { SKILLS } from './skills'
import type { GuideLesson } from '../guide-build'
import type { KidsBook, SceneArt } from '../library/types'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const names = (ids: string[]) => {
  const n = ids.map(i => CAST[i as keyof typeof CAST]?.name).filter(Boolean)
  return n.length <= 1 ? n.join('') : `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`
}

/** The episode as one lesson's HTML: the story with picture ideas, then the big idea and activities. */
export function storyHtml(e: StoryEpisode): string {
  const out: string[] = ['<div class="lesson-content kids-story">']
  out.push(`<p class="kids-story-meta">With ${esc(names([e.lead, ...e.with]))} · ${esc(PLACES[e.place]?.name || '')}</p>`)
  if (e.callback) out.push(`<p class="kids-story-callback">${esc(e.callback)}</p>`)
  for (const p of e.pages) {
    out.push('<div class="kids-story-page">')
    if (p.picture) out.push(`<div class="kids-draw-it"><p class="kids-draw-it-label">Draw it!</p><p>${esc(p.picture)}</p></div>`)
    out.push(`<p>${esc(p.text)}</p></div>`)
  }
  out.push(`<div class="chapter-summary"><h3>The big idea</h3><p>${esc(e.bigIdea)}</p></div>`)
  if (e.skill && SKILLS[e.skill]) {
    const k = SKILLS[e.skill]
    out.push(`<div class="kids-superpower"><p class="kids-superpower-label">${k.emoji} Thinking superpower: ${esc(k.name)}</p><p>${esc(k.kid)}</p></div>`)
  }
  if (e.words.length) out.push(`<h3>Words to know</h3><ul>${e.words.map(w => `<li><strong>${esc(w.word)}</strong>: ${esc(w.meaning)}</li>`).join('')}</ul>`)
  out.push(`<div class="reflection-question"><p>${esc(e.tellBack)}</p></div>`)
  out.push(`<div class="activity-box"><h4>${esc(e.tryIt.title)}</h4><ol>${e.tryIt.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>`)
  out.push('</div>')
  return out.join('\n')
}

export function storyQuiz(e: StoryEpisode) {
  return e.quiz.map((q, i) => ({ id: `${e.module}-q${i + 1}`, question: q.question, options: q.options, correctIndex: q.correctIndex, explanation: q.explanation }))
}

/** A parent's teaching guide for the episode */
export function storyGuide(e: StoryEpisode, lessonId: string, minutes: number): GuideLesson {
  const parts = e.pages.length > 3 ? [`The story: ${e.title}`] : []
  return {
    id: lessonId,
    title: e.title,
    minutes,
    parts,
    bigIdeas: e.skill && SKILLS[e.skill] ? [e.bigIdea, `Thinking superpower: ${SKILLS[e.skill].name}. ${SKILLS[e.skill].kid}`] : [e.bigIdea],
    words: e.words.map(w => `${w.word} (${w.meaning})`),
    wonder: [],
    activities: [e.tryIt],
    drawIt: e.pages.map(p => p.picture).filter((p): p is string => !!p).slice(0, 4),
    ask: [
      e.tellBack,
      `What did ${CAST[e.lead]?.name || 'the friends'} notice or find out first?`,
      `How did the friends work it out together? Who did they ask?`,
      'Where could we see something like this around our home or neighborhood?',
    ],
  }
}

const SKY: Record<string, SceneArt['sky']> = {
  hilltop: 'day', creek: 'day', garden: 'garden', 'fix-it-shed': 'dusk', 'maple-street': 'day', depot: 'dawn',
  school: 'day', market: 'garden', river: 'sea', farm: 'garden', 'town-hall': 'dusk', home: 'dawn',
}

/** The episode as a picture book, for the page-by-page reader (art is a placeholder scene until drawn) */
export function storyBook(e: StoryEpisode, band: StoryBand, topic: string): KidsBook {
  const friends = e.with.map(c => CAST[c]?.emoji).filter(Boolean).slice(0, 4)
  return {
    slug: `story-${band}-${topic}-${e.module}`,
    title: e.title,
    summary: e.bigIdea,
    ages: band === 'sprouts' ? '6 to 10' : '11 to 13',
    shelf: band,
    language: 'en',
    topics: [topic],
    credits: [{ role: 'Written by', name: 'Projxodus Kids' }],
    license: { name: 'Projxodus Kids' },
    cover: { kind: 'scene', sky: SKY[e.place] || 'day', hero: CAST[e.lead]?.emoji || '🌱', friends },
    talkAboutIt: [e.tellBack],
    pages: e.pages.map((p, i) => ({
      text: p.text,
      alt: p.picture || '',
      art: { kind: 'scene', sky: SKY[e.place] || 'day', hero: i === 0 ? PLACES[e.place]?.emoji || '🏞️' : CAST[e.lead]?.emoji || '🌱', friends },
    })),
  }
}
