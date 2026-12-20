import { after } from 'next/server'
import { NAP } from './constants'
import { envOr, envOpt, envSet } from './env'
import { forwardLead, isForwardConfigured } from './forward'

/**
 * ════════════════════════════════════════════════════════════════
 * LA RECEPCIÓN DE MENSAJES
 *
 * El formulario de contacto era un compositor de `mailto:`: abría la
 * aplicación de correo del visitante y de ahí en adelante el envío era suyo.
 * Honesto, y con un techo obvio — quien no tiene cliente de correo
 * configurado (la mayoría en móvil, con webmail) se queda sin poder enviar.
 *
 * Esto lo recibe de verdad: valida, manda el correo por Resend y —si y solo
 * si está configurado— guarda una copia en Supabase.
 *
 * ── POR QUÉ NO HAY SDK, OTRA VEZ ──
 * La API de Resend es un POST con JSON y la de Supabase es REST. Dos `fetch`
 * hacen el trabajo sin añadir dependencias, sin bundle y sin acoplarse a una
 * versión. Es la misma decisión que en lib/newsletter.ts, y por lo mismo.
 *
 * ── LA BASE DE DATOS ES OPCIONAL, Y A PROPÓSITO ──
 * Un formulario de contacto NO necesita base de datos: necesita que el correo
 * llegue. Supabase entra solo si hay credenciales, y su fallo NO tumba el
 * envío — si la fila no se guarda pero el correo salió, el mensaje llegó, y
 * eso es lo que importa. Al revés sería perder un cliente por un problema de
 * infraestructura.
 *
 * ── QUÉ HACE FALTA ──
 *   RESEND_API_KEY            obligatorio. Empieza por `re_`.
 *   CONTACT_FROM              obligatorio. Un remitente de un dominio
 *                             VERIFICADO en Resend. Sin verificar, la API
 *                             responde 403 y no hay forma de saberlo desde
 *                             aquí más que por el fallo.
 *   El aviso va SIEMPRE a NAP.email (carlos@carlosanayaweb.com).
 *   CONTACT_TO no puede desviarlo: Resend acepta el POST igual si el
 *   destino es otro buzón, y el formulario decía «llegó» sin que el
 *   correo que se revisa recibiera nada.
 *   SUPABASE_URL              opcional
 *   SUPABASE_SERVICE_ROLE_KEY opcional. Va en el SERVIDOR y nunca con
 *                             prefijo NEXT_PUBLIC_.
 *   SUPABASE_LEADS_TABLE      opcional. Por defecto `leads`.
 *
 * Ver docs/CONECTAR.md para el paso a paso y .env.example para las claves.
 * ════════════════════════════════════════════════════════════════
 */

export type LeadResult =
  | 'ok'
  | 'datos-invalidos'
  | 'sin-configurar'
  | 'rechazado'
  | 'error'

export interface Lead {
  nombre: string
  email: string
  /** De qué va: el servicio, o «no sé todavía». Opcional. */
  asunto?: string
  /** La URL del sitio del que se habla. Opcional, y lo más útil de todo. */
  sitio?: string
  mensaje: string
  /** De qué página salió el mensaje. Contexto para responder. */
  origen?: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  landing_page?: string
  locale: string
}

const LIMITES = {
  nombre: 90,
  email: 254,
  asunto: 140,
  sitio: 300,
  mensaje: 4000,
} as const

/**
 * Validación conservadora del correo. No intenta implementar RFC 5322 —nadie
 * debería— sino descartar lo que seguro no es un correo antes de gastar una
 * petición.
 */
function correoPlausible(v: string): boolean {
  if (v.length < 6 || v.length > LIMITES.email) return false
  if (/\s/.test(v)) return false
  const at = v.indexOf('@')
  if (at < 1 || at !== v.lastIndexOf('@')) return false
  const dom = v.slice(at + 1)
  const dot = dom.lastIndexOf('.')
  return dom.length >= 4 && dot > 0 && dom.length - dot >= 3
}

