// Plain-language names for the project roles. The stored roles are unchanged:
// Owner, Manager (ADMIN), Editor (CONTRIBUTOR), Moderator and Viewer (a follower).

import type { MemberRole } from './files'

export const ROLE_INFO: Record<MemberRole, { label: string; summary: string }> = {
  OWNER: { label: 'Owner', summary: 'Full control, including who the managers are.' },
  ADMIN: { label: 'Manager', summary: 'Manages files, people and settings. Cannot change the owner.' },
  CONTRIBUTOR: { label: 'Editor', summary: 'Sees all team items and edits the files they are given.' },
  MODERATOR: { label: 'Moderator', summary: 'An editor who also moderates discussions.' },
  VIEWER: { label: 'Viewer', summary: 'A follower: sees what is shared with followers, and can comment.' },
}

const ORDER: MemberRole[] = ['OWNER', 'ADMIN', 'MODERATOR', 'CONTRIBUTOR', 'VIEWER']

export const roleLabel = (role: string) => ROLE_INFO[role as MemberRole]?.label ?? role

/** Roles the current person may give to others. Only the owner appoints managers; nobody hands out ownership here. */
export function assignableRoles(actor: { isCreator: boolean; role: MemberRole | null }): MemberRole[] {
  const base: MemberRole[] = ['MODERATOR', 'CONTRIBUTOR', 'VIEWER']
  return actor.isCreator || actor.role === 'OWNER' ? ['ADMIN', ...base] : base
}

/** Whether the actor may change or remove this person. Managers cannot touch owners or other managers. */
export function canChangePerson(actor: { isCreator: boolean; role: MemberRole | null; userId: string | null }, target: { role: string; userId: string }): boolean {
  if (target.userId === actor.userId) return false
  if (target.role === 'OWNER') return false
  const isOwner = actor.isCreator || actor.role === 'OWNER'
  if (isOwner) return true
  return actor.role === 'ADMIN' && target.role !== 'ADMIN'
}

export const sortByRole = <T extends { role: string }>(people: T[]): T[] =>
  [...people].sort((a, b) => ORDER.indexOf(a.role as MemberRole) - ORDER.indexOf(b.role as MemberRole))
