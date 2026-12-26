import type { Metadata } from 'next'
import { HashAction } from '@/components/kids/HashAction'

export const metadata: Metadata = { title: 'Signing in', robots: { index: false } }

export default function KidsStart() {
  return <div className="container mx-auto px-4 pt-12 pb-8"><HashAction kind="kid-link" /></div>
}
