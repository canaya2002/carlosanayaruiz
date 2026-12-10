/**
 * Monograma CA. El mismo dibujo que `public/icon.svg` y las tarjetas OG:
 * un círculo coral y las dos iniciales en papel. No es azul.
 */
export function Mark({ className = 'size-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="32" cy="32" r="32" fill="currentColor" />
      <path
        d="M27.2 20.2c-6.4 1.7-10.4 6.6-10.4 11.8s4 10.1 10.4 11.8"
        fill="none"
        stroke="var(--soot)"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      <path
        d="M34.4 44.2 39.6 21.4 44.8 44.2"
        fill="none"
        stroke="var(--soot)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36.1 35.4h7"
        fill="none"
        stroke="var(--soot)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </svg>
  )
}
