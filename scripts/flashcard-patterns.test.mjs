import test from 'node:test'
import assert from 'node:assert/strict'
const mod = await import('../lib/learning/flashcard-patterns.ts')
const { principlePatterns } = mod.default || mod

function allMatches(text) {
  return principlePatterns().flatMap((re) => [...text.matchAll(re)].map((m) => m[0].trim()))
}

test('finds principle and rule phrases', () => {
  const found = allMatches('The Pareto principle says most effects come from few causes. Follow the rule of three.')
  assert.ok(found.some((m) => /Pareto principle/.test(m)), found.join(' | '))
  assert.ok(found.some((m) => /rule of three/.test(m)), found.join(' | '))
})

test('a long run of words with no principle after it is handled in linear time (Composting froze the page)', () => {
  const words = Array.from({ length: 60 }, (_, i) => `Word${'abcdefghij'[i % 10]}lettersonly`.replace(/\d/g, '')).join(' ')
  const text = `${words}. ${words}, ${words}`
  const started = performance.now()
  allMatches(text)
  const ms = performance.now() - started
  assert.ok(ms < 250, `took ${ms.toFixed(0)} ms`)
})