function limpio(v: unknown, max: number): string {
  return String(v ?? '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
}

/** Escapa para meterlo en el HTML del correo. */
function esc(v: string): string {
  return v
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function isContactConfigured(): boolean {
  return envSet(process.env.RESEND_API_KEY) && envSet(process.env.CONTACT_FROM)
}

function isSupabaseConfigured(): boolean {
  return (
    envSet(process.env.SUPABASE_URL) &&
    envSet(process.env.SUPABASE_SERVICE_ROLE_KEY)
  )
}

/**
 * Guarda el mensaje en Supabase. NO lanza y NO decide el resultado del envío:
 * si la fila falla pero el correo salió, el mensaje llegó.
 */
async function guardar(lead: Lead): Promise<void> {
  if (!isSupabaseConfigured()) return
  const url = envOpt(process.env.SUPABASE_URL)!.replace(/\/+$/, '')
  const key = envOpt(process.env.SUPABASE_SERVICE_ROLE_KEY)!
  const tabla = envOr(process.env.SUPABASE_LEADS_TABLE, 'leads')
  try {
    await fetch(`${url}/rest/v1/${tabla}`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        apikey: key,
        authorization: `Bearer ${key}`,
        prefer: 'return=minimal',
      },
      body: JSON.stringify({
        nombre: lead.nombre,
        email: lead.email,
        asunto: lead.asunto ?? null,
        sitio: lead.sitio ?? null,
        mensaje: lead.mensaje,
        origen: lead.origen ?? null,
        utm_source: lead.utm_source ?? null,
        utm_medium: lead.utm_medium ?? null,
        utm_campaign: lead.utm_campaign ?? null,
        landing_page: lead.landing_page ?? null,
        locale: lead.locale,
      }),
      signal: AbortSignal.timeout(6000),
    })
  } catch {
    /* Silencio deliberado: ver el comentario de la función. */
  }
}

/** El aviso no se puede mandar a otro lado. Es el correo publicado del sitio. */
const NOTIFY_TO = NAP.email

const EVENTO_FALLO = new Set([
  'bounced',
  'complained',
  'failed',
  'canceled',
  'cancelled',
  'suppressed',
])

const EVENTO_OK = new Set(['delivered', 'opened', 'clicked'])

function sinCorreos(s: string): string {
  return s.replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[correo]')
}

function direccion(raw: string): string {
  const m = raw.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)
  return (m ? m[0] : raw).trim().toLowerCase()
}

interface LecturaEnvio {
  evento?: string
  /** `to` venía en la respuesta y es el buzón de notificación. */
  paraNotificacion: boolean
  /** `to` venía y es otro buzón. */
  otroDestino: boolean
  detalle: string
}

/**
 * Lee el envío en Resend. El POST solo dice que lo aceptaron; el rebote
 * llega después y, si no se mira, el formulario ya mintió.
 */
async function leerEnvio(key: string, id: string): Promise<LecturaEnvio | null> {
  try {
    const res = await fetch(`https://api.resend.com/emails/${id}`, {
      headers: { authorization: `Bearer ${key}`, accept: 'application/json' },
      signal: AbortSignal.timeout(4000),
    })
    const raw = await res.text()
    if (!res.ok) {
      return {
        paraNotificacion: false,
        otroDestino: false,
        detalle: sinCorreos(raw).slice(0, 240),
      }
    }
    const json = JSON.parse(raw) as {
      to?: string[] | string
      last_event?: string
      bounce?: { message?: string }
    }
    const to = (Array.isArray(json.to) ? json.to : json.to ? [json.to] : []).map((a) =>
      direccion(String(a))
    )
    const paraNotificacion = to.some((a) => a === NOTIFY_TO)
    return {
      evento: json.last_event,
      paraNotificacion,
      otroDestino: to.length > 0 && !paraNotificacion,
      detalle: json.bounce?.message
        ? sinCorreos(json.bounce.message).slice(0, 180)
        : '',
    }
  } catch (e) {
    console.error(
      '[contacto] no se pudo leer el envío:',
      e instanceof Error ? `${e.name}: ${e.message}` : e
    )
    return null
  }
}

