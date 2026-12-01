import { NextResponse } from 'next/server'
import { getForumCategory } from '@/lib/forum/data'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ categorySlug: string }> }
) {
  try {
    const { categorySlug } = await params
    const data = await getForumCategory(categorySlug)
    if (!data) {
      return NextResponse.json(
        { success: false, error: 'Category not found' },
        { status: 404 }
      )
    }
    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error('Error fetching category posts:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch category posts' },
      { status: 500 }
    )
  }
}
