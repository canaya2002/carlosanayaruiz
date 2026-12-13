import { sendGAEvent, sendGTMEvent } from '@next/third-parties/google'
import { GA_ID } from '@/lib/measure-ids'

export { GA_ID, GTM_ID } from '@/lib/measure-ids'

type Params = Record<string, string | number | boolean | undefined>

/**
 * One event, two pipes. `sendGTMEvent` pushes the object GTM reads.
 * `sendGAEvent` pushes the gtag command GA4 reads. The container is empty,
 * so the gtag command is what actually records the hit.
 */
/**
 * gtag() deja el comando en dataLayer, pero con GTM y gtag en la misma
 * página el push posterior al arranque no emite un collect. El hit se manda
 * al mismo endpoint que usa el page_view, con en=<evento>.
 */
function sendCollect(event: string, params: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined') return
  const cookie = document.cookie.split('; ').find((row) => row.startsWith('_ga='))
  const parts = cookie?.split('.') ?? []
  const cid =
    parts.length >= 4
      ? `${parts[2]}.${parts[3]}`
      : `${Math.floor(Math.random() * 1e10)}.${Math.floor(Date.now() / 1000)}`
  const query = new URLSearchParams({
    v: '2',
    tid: GA_ID,
    cid,
    en: event,
    dl: location.href,
    dt: document.title,
  })
  for (const [key, value] of Object.entries(params)) {
    query.set(`ep.${key}`, String(value))
  }
  const url = `https://www.google-analytics.com/g/collect?${query}`
  if (typeof navigator.sendBeacon === 'function' && navigator.sendBeacon(url)) return
  void fetch(url, { method: 'POST', mode: 'no-cors', keepalive: true })
}

export function track(event: string, params: Params = {}) {
  const clean = Object.fromEntries(
    Object.entries(params).filter((entry) => entry[1] !== undefined)
  ) as Record<string, string | number | boolean>
  sendGTMEvent({ event, ...clean })
  sendGAEvent('event', event, clean)
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag
  if (typeof gtag === 'function') gtag('event', event, clean)
  sendCollect(event, clean)
}
