import type { Metadata } from 'next'
import { KidsDashboard } from '@/components/kids/grownup/KidsDashboard'

export const metadata: Metadata = { title: 'My Kids · Projxodus Kids', robots: { index: false } }

// The grown-ups' side of Projxodus Kids, on the main site (proxy.ts already requires sign-in for /my).
export default function MyKidsPage() {
  return <KidsDashboard />
}
