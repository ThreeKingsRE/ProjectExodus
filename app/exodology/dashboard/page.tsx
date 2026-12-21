import { redirect } from 'next/navigation'

// My Exodology grew into My Learning, the home for every course on Projxodus.
// Old links (and the preview's ?demo=1) carry on there.
export default async function ExodologyDashboard({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const params = new URLSearchParams()
  for (const [k, v] of Object.entries(await searchParams)) {
    if (typeof v === 'string') params.set(k, v)
  }
  const q = params.toString()
  redirect(`/my/learning${q ? `?${q}` : ''}`)
}
