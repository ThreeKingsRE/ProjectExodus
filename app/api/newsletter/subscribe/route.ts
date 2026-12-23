import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { auth } from '@/auth'
import { isUniqueViolation } from '@/lib/db/errors'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null)
    const email = typeof body?.email === 'string' ? body.email.trim() : ''
    const source = typeof body?.source === 'string' ? body.source.slice(0, 50) : undefined

    if (!email || email.length > 254) {
      return NextResponse.json(
        { success: false, error: 'Email is required' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Check if already subscribed
    const existing = await prisma.newsletterSubscription.findUnique({
      where: { email },
    })

    if (existing) {
      if (existing.status !== 'ACTIVE') {
        // Reactivate if previously unsubscribed
        await prisma.newsletterSubscription.update({
          where: { email },
          data: { status: 'ACTIVE', source },
        })
      }
      // Return same message regardless to prevent email enumeration
      return NextResponse.json({
        success: true,
        message: 'Thank you for subscribing!',
      })
    }

    // Create new subscription. A parallel second submit may have created it first: same answer.
    try {
      await prisma.newsletterSubscription.create({
        data: {
          email,
          source: source || 'footer',
          status: 'ACTIVE',
        },
      })
    } catch (createError) {
      if (!isUniqueViolation(createError)) throw createError
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you for subscribing!',
    })
  } catch (error) {
    console.error('Error subscribing to newsletter:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to subscribe. Please try again.' },
      { status: 500 }
    )
  }
}

// Unsubscribe: only your own address, while signed in. There is no signed unsubscribe link for the
// newsletter yet, so an address in the query alone can't stop someone else's subscription.
export async function DELETE(request: NextRequest) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, error: 'Please sign in to unsubscribe.' },
        { status: 401 }
      )
    }
    const me = await prisma.user.findUnique({ where: { id: session.user.id }, select: { email: true } })
    const own = me?.email?.trim().toLowerCase()
    if (!own) {
      return NextResponse.json({ success: false, error: 'Please sign in to unsubscribe.' }, { status: 401 })
    }
    const asked = new URL(request.url).searchParams.get('email')?.trim().toLowerCase()
    if (asked && asked !== own) {
      return NextResponse.json(
        { success: false, error: 'You can only unsubscribe your own email address.' },
        { status: 403 }
      )
    }

    // The same answer whether or not the address was subscribed
    await prisma.newsletterSubscription.updateMany({
      where: { email: { equals: own, mode: 'insensitive' } },
      data: { status: 'UNSUBSCRIBED' },
    })

    return NextResponse.json({
      success: true,
      message: 'Successfully unsubscribed',
    })
  } catch (error) {
    console.error('Error unsubscribing:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to unsubscribe' },
      { status: 500 }
    )
  }
}
