import type { AttributionData } from '@/components/analytics/attribution'

const UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'] as const
const INTERNAL_SOURCE = 'sitio'

/** UTM de los enlaces internos que tocan el diagnóstico. */
export function diagnosticUtm(content: string): Record<string, string> {
  return {
    utm_source: INTERNAL_SOURCE,
    utm_medium: 'interno',
    utm_campaign: 'diagnostico-b2b',
    utm_content: content,
  }
}

/**
 * Las UTM de la URL mandan sobre las de la sesión (ver `getAttribution`), así
 * que un enlace interno marcado borraría el anuncio que trajo la visita. Si la
 * sesión ya tiene origen externo, el enlace lo conserva; si no, lleva el propio.
 */
export function withSessionUtm(content: string, session: AttributionData): Record<string, string> {
  const external = session.gclid || (session.utm_source && session.utm_source !== INTERNAL_SOURCE)
  if (!external) return diagnosticUtm(content)
  const out: Record<string, string> = {}
  for (const key of UTM) {
    const value = session[key]
    if (value) out[key] = value
  }
  return out
}
