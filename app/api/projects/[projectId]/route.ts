import { NextResponse } from 'next/server'
import { normalizeSurveyUrl } from '@/lib/projects/linked-text'
import { parseApprovalsNeeded, cleanReason } from '@/lib/projects/changes'
import { logChange } from '@/lib/projects/changes-server'
import { normalizeSocialLinks } from '@/lib/projects/social-links'
import { parseVentureType } from '@/lib/projects/ventureType'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'
import { projectPageFields, projectPublication } from '@/lib/projects/public-view'
import { revalidateTag } from 'next/cache'
import { publicSummaryTag } from '@/lib/projects/public-previews'
import { involvementContext } from '@/lib/projects/involvement-server'
import { isCollaborator } from '@/lib/projects/access'
import { memberFields, withoutSecrets } from '@/lib/projects/workspace-project'
import { publicListChanged } from '@/lib/projects/public-cache'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
    // Its members and followers, or anyone for a public initiative that isn't hidden from the public.
    // The same answer whether it doesn't exist or isn't theirs, so nobody can probe for private ones.
    const seen = await involvementContext(projectId, session.user.id)
    if (!seen || !seen.canSee) {
      return NextResponse.json({ success: false, error: 'Project not found' }, { status: 404 })
    }
    const team = isCollaborator(seen.access)

    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            image: true
          }
        },
        // The member list is for the team; everyone else gets the count only
        ...(team ? { members: { select: memberFields } } : {}),
        _count: {
          select: {
            members: true,
            messages: true,
            learningModules: true
          }
        }
      }
    })

    if (!project) {
      return NextResponse.json(
        { success: false, error: 'Project not found' },
        { status: 404 }
      )
    }

    // Followers and visitors get only the public page's fields; never the raw config or the calendar link
    return NextResponse.json({
      success: true,
      data: team ? withoutSecrets(project) : projectPageFields(project)
    })
  } catch (error) {
    console.error('Error fetching project:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch project' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Check if user is the creator
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: { creatorId: true, visibility: true, layoutConfig: true }
    })

    if (!project) {
      return NextResponse.json(
        { success: false, error: 'Project not found' },
        { status: 404 }
      )
    }

    if (project.creatorId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: 'Only the project creator can edit this project' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const { name, description, goal, status } = body
    const previousLayout = (project.layoutConfig || {}) as Record<string, unknown>
    const publication = projectPublication(project.visibility, body.hideFromPublic)
    // Optional owner-set survey link: https only; '' clears it
    const surveyUrl = typeof body.surveyUrl === 'string' ? normalizeSurveyUrl(body.surveyUrl) : undefined
    if (surveyUrl === null) {
      return NextResponse.json({ success: false, error: 'The survey link must be a full https:// address.' }, { status: 400 })
    }
    // Optional donate link: money moves outside the site. https only; '' clears it
    const donateUrl = typeof body.donateUrl === 'string' ? normalizeSurveyUrl(body.donateUrl) : undefined
    if (donateUrl === null) {
      return NextResponse.json({ success: false, error: 'The donate link must be a full https:// address.' }, { status: 400 })
    }
    const social = body.socialLinks !== undefined ? normalizeSocialLinks(body.socialLinks) : null
    if (social && !social.ok) {
      return NextResponse.json({ success: false, error: social.error }, { status: 400 })
    }
    const approvals = parseApprovalsNeeded(body.approvalsNeeded)
    if (approvals !== null && Number.isNaN(approvals)) {
      return NextResponse.json({ success: false, error: 'Approvals needed must be a whole number from 0 to 10.' }, { status: 400 })
    }
    const venture = body && typeof body === 'object' ? parseVentureType(body) : null

    const updated = await prisma.project.update({
      where: { id: projectId },
      data: {
        name: name?.trim() || undefined,
        description: description?.trim() || undefined,
        goal: typeof goal === 'string' ? goal.trim() || null : undefined,
        status: status || undefined,
        ...(typeof body.hideFromPublic === 'boolean' || typeof body.publicStory === 'string' || typeof body.surveyUrl === 'string' || approvals !== null || typeof body.donateUrl === 'string' || typeof body.tagline === 'string' || typeof body.mission === 'string' || social || venture ? {
          layoutConfig: {
            ...previousLayout,
            ...(typeof body.hideFromPublic === 'boolean' ? { hideFromPublic: publication.hideFromPublic } : {}),
            ...(typeof body.publicStory === 'string' ? { publicStory: body.publicStory.slice(0, 40000) } : {}),
            ...(typeof body.surveyUrl === 'string' ? { surveyUrl: surveyUrl ?? '' } : {}),
            ...(approvals !== null ? { approvalsNeeded: approvals } : {}),
            ...(typeof body.donateUrl === 'string' ? { donateUrl: donateUrl ?? '' } : {}),
            ...(typeof body.tagline === 'string' ? { tagline: body.tagline.trim().slice(0, 200) } : {}),
            ...(typeof body.mission === 'string' ? { mission: body.mission.trim().slice(0, 2000) } : {}),
            ...(social && social.ok ? { socialLinks: social.links } : {}),
            ...(venture ?? {}),
          },
        } : {}),
      },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            image: true
          }
        },
        _count: {
          select: {
            members: true,
            learningModules: true
          }
        }
      }
    })
    // File previews cache the name and visibility; show changes right away
    revalidateTag(publicSummaryTag(updated.slug), { expire: 0 })
    publicListChanged()

    // Keep every version of the story: who changed it, why, and the text before and after
    const oldStory = typeof previousLayout.publicStory === 'string' ? previousLayout.publicStory : ''
    if (typeof body.publicStory === 'string' && body.publicStory.slice(0, 40000) !== oldStory) {
      await logChange({
        projectId, userId: session.user.id, kind: 'STORY', summary: 'Updated the public story',
        reason: cleanReason(body.changeReason), before: oldStory, after: body.publicStory.slice(0, 40000),
        isPublic: publication.hideFromPublic === false,
      })
    }
    if (approvals !== null && approvals !== Number(previousLayout.approvalsNeeded ?? 0)) {
      await logChange({ projectId, userId: session.user.id, kind: 'SETTING', summary: `Files now need ${approvals} ${approvals === 1 ? 'approval' : 'approvals'} before going Public`, isPublic: false })
    }

    return NextResponse.json({
      success: true,
      data: withoutSecrets(updated)
    })
  } catch (error) {
    console.error('Error updating project:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update project' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ projectId: string }> }
) {
  try {
    const { projectId } = await params
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Check if user is the creator
    const project = await prisma.project.findUnique({
      where: { id: projectId },
      select: { creatorId: true, slug: true }
    })

    if (!project) {
      return NextResponse.json(
        { success: false, error: 'Project not found' },
        { status: 404 }
      )
    }

    if (project.creatorId !== session.user.id) {
      return NextResponse.json(
        { success: false, error: 'Only the project creator can delete this project' },
        { status: 403 }
      )
    }

    // Delete project (cascades to members, messages)
    await prisma.project.delete({
      where: { id: projectId }
    })
    revalidateTag(publicSummaryTag(project.slug), { expire: 0 })
    publicListChanged()

    return NextResponse.json({
      success: true,
      message: 'Project deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting project:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete project' },
      { status: 500 }
    )
  }
}
