import { CommunityTabLanding } from '@/components/community/CommunityTabLanding'
import { PublicInitiativesGrid } from '@/components/community/PublicInitiativesGrid'
import { MemberSwap } from '@/components/community/MemberSwap'
import ProjectsContent from './ProjectsContent'
import { generateMetadata as pageMetadata } from '@/lib/metadata'

export const metadata = pageMetadata({
  title: 'Initiatives',
  description: 'Projects that members are working on in the open. Read each plan and its sources, follow updates, and ask to join the team.',
})

// Cached for everyone; members get their view in the browser (see MemberSwap)
export const revalidate = 300

export default function Page() {
  return <MemberSwap guest={<CommunityTabLanding tab="initiatives"><PublicInitiativesGrid /></CommunityTabLanding>} member={<ProjectsContent />} />
}
