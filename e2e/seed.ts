/**
 * Seeds the throwaway test database used by the end-to-end tests in CI.
 * Never point this at a real database: it refuses unless DATABASE_URL is local.
 */
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import { E2E } from './fixtures/data'

const url = process.env.DATABASE_URL || ''
if (!/@(localhost|127\.0\.0\.1|postgres)(:\d+)?\//.test(url)) {
  console.error('e2e seed: DATABASE_URL must point at a local test database. Refusing to run.')
  process.exit(1)
}

const prisma = new PrismaClient()

async function main() {
  const password = await bcrypt.hash(E2E.member.password, 10)
  const member = await prisma.user.upsert({
    where: { email: E2E.member.email },
    update: { password, name: E2E.member.name },
    create: { email: E2E.member.email, name: E2E.member.name, password, emailVerified: new Date() },
  })

  for (const initiative of [E2E.publicInitiative, E2E.hiddenInitiative]) {
    await prisma.project.upsert({
      where: { slug: initiative.slug },
      update: {},
      create: {
        slug: initiative.slug,
        name: initiative.name,
        description: initiative.description,
        goal: 'Check that public pages work before every release.',
        status: 'PLANNING',
        visibility: 'PUBLIC',
        layoutConfig: initiative.layoutConfig,
        creatorId: member.id,
        members: { create: { userId: member.id, role: 'OWNER' } },
      },
    })
  }

  const category = await prisma.forumCategory.upsert({
    where: { slug: E2E.forum.categorySlug },
    update: {},
    create: { slug: E2E.forum.categorySlug, name: E2E.forum.categoryName, description: 'Seeded for tests', order: 0 },
  })
  await prisma.forumPost.upsert({
    where: { slug: E2E.forum.postSlug },
    update: {},
    create: {
      slug: E2E.forum.postSlug,
      title: E2E.forum.postTitle,
      content: 'A seeded forum post so the forum pages have something to show.',
      userId: member.id,
      categoryId: category.id,
    },
  })

  // Meetings: a small directory. A thousand rows tell the site the directory is
  // loaded, so test runs never download the Census files (~39,000 places).
  const directory = [
    { key: 'st:36', kind: 'STATE' as const, name: 'New York', fullName: 'New York', slug: 'new-york', state: 'NY', stateName: 'New York' },
    { key: 'co:36055', kind: 'COUNTY' as const, name: 'Monroe County', fullName: 'Monroe County', slug: 'monroe-county-ny', state: 'NY', stateName: 'New York', countyKey: 'co:36055', countyName: 'Monroe County' },
    ...Array.from({ length: 1000 }, (_, i) => ({
      key: `cs:e2e${i}`, kind: 'TOWNSHIP' as const, name: `E2E Town ${i}`, govType: 'town', fullName: `E2E Town ${i} town`,
      slug: `e2e-town-${i}-ny`, state: 'NY', stateName: 'New York', countyKey: 'co:36055', countyName: 'Monroe County',
      guessedAt: new Date(),
    })),
  ]
  await prisma.jurisdiction.createMany({ data: directory, skipDuplicates: true })

  console.log('e2e seed: done')
}

main()
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
