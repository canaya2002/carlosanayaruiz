/**
 * Eventos para GTM. El contenedor, si está, lee `dataLayer`.
 * No se carga GA4 ni el script de GTM desde aquí.
 */
import { measurementAllowed } from '@/lib/measure-gate'

type DataEvent = {
  event: 'generate_lead' | 'schedule_click' | 'calculator_use'
  page?: string
  location?: string
  form?: string
}

export function pushDataLayer(payload: DataEvent) {
  if (typeof window === 'undefined' || !measurementAllowed()) return
  const host = window as Window & { dataLayer?: DataEvent[] }
  host.dataLayer = host.dataLayer ?? []
  host.dataLayer.push(payload)
}
