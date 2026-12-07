/** Test data shared by the seed script and the end-to-end tests. Local test database only. */
export const E2E = {
  member: { email: 'e2e-member@example.com', password: 'e2e-test-password-1', name: 'E2E Member' },
  publicInitiative: {
    slug: 'e2e-public-initiative',
    name: 'E2E Public Initiative',
    description: 'A public initiative used by the automated tests.',
    layoutConfig: { publicStory: 'This story is visible to visitors who are not signed in.' },
  },
  hiddenInitiative: {
    slug: 'e2e-hidden-initiative',
    name: 'E2E Hidden Initiative',
    description: 'A hidden initiative used by the automated tests.',
    layoutConfig: { hideFromPublic: true },
  },
  forum: {
    categorySlug: 'e2e-category',
    categoryName: 'E2E Category',
    postSlug: 'e2e-first-post',
    postTitle: 'E2E forum post',
  },
} as const
