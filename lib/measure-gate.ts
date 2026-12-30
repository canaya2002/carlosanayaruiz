import { advertisingConsented, trackingConsented } from '@/lib/tracking-pref'

/**
 * ¿Se mide esta visita? (ronda 9, para que los anuncios aprendan solo de
 * personas reales). NO se carga GA4/GTM ni se envía nada cuando:
 *  · el navegador lo controla un robot (navigator.webdriver: Playwright,
 *    Lighthouse, Selenium…);
 *  · la URL trae ?qa=1 (queda guardado en sessionStorage para toda la
 *    pestaña; ?qa=0 lo quita);
 *  · el host no es carlosanayaruiz.com ni www.carlosanayaruiz.com
 *    (previews *.vercel.app, localhost, IPs).
 *
 * Modo de prueba en seco (solo e2e): window.__carMeasureDryRun = true deja
 * encolar eventos en dataLayer para contarlos, pero GoogleTags NO carga
 * gtag.js/gtm.js, así que nada sale a Google.
 */
type Host = Window & { __carMeasureDryRun?: boolean }
export const isDryRun = () => typeof window !== 'undefined' && (window as Host).__carMeasureDryRun === true
const HOSTS = new Set(['carlosanayaruiz.com', 'www.carlosanayaruiz.com'])
const QA_KEY = 'car_qa'
let cached: boolean | null = null

export function measurementAllowed(): boolean {
  if (typeof window === 'undefined') return false
  if (!trackingConsented()) return false
  if (isDryRun()) return true
  if (cached !== null) return cached
  let qa = false
  try {
    const q = new URLSearchParams(window.location.search).get('qa')
    if (q === '1') sessionStorage.setItem(QA_KEY, '1')
    if (q === '0') sessionStorage.removeItem(QA_KEY)
    qa = sessionStorage.getItem(QA_KEY) === '1'
  } catch {
    qa = new URLSearchParams(window.location.search).get('qa') === '1'
  }
  const robot = typeof navigator !== 'undefined' && navigator.webdriver === true
  cached = !robot && !qa && HOSTS.has(window.location.hostname)
  return cached
}

export function advertisingAllowed(): boolean {
  return advertisingConsented() && measurementAllowed()
}

/** Parámetros comunes de todo evento: página y origen de la sesión. */
export function contextParams(): Record<string, string> {
  if (typeof window === 'undefined') return {}
  const out: Record<string, string> = { page_path: window.location.pathname }
  try {
    const raw = sessionStorage.getItem('car_attr')
    const src: Record<string, string | null> = raw
      ? (JSON.parse(raw) as Record<string, string>)
      : Object.fromEntries(new URLSearchParams(window.location.search))
    for (const k of ['utm_source', 'utm_medium', 'utm_campaign']) {
      const v = src[k]
      if (v) out[k] = String(v).slice(0, 80)
    }
  } catch {
    /* sin sessionStorage: solo la página */
  }
  return out
}
