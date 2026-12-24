/**
 * The Projxodus Kids mascot. PLACEHOLDER: Stef is asking an artist friend to design the real one
 * (Dec 24). When the artwork arrives, put it in public/kids/mascot/ and draw it here; every page
 * that shows the mascot updates at once.
 */
export function Mascot({ className = '', mood = 'wave' }: { className?: string; mood?: 'wave' | 'think' | 'cheer' }) {
  const face = mood === 'think' ? '🤔' : mood === 'cheer' ? '🎉' : '👋'
  return (
    <span className={`relative inline-flex items-center justify-center ${className}`} aria-hidden="true">
      <span className="text-7xl sm:text-8xl">🌱</span>
      <span className="absolute -right-3 -top-1 text-3xl">{face}</span>
    </span>
  )
}
