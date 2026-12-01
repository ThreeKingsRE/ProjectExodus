import { CommunityTabLanding } from '@/components/community/CommunityTabLanding'
import { MemberSwap } from '@/components/community/MemberSwap'
import DiscussionsContent from './DiscussionsContent'

// Cached for everyone; members get their view in the browser (see MemberSwap)
export default function Page() {
  return <MemberSwap guest={<CommunityTabLanding tab="discussions" />} member={<DiscussionsContent />} />
}
