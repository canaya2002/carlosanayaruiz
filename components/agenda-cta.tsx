'use client'

import { track } from '@vercel/analytics'
import { usePathname } from 'next/navigation'

/**
 * El único CTA de conversión. Apunta a `/agenda`, que redirige a Cal.com,
 * y registra el clic en Vercel Analytics antes de salir.
 */
export function AgendaCta({
  className,
  children,
  location,
  onNavigate,
}: {
  className?: string
  children: React.ReactNode
  /** Dónde está el botón: héroe, barra, nav, pie. */
  location: string
  onNavigate?: () => void
}) {
  const pathname = usePathname()

  return (
    // /agenda no es una página: el middleware responde 307 a Cal.com.
    // eslint-disable-next-line @next/next/no-html-link-for-pages
    <a
      className={className}
      href="/agenda"
      onClick={() => {
        onNavigate?.()
        track('agenda_click', {
          page: pathname || '/',
          location,
        })
      }}
    >
      {children}
    </a>
  )
}

/** Barra fija de móvil. Un solo botón, el mismo CTA. */
export function StickyAgenda({
  label,
}: {
  label: string
}) {
  return (
    <div className="sticky-agenda md:hidden">
      <AgendaCta className="btn-primary w-full" location="sticky">
        {label}
        <span className="btn-arrow" aria-hidden="true">
          →
        </span>
      </AgendaCta>
    </div>
  )
}
