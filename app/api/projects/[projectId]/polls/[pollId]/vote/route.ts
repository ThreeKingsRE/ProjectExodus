import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { involvementContext } from '@/lib/projects/involvement-server'
import { canVote, tally } from '@/lib/projects/involvement'

// POST - Vote (or change your vote). Followers only, unless the poll is for the team.
export async function POST(request: NextRequest, { params }: { params: Promise<{ projectId: string; pollId: string }> }) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in to vote.' }, { status: 401 })
    const { projectId, pollId } = await params
    const ctx = await involvementContext(projectId, session.user.id)
    const poll = await prisma.projectPoll.findFirst({ where: { id: pollId, projectId } })
    if (!ctx || !poll) return NextResponse.json({ success: false, error: 'Poll not found.' }, { status: 404 })
    if (poll.closed) return NextResponse.json({ success: false, error: 'This poll is closed.' }, { status: 400 })
    if (!canVote(poll, ctx.access)) {
      return NextResponse.json({ success: false, error: poll.audience === 'TEAM' ? 'This poll is for the team.' : 'Follow this initiative to vote.' }, { status: 403 })
    }
    const body = await request.json().catch(() => ({}))
    const optionIndex = body?.optionIndex
    if (!Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex >= poll.options.length) {
      return NextResponse.json({ success: false, error: 'Pick one of the answers.' }, { status: 400 })
    }
    const userId = session.user.id
    const first = !(await prisma.projectPollVote.findUnique({ where: { pollId_userId: { pollId, userId } }, select: { id: true } }))
    await prisma.$transaction([
      prisma.projectPollVote.upsert({ where: { pollId_userId: { pollId, userId } }, create: { pollId, userId, optionIndex }, update: { optionIndex } }),
      // Voting counts, once per poll
      ...(first ? [prisma.projectContribution.create({ data: { projectId, userId, type: 'POLL_VOTED', referenceId: pollId, points: 1 } })] : []),
    ])
    const votes = await prisma.projectPollVote.findMany({ where: { pollId }, select: { optionIndex: true } })
    return NextResponse.json({ success: true, data: { counts: tally(poll.options.length, votes), total: votes.length, myVote: optionIndex } })
  } catch (error) {
    console.error('Error voting:', error)
    return NextResponse.json({ success: false, error: 'Could not save your vote.' }, { status: 500 })
  }
}
