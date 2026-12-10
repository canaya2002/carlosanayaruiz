/** Marca del concepto oscuro: monograma de línea. */
export function Mark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M24 40c-1-8 2-14 8-16 6 2 9 8 8 16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M36 22l6 18M34 32h10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}
