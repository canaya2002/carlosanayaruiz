import { sendGAEvent, sendGTMEvent } from '@/lib/gtag'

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
export function track(event: string, params: Params = {}) {
  const clean = Object.fromEntries(
    Object.entries(params).filter((entry) => entry[1] !== undefined)
  ) as Record<string, string | number | boolean>
  sendGTMEvent({ event, ...clean })
  sendGAEvent('event', event, clean)
}
