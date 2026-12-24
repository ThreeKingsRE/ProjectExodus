/** A decorative emoji: shown, but skipped by screen readers (the words around it say the same). */
export function E({ children }: { children: string }) {
  return <span aria-hidden="true">{children} </span>
}