/**
 * Espera el acuse. En Gmail el «delivered» llega en un par de segundos; un
 * rebote en esa ventana es un fallo, no un éxito. Si tras unos tres segundos
 * sigue en «sent» sin rebote y el destino es el buzón correcto, se acepta:
 * Resend ya no lo va a rechazar en el POST y el buzón es el que se revisa.
 */
async function confirmarEntrega(
  key: string,
  id: string
): Promise<{ ok: boolean; evento: string }> {
  let ultimo = 'sin-evento'
  let vioDestino = false
  for (let i = 0; i < 4; i++) {
    const lectura = await leerEnvio(key, id)
    if (lectura?.paraNotificacion) vioDestino = true
    if (lectura?.detalle && !lectura.evento) {
      console.error(`[contacto] Resend no devolvió el envío ${id}: ${lectura.detalle}`)
    }
    if (lectura?.otroDestino) {
      console.error(
        `[contacto] el envío ${id} no va al buzón de notificación (evento=${lectura.evento ?? 'sin-evento'})`
      )
      return { ok: false, evento: lectura.evento ?? 'destino-incorrecto' }
    }
    if (lectura?.evento) ultimo = lectura.evento
    if (lectura?.evento && EVENTO_FALLO.has(lectura.evento)) {
      console.error(
        `[contacto] entrega fallida id=${id} evento=${lectura.evento}${lectura.detalle ? ` ${lectura.detalle}` : ''}`
      )
      return { ok: false, evento: lectura.evento }
    }
    if (lectura?.evento && EVENTO_OK.has(lectura.evento) && lectura.paraNotificacion) {
      console.error(`[contacto] entregado id=${id} evento=${lectura.evento}`)
      return { ok: true, evento: lectura.evento }
    }
    if (i < 3) await new Promise((r) => setTimeout(r, 800))
  }
  if (
    vioDestino &&
    (ultimo === 'sent' || ultimo === 'queued' || ultimo === 'delivery_delayed')
  ) {
    console.error(
      `[contacto] aceptado sin rebote id=${id} evento=${ultimo} destino=notificacion`
    )
    return { ok: true, evento: ultimo }
  }
  console.error(`[contacto] sin acuse de entrega id=${id} evento=${ultimo}`)
  return { ok: false, evento: ultimo }
}

/**
 * Resend deja de entregar a una dirección después de un rebote duro o una
 * queja, y el POST siguiente sigue respondiendo 200 con `last_event:
 * suppressed`. El aviso del 2026-12-12 21:00Z está así: aceptado y nunca
 * entregado. Solo se levanta la del buzón de notificación, que es el propio.
 */
async function levantarSupresion(key: string): Promise<boolean> {
  const url = `https://api.resend.com/suppressions/${encodeURIComponent(NOTIFY_TO)}`
  const headers = { authorization: `Bearer ${key}`, accept: 'application/json' }
  try {
    const get = await fetch(url, { headers, signal: AbortSignal.timeout(4000) })
    if (get.status === 404) return false
    if (!get.ok) {
      console.error(`[contacto] no se pudo leer la supresión: ${get.status}`)
      return false
    }
    const info = (await get.json().catch(() => null)) as { origin?: string } | null
    const del = await fetch(url, {
      method: 'DELETE',
      headers,
      signal: AbortSignal.timeout(4000),
    })
    console.error(
      `[contacto] supresión del buzón de notificación origen=${info?.origin ?? '?'} retirada=${del.ok} status=${del.status}`
    )
    return del.ok
  } catch (e) {
    console.error(
      '[contacto] quitar la supresión falló:',
      e instanceof Error ? `${e.name}: ${e.message}` : e
    )
    return false
  }
}

