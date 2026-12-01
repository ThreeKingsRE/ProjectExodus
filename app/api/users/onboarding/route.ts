import { NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db/prisma'
import { PRIVATE_NO_STORE } from '@/lib/http/cache'

/**
 * GET /api/users/onboarding
 * Whether the signed-in member has finished the post-signup steps the home page
 * reminds them about: a profile photo or bio, and a fish design. One small query,
 * in place of the full public profile the reminder used to load.
 */
export async function GET() {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401, headers: PRIVATE_NO_STORE })
  }
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { image: true, bio: true, fishCustomization: true },
  })
  if (!user) {
    return NextResponse.json({ error: 'User not found' }, { status: 404, headers: PRIVATE_NO_STORE })
  }
  return NextResponse.json(
    { profileComplete: !!(user.image || user.bio), fishComplete: user.fishCustomization != null },
    { headers: PRIVATE_NO_STORE }
  )
}
