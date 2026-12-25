/**
 * The Projxodus Kids mascot. PLACEHOLDER: Stef is asking an artist friend to design the real one
 * (Dec 24). When the artwork arrives, put it in public/kids/mascot/ and draw it here; every page
 * that shows the mascot updates at once. Kept calm on purpose (Dec 25: "low stim"): one still picture.
 */
export function Mascot({ className = '' }: { className?: string; mood?: 'wave' | 'think' | 'cheer' }) {
  return (
    <span className={`inline-flex items-center justify-center ${className}`} aria-hidden="true">
      <span className="text-6xl sm:text-7xl">🌱</span>
    </span>
  )
}
