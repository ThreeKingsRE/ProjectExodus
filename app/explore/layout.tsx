import { Metadata } from 'next'
export const metadata: Metadata = {
  title: 'Explore | Project Exodus',
  description: 'Search articles, initiatives, lessons and member profiles on Project Exodus.',
}
export default function ExploreLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
