'use server'

import { sendLead, type LeadResult } from '@/lib/contact'

/**
 * ════════════════════════════════════════════════════════════════
 * EL ENVÍO DEL FORMULARIO — Server Action
 *
 * Vive en su propio archivo con `'use server'` arriba porque la consume un
 * componente de CLIENTE: una acción declarada dentro de un componente de
 * servidor no se puede importar desde el cliente.
 *
 * Toda la validación es de SERVIDOR. Los `required` y los `maxLength` del
 * formulario son una cortesía para quien escribe, no una defensa: cualquiera
 * puede mandar el POST a mano.
 * ════════════════════════════════════════════════════════════════
 */

export type EnvioEstado = LeadResult | null

/** Mismo piso que `MIN_FILL_MS` en lead-form.tsx. */
const MIN_FILL_MS = 2500

/** El tiempo lo mide el navegador. Si falta o no es un número, el POST no salió del formulario. */
function tooFast(formData: FormData): boolean {
  const raw = formData.get('elapsed_ms')
  const elapsed = typeof raw === 'string' && raw !== '' ? Number(raw) : NaN
  return !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS
}

export async function enviarMensaje(
  _previo: EnvioEstado,
  formData: FormData
): Promise<EnvioEstado> {
  if (tooFast(formData)) return 'rechazado'
  return sendLead(
    {
      nombre: String(formData.get('nombre') ?? ''),
      email: String(formData.get('email') ?? ''),
      asunto: String(formData.get('asunto') ?? ''),
      sitio: String(formData.get('sitio') ?? ''),
      mensaje: String(formData.get('mensaje') ?? ''),
      origen: String(formData.get('origen') ?? ''),
      utm_source: String(formData.get('utm_source') ?? ''),
      utm_medium: String(formData.get('utm_medium') ?? ''),
      utm_campaign: String(formData.get('utm_campaign') ?? ''),
      landing_page: String(formData.get('landing_page') ?? ''),
      locale: String(formData.get('locale') ?? 'es'),
    },
    String(formData.get('company_website') ?? '')
  )
}
