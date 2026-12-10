/** Marca del concepto startup: esquinas redondas. */
export function Mark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="22" fill="currentColor" />
      <path d="M26 22c-6 2-9 6-9 10s3 8 9 10" fill="none" stroke="var(--soot)" strokeWidth="4" strokeLinecap="round" />
      <path d="M34 42l6-20 6 20M36 34h8" fill="none" stroke="var(--soot)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
