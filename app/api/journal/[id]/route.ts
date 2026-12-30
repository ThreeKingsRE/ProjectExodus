import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { deleteJournal } from '@/lib/journal/server'

export const dynamic = 'force-dynamic'

/** DELETE /api/journal/<id>: removes one of your own entries */
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ error: 'Sign in first' }, { status: 401 })
  const { id } = await params
  const ok = await deleteJournal(session.user.id, id)
  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: 'Not found' }, { status: 404 })
}
