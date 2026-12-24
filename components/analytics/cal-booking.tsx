'use client'

import { useEffect } from 'react'
import { track } from '@/lib/measure'
import { ttqTrack } from '@/lib/tiktok'
import { fbqTrack } from '@/lib/meta'

function isBooking(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false
  const data = value as { type?: string; action?: string }
  const name = data.type || data.action || ''
  return name === 'bookingSuccessful' || name === 'bookingSuccessfulV2'
}

function needsTheme(value: unknown): boolean {
  if (!value || typeof value !== 'object') return false
  const type = (value as { type?: string }).type
  return (
    type === '__iframeReady' ||
    type === '__windowLoadComplete' ||
    type === 'navigatedToBooker'
  )
}

/**
 * Contraste AA dentro del iframe. El conmutador 12h/24h de Cal pinta la
 * opción inactiva con `text-muted-foreground/72` (#909090 sobre #f5f5f5 =
 * 2.92:1, lo marca axe). Cal acepta el mismo mensaje `ui` que manda su
 * embed.js; sin cargar embed.js, se lo mandamos nosotros.
 * No se responde a `availabilityLoaded`: Cal vuelve a emitir ese aviso cada
 * vez que recibe `ui`, y contestarlo abría un bucle (~100 avisos/s) que a
 * veces dejaba el calendario en blanco (regresión frente a producción). #333 al 72 % sobre
 * #f5f5f5 da 5.0:1, y el resto del texto secundario de Cal queda en 12:1.
 * Medido con @axe-core/playwright a 390 y 1280.
 */
const CAL_UI = {
  cssVarsPerTheme: {
    light: { 'muted-foreground': '#333333' },
    dark: {},
  },
}

function theme(target: MessageEventSource | null, origin: string) {
  if (!target || !('postMessage' in target)) return
  ;(target as Window).postMessage({ originator: 'CAL', method: 'ui', arg: CAL_UI }, origin)
}

const ATTR = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid']

/**
 * La reserva conserva de dónde llegó la visita: Cal.com guarda los `utm_*`
 * de la URL del booker en la reserva. Sale de la query actual o, si ya se
 * navegó, de lo que guardó `<Attribution>` en la sesión. Solo toca el `src`
 * cuando hay algo que añadir, así una visita orgánica no recarga el iframe.
 */
function withAttribution(frame: HTMLIFrameElement) {
  try {
    const here = new URLSearchParams(window.location.search)
    let saved: Record<string, string> = {}
    try {
      saved = JSON.parse(sessionStorage.getItem('car_attr') ?? '{}')
    } catch {}
    const url = new URL(frame.src)
    let changed = false
    for (const k of ATTR) {
      const v = here.get(k) ?? saved[k]
      if (v && !url.searchParams.has(k)) {
        url.searchParams.set(k, v.slice(0, 80))
        changed = true
      }
    }
    if (changed) frame.src = url.toString()
  } catch {}
}

/**
 * The agenda page is a Cal.com iframe that posts its booking events to this
 * window. One booking records once.
 */
export function CalBooking() {
  useEffect(() => {
    let sent = false
    const fire = () => {
      if (sent) return
      sent = true
      track('book_call', { method: 'cal' })
      ttqTrack('Schedule', { content_name: 'cal_booking' })
      fbqTrack('Schedule', { content_name: 'cal_booking' })
      window.setTimeout(() => {
        sent = false
      }, 2000)
    }
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== 'https://cal.com' && event.origin !== 'https://app.cal.com') return
      if (isBooking(event.data)) fire()
      else if (needsTheme(event.data)) theme(event.source, event.origin)
    }
    window.addEventListener('cal-booking-successful', fire)
    window.addEventListener('message', onMessage)
    // Si el iframe avisó «listo» antes de hidratar, el aviso se perdió:
    // se le manda el tema también al montar y en su `load`.
    const frame = document.querySelector<HTMLIFrameElement>('iframe.agenda-frame')
    const push = () => {
      try {
        const origin = new URL(frame?.src ?? '').origin
        theme(frame?.contentWindow ?? null, origin)
      } catch {}
    }
    push()
    frame?.addEventListener('load', push)
    if (frame) withAttribution(frame)
    return () => {
      frame?.removeEventListener('load', push)
      window.removeEventListener('cal-booking-successful', fire)
      window.removeEventListener('message', onMessage)
    }
  }, [])

  // No embed.js: the agenda is a plain `?embed=true` iframe that already
  // posts `bookingSuccessful` to this window. Loading embed.js on top of it
  // made the script try to route those messages to an embed it never
  // created («Unhandled Action [object Object]», eleven times per visit).
  return null
}
