import { notFound } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { User, MessageSquare, Pin, Clock } from 'lucide-react'
import Link from 'next/link'
import { BackLink } from '@/components/navigation/BackLink'
import { formatDate } from '@/lib/utils/format'
import { getForumPost } from '@/lib/forum/data'
import { ForumLikeButton, ForumReplyForm } from '../../ForumClient'

// Cached under the 'forum' tag; a reply or like on this post refreshes it.
export const revalidate = 3600
export async function generateStaticParams() { return [] }

export default async function PostPage({
  params,
}: {
  params: Promise<{ postId: string }>
}) {
  const { postId } = await params
  const post = await getForumPost(postId)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-sand-50">
      {/* Header */}
      <section className="py-12 bg-[var(--card)] border-b-4 border-sand-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <BackLink href={`/community/forum/${post.category.slug}`} className="inline-block mb-6">
              <Button variant="outline" size="sm" className="font-bold">
                ← BACK
              </Button>
            </BackLink>

            <div className="flex items-center gap-3 mb-4">
              {post.pinned && (
                <div className="flex items-center gap-2 px-3 py-1 bg-terra-100 rounded-full">
                  <Pin className="w-4 h-4 text-terra-600" />
                  <span className="text-sm font-black text-terra-600 uppercase">Pinned</span>
                </div>
              )}
              <h1 className="text-4xl font-black text-[var(--foreground)]">
                {post.title}
              </h1>
            </div>

            <div className="flex items-center gap-6 text-sm font-semibold text-[var(--muted-foreground)]">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{post.user.name || 'Anonymous'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{formatDate(new Date(post.createdAt))}</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                <span>{post._count.replies} replies</span>
              </div>
              <ForumLikeButton type="post" id={post.id} count={post._count.likes} />
            </div>
          </div>
        </div>
      </section>

      {/* Original Post */}
      <section className="py-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <Card className="border-4 border-ocean-300">
              <CardContent className="p-8">
                <div className="flex gap-6">
                  {/* Author */}
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-moss-100 flex items-center justify-center mb-2">
                      {post.user.image ? (
                        <img
                          src={post.user.image}
                          alt={post.user.name || 'User'}
                          className="w-full h-full rounded-full object-cover"
                        />
                      ) : (
                        <User className="w-8 h-8 text-moss-600" />
                      )}
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-black text-[var(--foreground)]">
                        {post.user.name || 'Anonymous'}
                      </p>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-grow">
                    <div className="text-lg font-semibold leading-relaxed whitespace-pre-wrap text-[var(--foreground)]">
                      {post.content}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Replies */}
      <section className="py-4 pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-black mb-6 text-[var(--foreground)]">
              REPLIES ({post.replies.length})
            </h2>

            <div className="space-y-4 mb-8">
              {post.replies.map((reply) => (
                <Card key={reply.id} className="border-2 border-moss-200">
                  <CardContent className="p-6">
                    <div className="flex gap-4">
                      {/* Author */}
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 rounded-full bg-ocean-100 flex items-center justify-center">
                          {reply.user.image ? (
                            <img
                              src={reply.user.image}
                              alt={reply.user.name || 'User'}
                              className="w-full h-full rounded-full object-cover"
                            />
                          ) : (
                            <User className="w-6 h-6 text-ocean-600" />
                          )}
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-grow">
                        <div className="flex items-center gap-4 mb-2">
                          <span className="font-black text-[var(--foreground)]">
                            {reply.user.name || 'Anonymous'}
                          </span>
                          <span className="text-sm font-semibold text-[var(--muted-foreground)]">
                            {formatDate(new Date(reply.createdAt))}
                          </span>
                        </div>
                        <p className="text-base font-semibold leading-relaxed text-[var(--foreground)]">
                          {reply.content}
                        </p>
                        <div className="mt-3 flex items-center gap-2 text-sm font-bold text-[var(--muted-foreground)]">
                          <ForumLikeButton type="reply" id={reply.id} count={reply._count.likes} />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Reply Form */}
            <Card className="border-4 border-moss-300">
              <CardContent className="p-8">
                <ForumReplyForm postId={post.id} locked={post.locked} />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
