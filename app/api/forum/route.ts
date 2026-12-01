import { NextResponse } from 'next/server'
import { getForumCategories } from '@/lib/forum/data'

export async function GET() {
  try {
    const categories = await getForumCategories()
    return NextResponse.json({ success: true, data: categories })
  } catch (error) {
    console.error('Error fetching forum categories:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch forum categories' },
      { status: 500 }
    )
  }
}
