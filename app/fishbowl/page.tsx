import { Suspense } from 'react'
import { CommunityTabLanding } from '@/components/community/CommunityTabLanding'
import { MemberSwap } from '@/components/community/MemberSwap'
import FishbowlContent from './FishbowlContent'

// Cached for everyone; members get their view in the browser (see MemberSwap)
export default function Page() {
  return <MemberSwap guest={<CommunityTabLanding tab="fishTank" />} member={<Suspense><FishbowlContent /></Suspense>} />
}
