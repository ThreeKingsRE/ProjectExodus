import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db'

const MAX_LIMIT = 20

// GET /api/users/search - Search and filter users
export async function GET(request: NextRequest) {
  try {
    const session = await auth()

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const searchParams = request.nextUrl.searchParams
    const query = (searchParams.get('q') || '').slice(0, 100)
    const skills = searchParams.get('skills')?.split(',').filter(Boolean).slice(0, 20) || []
    const interests = searchParams.get('interests')?.split(',').filter(Boolean).slice(0, 20) || []
    const location = (searchParams.get('location') || '').slice(0, 100)
    // At most 20 a page (an uncapped limit could read every user in one request)
    const page = Math.max(parseInt(searchParams.get('page') || '1') || 1, 1)
    const limit = Math.min(Math.max(parseInt(searchParams.get('limit') || '20') || 20, 1), MAX_LIMIT)
    const skip = (page - 1) * limit

    // Build filter conditions
    const where: any = {
      // Exclude current user
      id: {
        not: session.user.id,
      },
    }

    // Search by name or headline; an email only matches when typed in full
    if (query) {
      where.OR = [
        { name: { contains: query, mode: 'insensitive' } },
        { email: { equals: query, mode: 'insensitive' } }, // exact only: no scanning for addresses
        { headline: { contains: query, mode: 'insensitive' } },
      ]
    }

    // Filter by location
    if (location) {
      where.location = {
        contains: location,
        mode: 'insensitive',
      }
    }

    // Filter by skills (if user has any of the specified skills)
    if (skills.length > 0) {
      where.expertise = {
        hasSome: skills,
      }
    }

    // Filter by interests (if user has any of the specified interests)
    if (interests.length > 0) {
      where.interests = {
        hasSome: interests,
      }
    }

    // Get users and total count
    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        select: {
          id: true,
          name: true,
          image: true,
          headline: true,
          bio: true,
          location: true,
          company: true,
          jobTitle: true,
          expertise: true,
          interests: true,
          createdAt: true,
        },
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      prisma.user.count({ where }),
    ])

    // Follow and connection status for the whole page in two queries (not two per user)
    const ids = users.map((user: { id: string }) => user.id)
    const [follows, connections] = ids.length
      ? await Promise.all([
          prisma.userFollow.findMany({
            where: { followerId: session.user.id, followingId: { in: ids } },
            select: { followingId: true },
          }),
          prisma.connection.findMany({
            where: {
              OR: [
                { userId: session.user.id, connectedUserId: { in: ids } },
                { userId: { in: ids }, connectedUserId: session.user.id },
              ],
            },
            select: { userId: true, connectedUserId: true, status: true },
          }),
        ])
      : [[], []]

    const followed = new Set(follows.map((f: { followingId: string }) => f.followingId))
    const connectionWith = new Map<string, { userId: string; status: string }>()
    for (const c of connections as { userId: string; connectedUserId: string; status: string }[]) {
      const other = c.userId === session.user.id ? c.connectedUserId : c.userId
      // If there is a row each way, an accepted one wins
      if (!connectionWith.has(other) || c.status === 'ACCEPTED') connectionWith.set(other, c)
    }

    const usersWithStatus = users.map((user: any) => {
      const connection = connectionWith.get(user.id)
      let connectionStatus = 'none'
      if (connection) {
        if (connection.status === 'ACCEPTED') {
          connectionStatus = 'connected'
        } else if (connection.status === 'PENDING') {
          connectionStatus =
            connection.userId === session.user.id ? 'pending_sent' : 'pending_received'
        }
      }

      return {
        ...user,
        isFollowing: followed.has(user.id),
        connectionStatus,
      }
    })

    return NextResponse.json({
      success: true,
      data: {
        users: usersWithStatus,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    })
  } catch (error) {
    console.error('Error searching users:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to search users' },
      { status: 500 }
    )
  }
}
