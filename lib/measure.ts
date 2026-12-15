import { sendGAEvent, sendGTMEvent } from '@/lib/gtag'
import { contextParams, measurementAllowed } from '@/lib/measure-gate'

export { GA_ID, GTM_ID } from '@/lib/measure-ids'

type Params = Record<string, string | number | boolean | undefined>

/**
 * UN evento, UN hit. gtag.js (el comando `gtag('event', …)` que encola
 * `sendGAEvent`) manda el `g/collect` con la sesión y las UTM de quien
 * llegó: por eso la conversión se atribuye al anuncio y no a «directo».
 * gtag.js agrupa los eventos comunes unos 5 s y los vacía al salir de la
 * página; `generate_lead` sale al instante. `sendGTMEvent` deja el objeto
 * para GTM (el contenedor está vacío, no registra nada por sí mismo).
 *
 * Antes este camino disparaba el mismo evento tres veces (sendGAEvent, un
 * `gtag()` directo y un `g/collect` hecho a mano sin sesión): cada lead
 * contaba x3 en GA4 y dos de los tres hits no llevaban la atribución.
 */
/**
 * Un solo envío por evento + ubicación dentro de 800 ms. Vive a nivel de
 * módulo, así que lo comparten todas las copias del listener: si un clic
 * llegara dos veces (onClick propio y listener delegado, o el efecto montado
 * dos veces), GA4 recibe un solo hit.
 */
const lastSent = new Map<string, number>()
function isDuplicate(event: string, clean: Record<string, string | number | boolean>) {
  const key = [event, clean.placement ?? clean.location ?? '', clean.page ?? ''].join('|')
  const now = Date.now()
  const prev = lastSent.get(key)
  lastSent.set(key, now)
  return prev !== undefined && now - prev < 800
}

export function track(event: string, params: Params = {}) {
  if (typeof window === 'undefined' || !measurementAllowed()) return
  const clean = Object.fromEntries(
    Object.entries({ ...contextParams(), ...params }).filter((entry) => entry[1] !== undefined)
  ) as Record<string, string | number | boolean>
  if (typeof window !== 'undefined' && isDuplicate(event, clean)) return
  sendGTMEvent({ event, ...clean })
  sendGAEvent('event', event, clean)
}
