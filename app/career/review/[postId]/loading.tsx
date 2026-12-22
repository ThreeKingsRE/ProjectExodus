import '@/components/career/career-glass.css'

// The customer's review page loads on its own plain frame, not the careers app's
// (no tab bar or menu flashing up for someone who only came to leave stars).
export default function Loading() {
  return (
    <div className="cg cg-review">
      <div className="mx-auto max-w-md space-y-3 px-3 py-5 sm:py-10">
        <div className="cg-panel cg-skel aspect-[4/3] w-full" />
        <div className="cg-panel cg-skel h-56 w-full" />
      </div>
    </div>
  )
}
