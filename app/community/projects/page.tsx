import { CommunityTabLanding } from '@/components/community/CommunityTabLanding'
import { PublicInitiativesGrid } from '@/components/community/PublicInitiativesGrid'
import { MemberSwap } from '@/components/community/MemberSwap'
import ProjectsContent from './ProjectsContent'

// Cached for everyone; members get their view in the browser (see MemberSwap)
export const revalidate = 300

export default function Page() {
  return <MemberSwap guest={<CommunityTabLanding tab="initiatives"><PublicInitiativesGrid /></CommunityTabLanding>} member={<ProjectsContent />} />
}
