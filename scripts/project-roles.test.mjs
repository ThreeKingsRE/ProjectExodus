import test from 'node:test'
import assert from 'node:assert/strict'
const m = await import('../lib/projects/roles.ts')
const { assignableRoles, canChangePerson, roleLabel, sortByRole } = m.default || m

const owner = { userId: 'o', isCreator: true, role: 'OWNER' }
const manager = { userId: 'm', isCreator: false, role: 'ADMIN' }

test('plain-language role names', () => {
  assert.equal(roleLabel('ADMIN'), 'Manager')
  assert.equal(roleLabel('CONTRIBUTOR'), 'Editor')
  assert.equal(roleLabel('VIEWER'), 'Follower')
})

test('only the owner can appoint managers; nobody assigns ownership', () => {
  assert.ok(assignableRoles(owner).includes('ADMIN'))
  assert.ok(!assignableRoles(manager).includes('ADMIN'))
  assert.ok(!assignableRoles(owner).includes('OWNER'))
})

test('managers cannot change owners, other managers or themselves', () => {
  assert.equal(canChangePerson(owner, { userId: 'm', role: 'ADMIN' }), true)
  assert.equal(canChangePerson(manager, { userId: 'e', role: 'CONTRIBUTOR' }), true)
  assert.equal(canChangePerson(manager, { userId: 'x', role: 'ADMIN' }), false)
  assert.equal(canChangePerson(manager, { userId: 'o', role: 'OWNER' }), false)
  assert.equal(canChangePerson(manager, { userId: 'm', role: 'ADMIN' }), false)
  assert.equal(canChangePerson({ userId: 'e', isCreator: false, role: 'CONTRIBUTOR' }, { userId: 'v', role: 'VIEWER' }), false)
})

test('people sort owner first, viewers last', () => {
  assert.deepEqual(sortByRole([{ role: 'VIEWER' }, { role: 'OWNER' }, { role: 'CONTRIBUTOR' }]).map(p => p.role), ['OWNER', 'CONTRIBUTOR', 'VIEWER'])
})
