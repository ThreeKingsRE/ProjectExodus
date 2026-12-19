import { Suspense } from 'react'
import { CommunityTabLanding } from '@/components/community/CommunityTabLanding'
import { MemberSwap } from '@/components/community/MemberSwap'
import FishbowlContent from './FishbowlContent'
import type { Metadata } from 'next'
import { generateMetadata as pageMetadata } from '@/lib/metadata'

// Own title and address, so a shared link says "Fish Tank"
export const metadata: Metadata = pageMetadata({
  title: 'Fish Tank',
  description: 'Member profiles. See who else is on the site, follow people, and set up your own profile.',
  path: '/fishbowl',
})

// Cached for everyone; members get their view in the browser (see MemberSwap)
export default function Page() {
  return <MemberSwap guest={<CommunityTabLanding tab="fishTank" />} member={<Suspense><FishbowlContent /></Suspense>} />
}
