import { NextRequest, NextResponse } from 'next/server'
import { parseVentureType } from '@/lib/projects/ventureType'
import { prisma } from '@/lib/db'
import { INITIATIVE_STARTERS } from '@/data/initiative-starters'
import { auth } from '@/auth'
import { incrementStockScore, STOCK_POINTS } from '@/lib/stockScore'
import { projectPublication } from '@/lib/projects/public-view'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Please sign in.' }, { status: 401 })
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 50)
    const skip = (page - 1) * limit
    const slug = searchParams.get('slug')
    const where = {
      ...(slug ? { slug } : {}),
      OR: [{ visibility: 'PUBLIC' }, { creatorId: session.user.id }, { members: { some: { userId: session.user.id } } }],
    }

    const [projects, total] = await Promise.all([
      prisma.project.findMany({
        where,
        include: {
          creator: {
            select: {
              id: true,
              name: true,
              image: true
            }
          },
          members: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  image: true
                }
              }
            },
            take: 5
          },
          _count: {
            select: { members: true }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.project.count({ where }),
    ])

    // The viewer's own role in each initiative (the members list above is only a preview)
    const myMemberships = projects.length
      ? await prisma.projectMember.findMany({
          where: { userId: session.user.id, projectId: { in: projects.map((p: { id: string }) => p.id) } },
          select: { projectId: true, role: true },
        })
      : []
    const roleByProject = new Map(myMemberships.map((m: { projectId: string; role: string }) => [m.projectId, m.role]))

    return NextResponse.json({
      success: true,
      data: projects.map((p: any) => ({ ...p, viewerRole: roleByProject.get(p.id) ?? null })),
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    })
  } catch (error) {
    console.error('Error fetching projects:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}

// POST /api/projects - Create new project
export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const session = await auth()
    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized - Please sign in to create projects' },
        { status: 401 }
      )
    }

    const body = await request.json()

    if (typeof body.slug !== 'string' || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(body.slug) || body.slug.length > 120) {
      return NextResponse.json({ success: false, error: 'Use a short URL with lowercase letters, numbers, and hyphens.' }, { status: 400 })
    }
    const publication = projectPublication(body.visibility, body.hideFromPublic)

    // Validate required fields
    if (!body.name || !body.slug || !body.description) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields: name, slug, description' },
        { status: 400 }
      )
    }

    const project = await prisma.project.create({
      data: {
        name: body.name,
        slug: body.slug,
        description: body.description,
        goal: body.goal || null,
        status: body.status || 'PLANNING',
        visibility: publication.visibility,
        coverImage: body.coverImage || null,
        layoutConfig: {
          hideFromPublic: publication.hideFromPublic,
          publication: publication.publication,
          publicStory: typeof body.publicStory === 'string' ? body.publicStory.slice(0, 16000) : '',
          tagline: typeof body.tagline === 'string' ? body.tagline : '',
          mission: typeof body.mission === 'string' ? body.mission : '',
          category: typeof body.category === 'string' ? body.category : '',
          tags: Array.isArray(body.tags) ? body.tags.filter((tag: unknown) => typeof tag === 'string') : [],
          theme: typeof body.theme === 'string' ? body.theme : 'nature',
          settings: body.settings && typeof body.settings === 'object' ? body.settings : {},
          templateId: typeof body.templateId === 'string' ? body.templateId : null,
          ...(parseVentureType(body) ?? {}),
        },
        creatorId: session.user.id,
      },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
        _count: {
          select: { members: true },
        },
      },
    })

    // A starter template adds its story outline, a first poll and a few ways to help.
    // The owner's own story, if they wrote one, is never replaced.
    const starter = typeof body.templateId === 'string' ? INITIATIVE_STARTERS[body.templateId] : undefined
    // Placeholder text must never appear on a public page, so the story, poll and help-wanted starters
    // are added only when the initiative starts private. The initiative type is always applied.
    const startsPrivate = publication.hideFromPublic === true
    if (starter) {
      const layout = (project.layoutConfig ?? {}) as Record<string, unknown>
      const hasStory = typeof layout.publicStory === 'string' && layout.publicStory.trim().length > 0
      await prisma.project.update({
        where: { id: project.id },
        data: { layoutConfig: { ...layout, ...(hasStory || !startsPrivate ? {} : { publicStory: starter.story }), ventureType: starter.ventureType, ventureTypeOther: starter.ventureTypeOther ?? '' } },
      }).catch((e: unknown) => console.error('Could not apply the starter story:', e))
      if (startsPrivate) await prisma.projectPoll.createMany({ data: starter.polls.map(p => ({ projectId: project.id, createdById: session.user.id, ...p })) }).catch((e: unknown) => console.error('Could not add starter polls:', e))
      if (startsPrivate) await prisma.projectVolunteerNeed.createMany({ data: starter.needs.map(n => ({ projectId: project.id, createdById: session.user.id, ...n })) }).catch((e: unknown) => console.error('Could not add starter help wanted:', e))
    }

    // Automatically add creator as ADMIN member
    await prisma.projectMember.create({
      data: {
        projectId: project.id,
        userId: session.user.id,
        role: 'ADMIN',
      },
    })

    // Create prerequisites if provided
    if (body.prerequisites && Array.isArray(body.prerequisites) && body.prerequisites.length > 0) {
      await prisma.projectPrerequisite.createMany({
        data: body.prerequisites.map((prereq: {
          type: string
          displayName: string
          description: string
          requiredTag?: string
          isRequired: boolean
        }, index: number) => ({
          projectId: project.id,
          type: prereq.type,
          displayName: prereq.displayName,
          description: prereq.description,
          requiredTag: prereq.requiredTag || null,
          isRequired: prereq.isRequired,
          order: index,
        })),
      })
    }

    // Create subgroups if provided
    if (body.subgroups && Array.isArray(body.subgroups) && body.subgroups.length > 0) {
      await prisma.projectSubgroup.createMany({
        data: body.subgroups.map((group: {
          name: string
          description: string
          memberLimit: number | null
        }) => ({
          projectId: project.id,
          name: group.name,
          description: group.description,
          memberLimit: group.memberLimit,
        })),
      })
    }

    // Create learning modules if provided
    if (body.learningModules && Array.isArray(body.learningModules) && body.learningModules.length > 0) {
      await prisma.projectLearningModule.createMany({
        data: body.learningModules.map((module: {
          title: string
          description: string
          contentType: string
          externalUrl?: string
        }, index: number) => ({
          projectId: project.id,
          title: module.title,
          description: module.description,
          contentType: module.contentType,
          externalUrl: module.externalUrl || null,
          order: index,
        })),
      })
    }

    // Create mind map with nodes if provided
    if (body.mindMap && body.mindMap.nodes && Array.isArray(body.mindMap.nodes) && body.mindMap.nodes.length > 0) {
      // Create the mind map first
      const mindMap = await prisma.mindMap.create({
        data: {
          projectId: project.id,
          title: `${body.name} Mind Map`,
          creatorId: session.user.id,
          isCollaborative: true,
          isPublic: body.visibility === 'PUBLIC',
          nodeCount: body.mindMap.nodes.length,
          connectionCount: body.mindMap.connections?.length || 0,
        },
      })

      // Create all nodes and store their IDs
      const createdNodesMap = new Map<string, string>() // Map temp IDs to real database IDs

      for (const node of body.mindMap.nodes) {
        const createdNode = await prisma.mindMapNode.create({
          data: {
            mindMapId: mindMap.id,
            type: node.type,
            label: node.label,
            description: node.description || null,
            x: node.x,
            y: node.y,
            createdById: session.user.id,
          },
        })
        // Store the mapping of temporary ID (from wizard) to real database ID
        if (node.id) {
          createdNodesMap.set(node.id, createdNode.id)
        }
      }

      // Create connections if provided
      if (body.mindMap.connections && Array.isArray(body.mindMap.connections) && body.mindMap.connections.length > 0) {
        await prisma.mindMapConnection.createMany({
          data: body.mindMap.connections.map((conn: {
            from: string
            to: string
            type: string
          }) => ({
            mindMapId: mindMap.id,
            fromNodeId: createdNodesMap.get(conn.from) || conn.from,
            toNodeId: createdNodesMap.get(conn.to) || conn.to,
            type: conn.type,
            createdById: session.user.id,
          })),
        })
      }

      // Add creator as contributor with ADMIN permission
      await prisma.mindMapContributor.create({
        data: {
          mindMapId: mindMap.id,
          userId: session.user.id,
          permission: 'ADMIN',
          nodesCreated: body.mindMap.nodes.length,
          connectionsCreated: body.mindMap.connections?.length || 0,
        },
      })
    }

    // Award stock points for creating a project
    incrementStockScore(session.user.id, STOCK_POINTS.PROJECT).catch(() => {})

    return NextResponse.json({
      success: true,
      data: project,
    })
  } catch (error) {
    console.error('Error creating project:', error)
    if ((error as { code?: string }).code === 'P2002') return NextResponse.json({ success: false, error: 'That public link is already in use. Choose another slug.' }, { status: 409 })
    return NextResponse.json(
      { success: false, error: 'Failed to create project' },
      { status: 500 }
    )
  }
}
