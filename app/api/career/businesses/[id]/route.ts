import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { prisma } from '@/lib/db/prisma'
import { parseBusinessInput } from '@/lib/career/business'
import { savedLinks } from '@/lib/career/links'
import { careerChanged, handleTaken } from '@/lib/career/server'

type Ctx = { params: Promise<{ id: string }> }
const SELECT = { id: true, handle: true, name: true, logo: true, headline: true, about: true, trades: true, serviceArea: true, links: true }

async function mine(id: string) {
  const session = await auth()
  if (!session?.user?.id) return { error: NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 }) }
  const business = await prisma.careerBusiness.findFirst({ where: { id, ownerId: session.user.id }, select: { id: true, handle: true } })
  if (!business) return { error: NextResponse.json({ success: false, error: 'Business page not found.' }, { status: 404 }) }
  return { business }
}

// PUT /api/career/businesses/[id] - edit name, link, logo, headline, about, trades, area, links
export async function PUT(request: NextRequest, { params }: Ctx) {
  const { id } = await params
  const m = await mine(id)
  if (m.error) return m.error
  const parsed = parseBusinessInput(await request.json().catch(() => null), false)
  if (!parsed.ok) return NextResponse.json({ success: false, error: parsed.error }, { status: 400 })
  const { links, ...rest } = parsed.data
  if (rest.handle && rest.handle !== m.business.handle && (await handleTaken(rest.handle, { businessId: id }))) {
    return NextResponse.json({ success: false, error: 'That link name is taken.' }, { status: 409 })
  }
  try {
    const updated = await prisma.careerBusiness.update({
      where: { id }, select: SELECT,
      data: { ...rest, ...(links ? { links: links as unknown as object } : {}) },
    })
    careerChanged()
    return NextResponse.json({ success: true, data: { ...updated, links: savedLinks(updated.links) } })
  } catch (e: unknown) {
    if ((e as { code?: string })?.code === 'P2002') return NextResponse.json({ success: false, error: 'That link name is taken.' }, { status: 409 })
    throw e
  }
}

// DELETE /api/career/businesses/[id] - removes the page and the work posted as it
export async function DELETE(_request: NextRequest, { params }: Ctx) {
  const { id } = await params
  const m = await mine(id)
  if (m.error) return m.error
  await prisma.careerBusiness.delete({ where: { id } })
  careerChanged()
  return NextResponse.json({ success: true })
}
