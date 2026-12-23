import '@/components/career/career-glass.css'

// A quiet placeholder while the work survey loads.
export default function Loading() {
  return (
    <div className="cg" aria-busy>
      <div className="mx-auto max-w-2xl space-y-4 px-3 py-6">
        <div className="cg-panel cg-skel h-40 w-full" />
        <div className="cg-panel cg-skel h-72 w-full" />
      </div>
    </div>
  )
}
