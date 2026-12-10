/** Marca del concepto SaaS: tres trazos en un cuadrado. */
export function Mark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill="currentColor" />
      <path d="M22 24h20M22 32h14M22 40h8" fill="none" stroke="var(--soot)" strokeWidth="4" strokeLinecap="round" />
    </svg>
  )
}
