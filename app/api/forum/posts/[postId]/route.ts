import { NextResponse } from 'next/server'
import { getForumPost } from '@/lib/forum/data'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ postId: string }> }
) {
  try {
    const { postId } = await params
    const post = await getForumPost(postId)
    if (!post) {
      return NextResponse.json(
        { success: false, error: 'Post not found' },
        { status: 404 }
      )
    }
    return NextResponse.json({ success: true, data: post })
  } catch (error) {
    console.error('Error fetching forum post:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch forum post' },
      { status: 500 }
    )
  }
}
