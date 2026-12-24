/**
 * Las dos funciones de envío de `@next/third-parties/google`, con la MISMA
 * semántica, pero sin depender de que su `<GoogleAnalytics>` se haya
 * montado: esa versión guarda el nombre del dataLayer en una variable del
 * módulo que solo se llena al renderizar su componente, y aquí la carga la
 * hace `<GoogleTags>` (ver components/analytics/google-tags.tsx).
 *
 * - `sendGAEvent` empuja el objeto `arguments` —no un array—, que es lo
 *   único que gtag.js reconoce como comando.
 * - `sendGTMEvent` empuja el objeto tal cual, que es lo que GTM lee.
 *
 * Los dos encolan en `window.dataLayer` aunque gtag.js/gtm.js todavía no
 * hayan llegado: al cargar, procesan la cola completa.
 */
import { measurementAllowed } from '@/lib/measure-gate'

type Layer = { push: (entry: unknown) => void }

function layer(): Layer {
  const host = window as Window & { dataLayer?: unknown[] }
  host.dataLayer = host.dataLayer ?? []
  return host.dataLayer as Layer
}

export function sendGAEvent(...args: unknown[]): void {
  if (typeof window === 'undefined' || !measurementAllowed()) return
  const host = window as Window & { gtag?: (...a: unknown[]) => void }
  if (typeof host.gtag === 'function') {
    host.gtag(...args)
    return
  }
  // eslint-disable-next-line prefer-rest-params
  layer().push(arguments)
}

export function sendGTMEvent(data: Record<string, unknown>): void {
  if (typeof window === 'undefined' || !measurementAllowed()) return
  layer().push(data)
}
