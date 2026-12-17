import test from 'node:test'
import assert from 'node:assert/strict'
const mod = await import('../auth.config.ts')
const cfg = (mod.default || mod).authConfig ?? (mod.default || mod)
const authorized = cfg.callbacks.authorized

function call(method, path, loggedIn = false) {
  const url = new URL('https://www.projxodus.com' + path)
  const out = authorized({ auth: loggedIn ? { user: { id: 'u' } } : null, request: { nextUrl: url, method } })
  return out === true ? 'allow' : out instanceof Response ? out.status : out
}

test('signed-out visitors can read the public initiative data', () => {
  for (const name of ['meetings', 'polls', 'volunteers', 'decisions', 'changes', 'section-comments']) assert.equal(call('GET', `/api/projects/p1/${name}`), 'allow', name)
  assert.equal(call('GET', '/api/projects/p1/timeline/t1/ics'), 'allow')
  assert.equal(call('GET', '/api/projects/p1/unsubscribe'), 'allow')
})

test('writes and other project data stay behind sign-in', () => {
  for (const name of ['polls', 'volunteers', 'decisions', 'section-comments']) assert.equal(call('POST', `/api/projects/p1/${name}`), 401, name)
  assert.equal(call('GET', '/api/projects/p1/members'), 401)
  assert.equal(call('GET', '/api/projects/p1/files'), 401)
  assert.equal(call('GET', '/api/projects/p1/timeline'), 401)
  assert.equal(call('GET', '/api/projects/p1/polls/q1/vote'), 401)
  assert.equal(call('PUT', '/api/projects/p1/unsubscribe'), 401)
})
