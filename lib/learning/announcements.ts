/**
 * Notices for My Learning, newest first. Each one has to describe something the site really
 * does once it is live: no promises, no plans.
 */
export interface LearningAnnouncement {
  id: string
  /** ISO date it was posted */
  date: string
  title: string
  body: string
  href?: string
  linkLabel?: string
}

export const LEARNING_ANNOUNCEMENTS: LearningAnnouncement[] = [
  {
    id: 'my-learning-hub',
    date: '2026-12-21',
    title: 'One home for all your learning',
    body: 'Your Exodology courses, the library books, Architecture practice and the articles you are reading now share one page, with one list of work to do and one calendar.',
  },
  {
    id: 'module-workspace',
    date: '2026-12-21',
    title: 'Every Exodology module has a workspace',
    body: 'Open a module for its notebook, a discussion with the others taking it, and practice on its key terms.',
    href: '/exodology#classroom',
    linkLabel: 'Open the classroom',
  },
  {
    id: 'library-levels',
    date: '2026-12-21',
    title: 'The library reads at your level',
    body: 'Each book in the library is a Digital Scroll you can read at your own level, with your own notes and a short quiz after each module.',
    href: '/learn',
    linkLabel: 'Visit the library',
  },
]
