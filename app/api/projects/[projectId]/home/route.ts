import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { HOME_CARDS, parseLayout, type HomeCard } from '@/lib/projects/home-layout'
import { loadHome, saveHomeLayout } from '@/lib/projects/home-server'

type Ctx = { params: Promise<{ projectId: string }> }

// GET - The dashboard: this person's layout and what its cards hold, in one request.
// ?cards=files,people loads only those (used when a card is added).
export async function GET(request: NextRequest, { params }: Ctx) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
    const { projectId } = await params
    const asked = request.nextUrl.searchParams.get('cards')
    const only = asked ? HOME_CARDS.filter(id => asked.split(',').includes(id)) as HomeCard[] : undefined
    const data = await loadHome({ id: projectId }, session.user.id, only)
    if (!data) return NextResponse.json({ success: false, error: 'Follow this initiative to get a dashboard.' }, { status: 404 })
    return NextResponse.json({ success: true, data }, { headers: { 'Cache-Control': 'no-store' } })
  } catch (error) {
    console.error('Error loading the dashboard:', error)
    return NextResponse.json({ success: false, error: 'Could not load your dashboard.' }, { status: 500 })
  }
}

// PUT { layout: [{ id, wide }] | null, forEveryone?: true } - Keep a layout; null goes back to the starting one
export async function PUT(request: NextRequest, { params }: Ctx) {
  try {
    const session = await auth()
    if (!session?.user?.id) return NextResponse.json({ success: false, error: 'Sign in first.' }, { status: 401 })
    const { projectId } = await params
    const body = await request.json().catch(() => null) as { layout?: unknown; forEveryone?: unknown } | null
    const layout = body?.layout === null ? null : parseLayout(body?.layout)
    if (!body || (body.layout !== null && layout === null)) return NextResponse.json({ success: false, error: 'That is not a layout.' }, { status: 400 })
    const result = await saveHomeLayout(projectId, session.user.id, layout, body.forEveryone === true)
    if (result === 'not-found') return NextResponse.json({ success: false, error: 'Initiative not found.' }, { status: 404 })
    if (result === 'forbidden') return NextResponse.json({ success: false, error: 'Only the owner and admins can set the layout for everyone.' }, { status: 403 })
    return NextResponse.json({ success: true, data: { saved: result === 'saved' } })
  } catch (error) {
    console.error('Error saving the dashboard:', error)
    return NextResponse.json({ success: false, error: 'Could not save your layout.' }, { status: 500 })
  }
}
