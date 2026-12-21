/**
 * Las 4 landings comerciales (components/sections/cro-landing.tsx), sin el
 * prefijo de idioma. Llevan su propio cronograma de 5 días, su propio cierre
 * y su propio FAQ editorial, así que los bloques globales del layout
 * (PageJourney, PageBento, RouteFinish) se apagan aquí: repetirían el mismo
 * contenido con otro vocabulario visual.
 *
 * Archivo aparte a propósito: lo importan componentes de cliente y no deben
 * arrastrar data/cro-solutions.ts al bundle.
 */
export const CRO_LANDING_PATHS = [
  '/soluciones/automatizacion-despachos-contables',
  '/soluciones/portal-pedidos-cobranza-distribuidoras',
  '/soluciones/cotizador-produccion-manufactura',
  '/primera-version-5-dias',
  '/agenda',
] as const

export function isCroLandingPath(path: string): boolean {
  const bare = path.replace(/^\/(es|en)(?=\/|$)/, '') || '/'
  return (CRO_LANDING_PATHS as readonly string[]).includes(bare)
}
