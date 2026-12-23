import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { getAccess } from './access-server'
import { isCollaborator, isMemberOrFollower, type Access } from './access'

type Gate = { access: Access & { visibility: string }; userId: string; error?: undefined } | { error: NextResponse }

async function gate(projectId: string, allow: (a: Access) => boolean, denied: string): Promise<Gate> {
  const session = await auth()
  if (!session?.user?.id) return { error: NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 }) }
  const access = await getAccess(projectId, session.user.id)
  if (!access) return { error: NextResponse.json({ success: false, error: 'Initiative not found.' }, { status: 404 }) }
  if (!allow(access)) return { error: NextResponse.json({ success: false, error: denied }, { status: 403 }) }
  return { access, userId: session.user.id }
}

/** Team-only areas: chat, research, learning, subgroups, Sage, documents, files, timeline. */
export function requireCollaborator(projectId: string) {
  return gate(projectId, isCollaborator, 'This part of the initiative is for its collaborators.')
}

/** Areas followers share with the team, such as the public discussion. */
export function requireFollowerOrTeam(projectId: string) {
  return gate(projectId, isMemberOrFollower, 'Follow this initiative to take part.')
}

/** Reading an initiative at all: any signed-in person for a public one, otherwise only its team and followers. */
export async function requireVisible(projectId: string): Promise<Gate> {
  const session = await auth()
  if (!session?.user?.id) return { error: NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 }) }
  const access = await getAccess(projectId, session.user.id)
  // The same answer whether it doesn't exist or isn't theirs, so nobody can probe for private ones.
  if (!access || (access.visibility !== 'PUBLIC' && !isMemberOrFollower(access))) return { error: NextResponse.json({ success: false, error: 'Initiative not found.' }, { status: 404 }) }
  return { access, userId: session.user.id }
}