/**
 * Recibe un mensaje. No lanza nunca: devuelve un resultado que el formulario
 * sabe pintar.
 */
export async function sendLead(
  raw: Lead,
  /** El cebo. Si viene lleno, es un bot. */
  cebo?: string
): Promise<LeadResult> {
  if (cebo && cebo.length > 0) return 'rechazado'

  const lead: Lead = {
    nombre: limpio(raw.nombre, LIMITES.nombre),
    email: limpio(raw.email, LIMITES.email).toLowerCase(),
    asunto: limpio(raw.asunto, LIMITES.asunto) || undefined,
    sitio: limpio(raw.sitio, LIMITES.sitio) || undefined,
    /* El mensaje NO se colapsa a una línea: los saltos son información. */
    mensaje: String(raw.mensaje ?? '')
      .trim()
      .slice(0, LIMITES.mensaje),
    origen: limpio(raw.origen, 300) || undefined,
    utm_source: limpio(raw.utm_source, 120) || undefined,
    utm_medium: limpio(raw.utm_medium, 120) || undefined,
    utm_campaign: limpio(raw.utm_campaign, 120) || undefined,
    landing_page: limpio(raw.landing_page, 180) || undefined,
    locale: raw.locale === 'en' ? 'en' : 'es',
  }

  if (lead.nombre.length < 2) return 'datos-invalidos'
  if (!correoPlausible(lead.email)) return 'datos-invalidos'
  if (lead.mensaje.length < 12) return 'datos-invalidos'

  const key = envOpt(process.env.RESEND_API_KEY)
  const from = envOpt(process.env.CONTACT_FROM)

  /**
   * El aviso es el correo a NAP.email. El puente y Supabase son copia: si
   * guardan el mensaje pero el correo no salió, el formulario dice que falló.
   * Al revés —el POST de Resend en 200 y el buzón vacío— es lo que pasó el
   * 2026-12-12 a las 21:00Z: la interfaz dijo «llegó», GA4 registró el lead
   * y el aviso no estaba en la bandeja. Un 200 de Resend solo significa que
   * aceptó el POST.
   */
  const configurado = envOpt(process.env.CONTACT_TO)
  if (configurado && configurado.toLowerCase() !== NOTIFY_TO) {
    console.error(
      '[contacto] CONTACT_TO no es el buzón de notificación; el aviso va al correo publicado'
    )
  }

  if (!key || !from) {
    if (isForwardConfigured()) {
      const r = await forwardLead(lead)
      if (r.estado === 'ok') {
        console.error('[contacto] sin Resend; el puente guardó el mensaje y el aviso no salió')
      }
    }
    return 'sin-configurar'
  }

  const to = NOTIFY_TO

  /* El asunto lleva el nombre y de qué va: en una bandeja con cien correos,
     un asunto que ya dice el tema se responde antes. */
  const subject = `Sitio · ${lead.nombre}${lead.asunto ? ` · ${lead.asunto}` : ''}`

  const filas: [string, string | undefined][] = [
    ['Nombre', lead.nombre],
    ['Correo', lead.email],
    ['Asunto', lead.asunto],
    ['Sitio', lead.sitio],
    ['Origen', lead.origen],
    ['Landing', lead.landing_page],
    ['UTM Source', lead.utm_source],
    ['UTM Medium', lead.utm_medium],
    ['UTM Campaign', lead.utm_campaign],
    ['Idioma', lead.locale],
  ]

  const html =
    '<div style="font:14px/1.55 -apple-system,Segoe UI,sans-serif;color:#12100e">' +
    '<table style="border-collapse:collapse;margin-bottom:18px">' +
    filas
      .filter(([, v]) => v)
      .map(
        ([k, v]) =>
          `<tr><td style="padding:3px 14px 3px 0;color:#6b6459">${esc(k)}</td>` +
          `<td style="padding:3px 0"><strong>${esc(v!)}</strong></td></tr>`
      )
      .join('') +
    '</table>' +
    '<div style="white-space:pre-wrap;border-top:1px solid #ddd7c9;padding-top:14px">' +
    esc(lead.mensaje) +
    '</div></div>'

  const text =
    filas
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n') +
    '\n\n' +
    lead.mensaje +
    '\n'

  let correoOk = false

  const cuerpo = JSON.stringify({
    from,
    to: [to],
    subject,
    html,
    text,
    /* Así se contesta con «Responder» sin copiar la dirección a mano. Es
       la diferencia entre responder en un minuto y en un día. */
    reply_to: lead.email,
  })

  const publicar = async (): Promise<boolean> => {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Bearer ${key}`,
      },
      body: cuerpo,
      signal: AbortSignal.timeout(9000),
    })

    if (!res.ok) {
      /* Se registra el motivo. Antes este camino devolvía 'error' sin dejar
         rastro, así que un formulario roto en producción no daba ni una pista
         en los registros — que es exactamente cómo se tarda una semana en
         descubrir que nadie puede escribirte. No se registra el mensaje ni el
         correo del visitante: solo lo que hace falta para diagnosticar. */
      const detalle = await res.text().catch(() => '')
      console.error(
        `[contacto] Resend rechazó el envío: ${res.status} ${sinCorreos(detalle).slice(0, 300)}`
      )
      return false
    }

    const json = (await res.json().catch(() => null)) as { id?: unknown } | null
    const id = json && typeof json.id === 'string' ? json.id : ''
    if (!id) {
      console.error('[contacto] Resend aceptó el POST y no devolvió id')
      return false
    }
    const acuse = await confirmarEntrega(key, id)
    console.error(`[contacto] acuse id=${id} evento=${acuse.evento} ok=${acuse.ok}`)
    return acuse.ok
  }

  try {
    /* Si el buzón está suprimido, el POST «tiene éxito» y no se entrega.
       Se levanta antes de avisar, y una vez más si este envío sale suprimido. */
    await levantarSupresion(key)
    correoOk = await publicar()
    if (!correoOk) {
      const levantada = await levantarSupresion(key)
      if (levantada) correoOk = await publicar()
    }
  } catch (e) {
    console.error(
      '[contacto] el envío a Resend falló:',
      e instanceof Error ? `${e.name}: ${e.message}` : e
    )
  }

  /**
   * El aviso no salió. El puente se intenta igual, para no perder la copia,
   * pero no cambia lo que ve el visitante: sin el correo en el buzón de
   * notificación el formulario no dice que llegó.
   */
  if (!correoOk) {
    if (isForwardConfigured()) {
      const r = await forwardLead(lead)
      if (r.estado === 'ok') {
        console.error(
          '[contacto] el aviso no salió; el puente guardó el mensaje y el formulario dirá que falló'
        )
      }
    }
    try {
      after(() => guardar(lead))
    } catch {
      await guardar(lead)
    }
    return 'error'
  }

  /**
   * ── LOS EFECTOS SECUNDARIOS VAN DESPUÉS DE LA RESPUESTA ──
   *
   * La copia en Supabase y el reenvío al sistema externo no son la entrega:
   * la entrega es el correo, y ya salió. Antes se esperaba a Supabase, así que
   * el visitante pagaba hasta seis segundos de latencia de un extra; ahora los
   * dos corren en `after()`, que ejecuta trabajo DESPUÉS de haber devuelto la
   * respuesta.
   *
   * Eso no es solo velocidad: es lo que permite que el reenvío reintente tres
   * veces con espera creciente sin que nadie mire una ruedita.
   *
   * `after()` necesita un contexto de petición. Lo hay siempre —esto se llama
   * desde una Server Action o desde una ruta— pero si algún día se llamara
   * desde un script, el catch garantiza que el trabajo se hace igual, esperando.
   */
  const cola = async () => {
    await guardar(lead)
    if (isForwardConfigured()) await forwardLead(lead)
  }

  try {
    after(cola)
  } catch {
    await cola()
  }

  return 'ok'
}
