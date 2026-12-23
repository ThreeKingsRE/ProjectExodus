import test from 'node:test'
import assert from 'node:assert/strict'
const m = await import('../lib/projects/section-comments.ts')
const { sectionKeyFor, parseCommentInput, canDeleteComment, replyTargetError, conversationWith, excerpt, COMMENT_MAX } = m.default || m

test('a section key comes from its title and survives bold and links', () => {
  assert.equal(sectionKeyFor('The tenants’ demands'), 'the-tenants-demands')
  assert.equal(sectionKeyFor('**Latest** [version](https://x.com)'), 'latest-version')
  assert.ok(sectionKeyFor('A very long section title that goes on and on forever and ever').length <= 40)
})

test('comments need text, a known section and a sane length', () => {
  assert.equal(parseCommentInput({ sectionKey: 'timeline', body: '  Good point  ' }).data.body, 'Good point')
  assert.equal(parseCommentInput({ sectionKey: 'timeline', body: '   ' }).ok, false)
  assert.equal(parseCommentInput({ sectionKey: 'Bad Key!', body: 'hi' }).ok, false)
  assert.equal(parseCommentInput({ sectionKey: 'timeline', body: 'x'.repeat(COMMENT_MAX + 1) }).ok, false)
  assert.equal(parseCommentInput(null).ok, false)
  assert.equal(parseCommentInput({ sectionKey: 'a', sectionTitle: 'T\n\nitle', body: 'hi' }).data.sectionTitle, 'T itle')
})

test('authors remove their own comments and managers remove any', () => {
  const c = { userId: 'u1' }
  assert.equal(canDeleteComment(c, { userId: 'u1', isManager: false }), true)
  assert.equal(canDeleteComment(c, { userId: 'u2', isManager: false }), false)
  assert.equal(canDeleteComment(c, { userId: 'u2', isManager: true }), true)
  assert.equal(canDeleteComment(c, { userId: null, isManager: false }), false)
})

test('replies go under a top-level comment in the same section and project', () => {
  const top = { projectId: 'p1', sectionKey: 'plan', parentId: null }
  assert.equal(replyTargetError(top, 'p1', 'plan'), null)
  assert.match(replyTargetError(null, 'p1', 'plan'), /gone/)
  assert.match(replyTargetError({ ...top, projectId: 'p2' }, 'p1', 'plan'), /gone/)
  assert.match(replyTargetError({ ...top, parentId: 'c1' }, 'p1', 'plan'), /original/)
  assert.match(replyTargetError(top, 'p1', 'other'), /another section/)
})

test('a reply carries its parent id; a normal comment has none', () => {
  assert.equal(parseCommentInput({ sectionKey: 'plan', body: 'hi', parentId: ' c9 ' }).data.parentId, 'c9')
  assert.equal(parseCommentInput({ sectionKey: 'plan', body: 'hi' }).data.parentId, null)
})

test('excerpts are short and single line', () => {
  assert.equal(excerpt('a\n\n b'), 'a b')
  assert.ok(excerpt('x'.repeat(500)).length <= 140)
})

test('everyone in a conversation hears about a new reply, once each, except the writer', () => {
  const by = userId => ({ userId })
  assert.deepEqual(conversationWith(by('ana'), [by('boss'), by('ana'), by('boss')], 'ana'), ['boss'])
  assert.deepEqual(conversationWith(by('ana'), [by('boss'), by('ben')], 'boss'), ['ana', 'ben'])
  assert.deepEqual(conversationWith(by('ana'), [], 'ana'), [])
  assert.equal(conversationWith(by('ana'), Array.from({ length: 50 }, (_, i) => by(`u${i}`)), 'x').length, 20)
})

test('a second identical submit within a minute is a duplicate, not a new comment', () => {
  const { findDuplicateComment, DUPLICATE_WINDOW_MS } = m.default || m
  const now = Date.parse('2026-12-23T12:00:00Z')
  const recent = [{ id: 'c1', sectionKey: 'timeline', parentId: null, body: 'Good point', createdAt: new Date(now - 5_000) }]
  assert.equal(findDuplicateComment(recent, { sectionKey: 'timeline', parentId: null, body: 'Good point' }, now)?.id, 'c1')
  assert.equal(findDuplicateComment(recent, { sectionKey: 'timeline', parentId: null, body: 'Another point' }, now), null)
  assert.equal(findDuplicateComment(recent, { sectionKey: 'budget', parentId: null, body: 'Good point' }, now), null)
  assert.equal(findDuplicateComment(recent, { sectionKey: 'timeline', parentId: 'p1', body: 'Good point' }, now), null)
  assert.equal(findDuplicateComment(recent, { sectionKey: 'timeline', parentId: null, body: 'Good point' }, now + DUPLICATE_WINDOW_MS + 1), null)
})
