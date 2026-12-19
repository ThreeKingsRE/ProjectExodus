import { CommunityTabLanding } from '@/components/community/CommunityTabLanding'
import { MemberSwap } from '@/components/community/MemberSwap'
import DiscussionsContent from './DiscussionsContent'
import type { Metadata } from 'next'
import { generateMetadata as pageMetadata } from '@/lib/metadata'

// Own title and address, so a shared link says "Discussions" rather than the section's "Community"
export const metadata: Metadata = pageMetadata({
  title: 'Discussions',
  description: 'The discussion forum. Ask a question, post an idea or a source, and reply to other members.',
  path: '/community/discussions',
})

// Cached for everyone; members get their view in the browser (see MemberSwap)
export default function Page() {
  return <MemberSwap guest={<CommunityTabLanding tab="discussions" />} member={<DiscussionsContent />} />
}
