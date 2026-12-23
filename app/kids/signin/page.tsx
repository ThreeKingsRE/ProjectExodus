import type { Metadata } from 'next'
import { KidSignIn } from '@/components/kids/KidSignIn'

export const metadata: Metadata = { title: 'Sign in', robots: { index: false } }

export default function KidsSignInPage() {
  return (
    <div className="container mx-auto px-4 pt-10 pb-8">
      <KidSignIn />
    </div>
  )
}
