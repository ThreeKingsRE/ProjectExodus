import Link from 'next/link'

export default function KidsNotFound() {
  return (
    <div className="container mx-auto px-4 pt-16 pb-8 text-center">
      <p className="kids-float inline-block text-8xl" aria-hidden="true">🦉</p>
      <h1 className="mt-4 text-4xl font-black text-[var(--foreground)]">Hoo! This page flew away.</h1>
      <Link href="/kids" className="kids-big-btn mt-6">Back to the playground 🛝</Link>
    </div>
  )
}
