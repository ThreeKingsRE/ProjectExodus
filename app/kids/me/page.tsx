import type { Metadata } from 'next'
import { MyStars } from '@/components/kids/MyStars'

export const metadata: Metadata = { title: 'My Stars', robots: { index: false } }

export default function KidsMe() {
  return <div className="container mx-auto px-4 sm:px-6 pt-8 pb-8"><MyStars /></div>
}
