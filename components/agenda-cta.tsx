'use client'

import { useEffect, useState } from 'react'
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
      data-agenda-cta=""
      data-cta-location={location}
      onClick={() => {
        onNavigate?.()
        const page = pathname || '/'
        trackVercel('agenda_click', { page, location })
        track('click_agenda', { page, location, cta_location: location })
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
  // Ronda 7: en móvil la barra tapaba los chips del hero de la portada.
  // Se mantiene oculta mientras el hero (la sección del h1) sigue en pantalla.
  const [pastHero, setPastHero] = useState(false)
  useEffect(() => {
    const hero = document.querySelector('main h1')?.closest('section, header') ?? document.querySelector('main h1')
    if (!hero) {
      setPastHero(true)
      return
    }
    let raf = 0
    const check = () => {
      raf = 0
      setPastHero(hero.getBoundingClientRect().bottom <= window.innerHeight - 60)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [pathname])
  if (pathname?.includes('/agenda')) return null

  return (
    // Un landmark propio: fuera de uno, axe marca `region` en las 114
    // rutas a 390 px (la barra solo existe por debajo de md).
    <aside className="sticky-agenda md:hidden" aria-label={label} data-past-hero={pastHero ? "1" : "0"}>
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
