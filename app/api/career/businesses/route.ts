import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db/prisma'
import { rateLimit, rateLimitResponse } from '@/lib/rate-limit'
import { MAX_BUSINESSES, parseBusinessInput } from '@/lib/career/business'
import { savedLinks } from '@/lib/career/links'
import { careerChanged, freeHandle, getOrCreateProfile, handleTaken } from '@/lib/career/server'

// POST /api/career/businesses - start a business page (name, plus anything read from links)
export async function POST(request: NextRequest) {
  const session = await auth()
  if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
  const rl = await rateLimit(request, { id: `career-business-${session.user.id}`, limit: 10, windowSeconds: 3600 })
  if (!rl.success) return rateLimitResponse(rl.reset)
  const parsed = parseBusinessInput(await request.json().catch(() => null), true)
  if (!parsed.ok) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 })
  if ((await prisma.careerBusiness.count({ where: { ownerId: session.user.id } })) >= MAX_BUSINESSES) {
    return NextResponse.json({ success: false, error: `You can run up to ${MAX_BUSINESSES} business pages.` }, { status: 400 })
  }
  // Every business page has an owner with a worker profile to switch back to
  await getOrCreateProfile(session.user.id, session.user.name)
  const d = parsed.data
  let handle = d.handle
  if (handle && (await handleTaken(handle))) return NextResponse.json({ success: false, error: 'That link name is taken.' }, { status: 409 })
  if (!handle) handle = await freeHandle(d.name)
  try {
    const created = await prisma.careerBusiness.create({
      data: {
        ownerId: session.user.id, handle, name: d.name!, logo: d.logo ?? null, headline: d.headline ?? null, about: d.about ?? null,
        serviceArea: d.serviceArea ?? null, trades: d.trades ?? [], links: (d.links ?? []) as unknown as object,
      },
      select: { id: true, handle: true, name: true, logo: true, headline: true, about: true, trades: true, serviceArea: true, links: true },
    })
    careerChanged()
    return NextResponse.json({ success: true, data: { ...created, links: savedLinks(created.links) } }, { status: 201 })
  } catch (e: unknown) {
    if ((e as { code?: string })?.code === 'P2002') return NextResponse.json({ success: false, error: 'That link name is taken.' }, { status: 409 })
    throw e
  }
}
