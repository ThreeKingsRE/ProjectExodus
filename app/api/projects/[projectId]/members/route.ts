import { NextRequest, NextResponse } from 'next/server'
import { getAccess } from '@/lib/projects/access-server'
import { canInviteAs } from '@/lib/projects/access'
import { createInvite, InviteError } from '@/lib/projects/invites-server'
import { auth } from '@/auth'
import { assignableRoles, canChangePerson } from '@/lib/projects/roles'
import type { MemberRole } from '@/lib/projects/files'
import { prisma } from '@/lib/db'
import { requireVisible } from '@/lib/projects/guard'
import { memberFields } from '@/lib/projects/workspace-project'
import { publicPageChanged } from '@/lib/projects/public-cache'
import { isPublicProject } from '@/lib/projects/public-view'

// GET - Get all project members
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params
    const seen = await requireVisible(projectId)
    if (seen.error) return seen.error
    const { searchParams } = new URL(request.url)
    const role = searchParams.get('role')
    const search = searchParams.get('search')

    const whereClause: any = { projectId }

    if (role) {
      whereClause.role = role
    }

    const members = await prisma.projectMember.findMany({
      where: whereClause,
      select: {
        ...memberFields,
        user: { select: { id: true, name: true, image: true, bio: true } },
        recognitions: { select: { id: true, badge: true, earnedAt: true } },
      },
      orderBy: [
        { role: 'asc' }, // Owners first
        { contributionScore: 'desc' },
      ],
    })

    // Filter by search if provided
    let filteredMembers = members
    if (search) {
      const searchLower = search.toLowerCase()
      filteredMembers = members.filter(
        (m: typeof members[number]) =>
          m.user.name?.toLowerCase().includes(searchLower) ||
          m.user.email?.toLowerCase().includes(searchLower)
      )
    }

    // Get role counts
    const roleCounts = await prisma.projectMember.groupBy({
      by: ['role'],
      where: { projectId },
      _count: { role: true },
    })

    return NextResponse.json({
      success: true,
      data: {
        members: filteredMembers,
        roleCounts: Object.fromEntries(
          roleCounts.map((r: { role: string; _count: { role: number } }) => [r.role, r._count.role])
        ),
        total: members.length,
      },
    })
  } catch (error) {
    console.error('Error fetching members:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch members' },
      { status: 500 }
    )
  }
}

// POST - Join project or invite member
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { projectId } = await params
    const body = await request.json()
    const { userId, role } = body

    // If no userId provided, user is joining themselves
    const targetUserId = userId || session.user.id
    const isSelfJoin = targetUserId === session.user.id

    // Owners and admins add people by invitation; the person accepts to join.
    if (!isSelfJoin) {
      const access = await getAccess(projectId, session.user.id)
      const inviteRole = typeof role === 'string' && role !== 'VIEWER' && role !== 'OWNER' ? role : 'CONTRIBUTOR'
      if (!access || !canInviteAs(inviteRole, access)) {
        return NextResponse.json(
          { success: false, error: 'Only the initiative owner and admins can invite collaborators' },
          { status: 403 }
        )
      }
      try {
        const { invite, emailed } = await createInvite({ projectId, invitedById: session.user.id, userId: targetUserId, role: inviteRole })
        return NextResponse.json({ success: true, data: { inviteId: invite.id, emailed }, message: 'Invitation sent' })
      } catch (err) {
        if (err instanceof InviteError) return NextResponse.json({ success: false, error: err.message }, { status: err.status })
        throw err
      }
    }

    // Check if already a member
    const existingMember = await prisma.projectMember.findUnique({
      where: {
        projectId_userId: {
          projectId,
          userId: targetUserId,
        },
      },
    })

    if (existingMember) {
      return NextResponse.json(
        { success: false, error: 'User is already a member' },
        { status: 400 }
      )
    }

    if (isSelfJoin) {
      // Following yourself in is only for initiatives anyone can already see in public.
      // Private, draft and hidden ones are joined by invitation or an approved request.
      const target = await prisma.project.findUnique({ where: { id: projectId }, select: { visibility: true, layoutConfig: true } })
      if (!target || !isPublicProject(target)) {
        return NextResponse.json(
          { success: false, error: 'This initiative requires an invitation.' },
          { status: 403 }
        )
      }

      // User joining themselves - check prerequisites
      const prerequisites = await prisma.projectPrerequisite.findMany({
        where: { projectId },
      })

      if (prerequisites.length > 0) {
        // Redirect to prerequisite check
        return NextResponse.json({
          success: false,
          error: 'Please complete prerequisites first',
          requiresPrerequisites: true,
        })
      }

      // Join as viewer initially
      const member = await prisma.projectMember.create({
        data: {
          projectId,
          userId: targetUserId,
          role: 'VIEWER',
          joinedAt: new Date(),
        },
        include: {
          user: {
            select: {
              id: true,
              name: true,
              
              image: true,
            },
          },
        },
      })

      await publicPageChanged(projectId)
      return NextResponse.json({
        success: true,
        data: member,
        message: 'Joined project successfully',
      })
    }

    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 })
  } catch (error) {
    console.error('Error adding member:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to add member' },
      { status: 500 }
    )
  }
}

