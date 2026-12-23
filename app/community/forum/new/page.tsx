import Link from 'next/link'
import { BackLink } from '@/components/navigation/BackLink'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { getForumCategories } from '@/lib/forum/data'
import { ForumNewPostForm } from '../ForumClient'

export const metadata = { title: 'Start a Round Table' }

export default async function NewForumPostPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>
}) {
  const { category } = await searchParams
  const categories = await getForumCategories()
  const initial = categories.find((c) => c.slug === category)

  return (
    <div className="min-h-screen bg-sand-50">
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <BackLink href={initial ? `/community/forum/${initial.slug}` : '/community/forum'} className="inline-block mb-6">
              <Button variant="outline" size="sm" className="font-bold">← BACK</Button>
            </BackLink>
            <h1 className="text-4xl font-black mb-8 text-[var(--foreground)]">START A ROUND TABLE</h1>
            <Card className="border-4 border-moss-300">
              <CardContent className="p-8">
                <ForumNewPostForm
                  categories={categories.map(({ id, name, slug }) => ({ id, name, slug }))}
                  initialCategoryId={initial?.id}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}
