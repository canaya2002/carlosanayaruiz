'use client'

import { track as trackVercel } from '@vercel/analytics'
import { usePathname } from 'next/navigation'
import { Link } from '@/i18n/navigation'
import { pushDataLayer } from '@/lib/datalayer'
import { track } from '@/lib/measure'
import { WhatsAppCta } from '@/components/whatsapp-cta'

/**
 * El único CTA de conversión. Apunta a `/agenda`, la página con el calendario.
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
    <Link
      className={className}
      href="/agenda"
      onClick={() => {
        onNavigate?.()
        const page = pathname || '/'
        trackVercel('agenda_click', { page, location })
        track('click_agenda', { page, location })
        pushDataLayer({ event: 'schedule_click', page, location })
      }}
    >
      {children}
    </Link>
  )
}

/** Barra fija de móvil. Un solo botón, el mismo CTA. En /agenda ya estás ahí. */
export function StickyAgenda({
  label,
}: {
  label: string
}) {
  const pathname = usePathname()
  if (pathname?.includes('/agenda')) return null

  return (
    // Un landmark propio: fuera de uno, axe marca `region` en las 114
    // rutas a 390 px (la barra solo existe por debajo de md).
    <aside className="sticky-agenda md:hidden" aria-label={label}>
      <AgendaCta className="btn-primary w-full" location="sticky">
        {label}
        <span className="btn-arrow" aria-hidden="true">
          →
        </span>
      </AgendaCta>
      {/* WhatsApp: botón cuadrado junto al CTA, dentro de la misma barra,
          así no tapa contenido ni añade otra barra fija. */}
      <WhatsAppCta placement="sticky" variant="sticky" />
    </aside>
  )
}