// PUT - Update member role
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { projectId } = await params
    const body = await request.json()
    const { memberId, role } = body

    if (!memberId || !role) {
      return NextResponse.json(
        { success: false, error: 'Member ID and role required' },
        { status: 400 }
      )
    }

    // Check if admin
    const membership = await prisma.projectMember.findUnique({
      where: {
        projectId_userId: {
          projectId,
          userId: session.user.id,
        },
      },
    })

    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: { creatorId: true },
    })

    const isOwner = project?.creatorId === session.user.id
    const isAdmin = isOwner || membership?.role === 'ADMIN' || membership?.role === 'OWNER'

    if (!isAdmin) {
      return NextResponse.json(
        { success: false, error: 'Only admins can change roles' },
        { status: 403 }
      )
    }

    // Get member to update
    const memberToUpdate = await prisma.projectMember.findUnique({
      where: { id: memberId },
    })

    if (!memberToUpdate || memberToUpdate.projectId !== projectId) {
      return NextResponse.json(
        { success: false, error: 'Member not found' },
        { status: 404 }
      )
    }

    // Can't change owner's role unless you're the owner
    if (memberToUpdate.role === 'OWNER' && !isOwner) {
      return NextResponse.json(
        { success: false, error: 'Cannot change owner role' },
        { status: 403 }
      )
    }

    // Managers may not change other managers, appoint managers, or change themselves
    {
      const actor = { userId: session.user.id, isCreator: isOwner, role: (membership?.role ?? null) as MemberRole | null }
      if (!canChangePerson(actor, { userId: memberToUpdate.userId, role: memberToUpdate.role })) {
        return NextResponse.json({ success: false, error: 'You cannot change this person\'s role.' }, { status: 403 })
      }
      if (role !== 'OWNER' && !assignableRoles(actor).includes(role)) {
        return NextResponse.json({ success: false, error: 'You cannot give that role.' }, { status: 403 })
      }
    }

    // Can't make someone else an owner
    if (role === 'OWNER' && !isOwner) {
      return NextResponse.json(
        { success: false, error: 'Only the owner can transfer ownership' },
        { status: 403 }
      )
    }

    const updatedMember = await prisma.projectMember.update({
      where: { id: memberId },
      data: { role },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            
            image: true,
          },
        },
      },
    })

    return NextResponse.json({
      success: true,
      data: updatedMember,
    })
  } catch (error) {
    console.error('Error updating member:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update member' },
      { status: 500 }
    )
  }
}

// DELETE - Remove member
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { projectId } = await params
    const { searchParams } = new URL(request.url)
    const memberId = searchParams.get('id')

    if (!memberId) {
      return NextResponse.json(
        { success: false, error: 'Member ID required' },
        { status: 400 }
      )
    }

    const memberToRemove = await prisma.projectMember.findUnique({
      where: { id: memberId },
    })

    if (!memberToRemove || memberToRemove.projectId !== projectId) {
      return NextResponse.json(
        { success: false, error: 'Member not found' },
        { status: 404 }
      )
    }

    const isLeavingSelf = memberToRemove.userId === session.user.id

    if (!isLeavingSelf) {
      // Check if admin
      const membership = await prisma.projectMember.findUnique({
        where: {
          projectId_userId: {
            projectId,
            userId: session.user.id,
          },
        },
      })

      const project = await prisma.project.findUnique({
        where: { id: projectId },
        select: { creatorId: true },
      })

      const isAdmin =
        project?.creatorId === session.user.id ||
        membership?.role === 'ADMIN' ||
        membership?.role === 'OWNER'

      if (!isAdmin) {
        return NextResponse.json(
          { success: false, error: 'Only admins can remove members' },
          { status: 403 }
        )
      }
    }

    // Can't remove the owner
    if (memberToRemove.role === 'OWNER') {
      return NextResponse.json(
        { success: false, error: 'Cannot remove the project owner' },
        { status: 400 }
      )
    }

    // Remove member and related data
    await prisma.$transaction([
      prisma.projectMemberRecognition.deleteMany({
        where: { projectId, userId: memberToRemove.userId },
      }),
      prisma.projectNotification.deleteMany({
        where: { projectId, userId: memberToRemove.userId },
      }),
      prisma.projectMember.delete({
        where: { id: memberId },
      }),
    ])

    await publicPageChanged(projectId)
    return NextResponse.json({
      success: true,
      message: isLeavingSelf ? 'Left project' : 'Member removed',
    })
  } catch (error) {
    console.error('Error removing member:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to remove member' },
      { status: 500 }
    )
  }
}
