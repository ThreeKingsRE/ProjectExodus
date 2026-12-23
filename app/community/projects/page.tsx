import { CommunityTabLanding } from '@/components/community/CommunityTabLanding'
import { PublicInitiativesGrid } from '@/components/community/PublicInitiativesGrid'
import { MemberSwap } from '@/components/community/MemberSwap'
import ProjectsContent from './ProjectsContent'
import type { Metadata } from 'next'
import { generateMetadata as pageMetadata } from '@/lib/metadata'

// Own title and address, so a shared link says "Initiatives" rather than the section's "Community"
export const metadata: Metadata = pageMetadata({
  title: 'Initiatives',
  description: 'Projects that members are working on in the open. Read each plan and its sources, follow updates, and ask to join the team.',
  path: '/community/projects',
})

// Cached for everyone; members get their view in the browser (see MemberSwap)
// Rebuilt when an initiative is added, changed or removed (lib/projects/public-cache.ts), else every 6 hours
export const revalidate = 21600

export default function Page() {
  return <MemberSwap guest={<CommunityTabLanding tab="initiatives"><PublicInitiativesGrid /></CommunityTabLanding>} member={<ProjectsContent />} />
}
