'use client'

import { useEffect } from 'react'
import { track } from '@/lib/measure'
import { measurementAllowed } from '@/lib/measure-gate'

/**
 * Un solo escuchador delegado para los clics de contacto (ronda 9):
 *  · click_whatsapp en TODO enlace a WhatsApp (wa.me / api.whatsapp.com);
 *  · click_email en todo enlace mailto:;
 *  · click_agenda en enlaces a Cal.com. Los botones «Agenda 15 minutos»
 *    (AgendaCta: cabecera, barra fija de móvil y en línea) ya lo envían ellos
 *    mismos con su ubicación; llevan data-agenda-cta y aquí se saltan.
 * lib/measure.ts añade page_path y las UTM de la sesión a todo evento.
 */
function locationOf(anchor: HTMLElement): string {
  const explicit =
    anchor.getAttribute('data-wa-placement') ||
    anchor.getAttribute('data-cta-location') ||
    anchor.closest('[data-cta-location]')?.getAttribute('data-cta-location')
  if (explicit) return explicit
  if (anchor.closest('header')) return 'header'
  if (anchor.closest('footer')) return 'footer'
  const section = anchor.closest('section[id], [data-section]')
  if (section) return section.id || section.getAttribute('data-section') || 'section'
  return 'body'
}

export function ConversionClicks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest('a')
      if (!anchor || anchor.hasAttribute('data-agenda-cta')) return
      const href = anchor.getAttribute('href') || ''
      const cta_location = locationOf(anchor)
      if (href.startsWith('mailto:')) {
        track('click_email', { link_url: href.split('?')[0], cta_location, location: cta_location })
        return
      }
      if (href.includes('cal.com')) {
        track('click_agenda', { link_url: href.split('?')[0], cta_location, location: cta_location })
        track('book_call', {
          method: 'cal_cta',
          link_url: href.split('?')[0],
          cta_location,
          location: cta_location,
          page: window.location.pathname,
        })
        return
      }
      if (/wa\.me|api\.whatsapp\.com|whatsapp\.com/i.test(href)) {
        track('click_whatsapp', {
          link_url: href.split('?')[0],
          cta_location,
          placement: cta_location,
          page: window.location.pathname,
        })
        track('generate_lead', {
          method: 'whatsapp',
          lead_source: 'whatsapp',
          link_url: href.split('?')[0],
          cta_location,
          placement: cta_location,
          page: window.location.pathname,
        })
        if (measurementAllowed()) {
          const w = window as Window & { fbq?: (...args: unknown[]) => void }
          if (typeof w.fbq === 'function') {
            w.fbq('track', 'Contact', {
              content_name: cta_location,
              page_path: window.location.pathname,
            })
          }
        }
      }
    }
    document.addEventListener('click', onClick, { capture: true })
    return () => document.removeEventListener('click', onClick, { capture: true })
  }, [])

  return null
}
