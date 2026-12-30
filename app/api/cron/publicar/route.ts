import { revalidatePath } from 'next/cache'
import { envOpt } from '@/lib/env'
import { secretMatches } from '@/lib/secret'
import { BLOG_POSTS } from '@/data/blog'
import { isPublished } from '@/lib/blog'
import { sendPostBroadcast, isBroadcastConfigured } from '@/lib/broadcast'
import { SITE_CONFIG } from '@/lib/constants'

/**
 * ════════════════════════════════════════════════════════════════
 * /api/cron/publicar — el disparador del calendario
 *
 * Corre los martes y viernes a las 14:00 UTC (08:00 en Ciudad de México). Ver
 * `vercel.json`. Hace tres cosas, en este orden:
 *
 *   1. Revalida el artículo, el índice, el sitemap y el feed. La página ya
 *      existe generada como 404; esto la convierte en la página publicada AL
 *      MOMENTO en vez de esperar la ventana de ISR de 15 minutos.
 *   2. Manda el artículo a los suscriptores por Resend.
 *   3. Devuelve un resumen de lo que hizo.
 *
 * ── EL ORDEN NO ES CASUAL ──
 * Se revalida, se CALIENTA la página, y solo entonces se envía el correo. Al
 * revés, el correo podría llegar antes de que la URL respondiera 200 y el
 * primer clic de la lista se encontraría un 404 — y la lista entera hace clic
 * en los primeros minutos.
 *
 * El calentamiento no es un adorno: las 100 rutas están prerenderizadas como
 * 404 (es el gate de publicación), y una entrada de caché vencida pero dentro
 * de su `expire` se sirve OBSOLETA mientras se regenera por detrás. Pedir la
 * página una vez desde el propio cron fuerza esa regeneración antes de que
 * exista un solo lector.
 *
 * ── LA VENTANA DE RECUPERACIÓN ──
 * Medido sobre el calendario real: los huecos entre publicaciones alternan
 * **72 h y 96 h** (50 y 49 respectivamente). Con una ventana de 72 h, el
 * artículo del viernes ya tenía 96 h el martes siguiente y quedaba FUERA:
 * la ventana era funcionalmente «solo el de hoy» y no recuperaba nada.
 *
 * Ocho días cubren dos ejecuciones perdidas seguidas. No se pone más ancha
 * porque en el primer despliegue tardío mandaría de golpe varios artículos
 * viejos a la lista; el tope de abajo es la segunda red.
 *
 * Y Vercel NO reintenta un cron fallido, así que esta ventana es el único
 * mecanismo de recuperación que hay.
 *
 * ── AUTENTICACIÓN ──
 * Vercel Cron manda `Authorization: Bearer $CRON_SECRET`. Sin el secreto
 * configurado la ruta responde 401 a todo el mundo, incluido Vercel: una ruta
 * que dispara correos a una lista no puede quedar abierta por omisión.
 * ════════════════════════════════════════════════════════════════
 */

/** Nunca se cachea: es un disparador, no una lectura. */
export const dynamic = 'force-dynamic'
/* El calentado puede reintentar hasta 45 s antes de rendirse, y después van
   los envíos. Se declara el techo en vez de heredar el del plan, para que un
   día lento no corte la invocación a mitad de un envío. */
export const maxDuration = 120

/** Margen de recuperación. Ver la nota de arriba: 72 h no recuperaba nada. */
const VENTANA_MS = 8 * 24 * 60 * 60 * 1000

/**
 * Tope de correos por ejecución.
 *
 * Con la ventana de ocho días, un despliegue muy retrasado podría tener tres o
 * cuatro artículos vencidos a la vez. Mandar cuatro correos seguidos a la lista
 * en un minuto es la definición de spam, y no se puede deshacer. Se manda el
 * más reciente de los pendientes y los demás se dejan: son noticias viejas, y
 * quien se acaba de suscribir no las pidió.
 */
const MAX_CORREOS = 2

/**
 * Solo la serie (n ≤ 100) sale por correo. Los artículos con fecha propia se
 * publican al desplegar y nadie ha aprobado mandarlos a la lista; antes eso se
 * evitaba eligiendo fechas que no cayeran entre los dos más recientes.
 */
const ULTIMO_DE_LA_SERIE = 100

function origenDelSitio(): string {
  return (
    envOpt(process.env.NEXT_PUBLIC_SITE_URL) ??
    (envOpt(process.env.VERCEL_PROJECT_PRODUCTION_URL)
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : SITE_CONFIG.url)
  )
}

/**
 * Pide `/sitemap.xml` hasta que el XML traiga los slugs de la ventana.
 * El primer GET después de `revalidatePath` puede ser el documento viejo:
 * esa petición es la que arranca la regeneración, igual que en los artículos.
 */
async function calentarSitemap(base: string, slugs: readonly string[]) {
  /* El sitemap es dinámico con s-maxage: la query salta la copia del CDN
     y comprueba lo que genera el servidor ahora. */
  const url = `${base}/sitemap.xml?cron=${Date.now()}`
  const INTENTOS = 3
  const ESPERA_MS = 800
  let status: number | string = 'sin intentos'
  let cuerpo = ''

  for (let intento = 1; intento <= INTENTOS; intento++) {
    try {
      const r = await fetch(url, {
        cache: 'no-store',
        headers: { 'user-agent': 'carlosanayaruiz.com/cron-warmup' },
        signal: AbortSignal.timeout(5000),
      })
      status = r.status
      cuerpo = r.ok ? await r.text() : ''
      const faltan = slugs.filter((slug) => !cuerpo.includes(`/es/blog/${slug}`))
      if (r.status === 200 && faltan.length === 0) {
        return { ok: true as const, status, intentos: intento, faltan }
      }
    } catch (e) {
      status = e instanceof Error ? e.name : 'error'
      console.error(`[cron] fallo al calentar ${url} (intento ${intento})`, e)
    }
    if (intento < INTENTOS) {
      await new Promise((res) => setTimeout(res, ESPERA_MS))
    }
  }

  const faltan = slugs.filter((slug) => !cuerpo.includes(`/es/blog/${slug}`))
  return { ok: false as const, status, intentos: INTENTOS, faltan }
}

export async function GET(request: Request) {
  // envOpt: un CRON_SECRET en blanco no puede considerarse configurado, o
  // el 401 se convertiría en «Bearer  » y cualquiera podría dispararlo.
  const secreto = envOpt(process.env.CRON_SECRET)
  const auth = request.headers.get('authorization')

  if (!secreto) {
    return Response.json(
      {
        ok: false,
        error:
          'CRON_SECRET no está configurado. Sin él esta ruta queda abierta y dispara correos a la lista, así que se rechaza por omisión.',
      },
      { status: 401 }
    )
  }

  if (!secretMatches(auth, `Bearer ${secreto}`)) {
    return Response.json({ ok: false, error: 'no autorizado' }, { status: 401 })
  }

  const ahora = Date.now()

  /* Lo que ya salió dentro de la ventana de recuperación. Del más antiguo al
     más reciente: si hay dos pendientes, se manda primero el que tocaba
     primero. */
  const recientes = BLOG_POSTS.filter((post) => {
    const t = Date.parse(post.publishedAt)
    return t <= ahora && ahora - t <= VENTANA_MS
  }).sort((a, b) => Date.parse(a.publishedAt) - Date.parse(b.publishedAt))

  /* 1. Revalidar. Se hace SIEMPRE, aunque el correo no esté configurado: la
        publicación de la página no depende del boletín. */
  const rutas = [
    '/es/blog',
    '/es/blog/opengraph-image/card',
    /* La portada enseña los 3 artículos más recientes. */
    '/es',
    '/en',
    '/sitemap.xml',
    '/feed.xml',
  ]
  for (const post of recientes) rutas.push(`/es/blog/${post.slug}`)

  const falloRevalidacion: string[] = []
  for (const ruta of rutas) {
    try {
      revalidatePath(ruta)
    } catch (e) {
      console.error('[cron] revalidatePath falló:', ruta, e)
      falloRevalidacion.push(ruta)
    }
  }

  /* El sitemap es un route handler (`app/sitemap.xml/route.ts`).
     `revalidatePath('/sitemap.xml')` purga su caché, pero el primer GET
     puede servir el XML viejo mientras regenera — el mismo mecanismo que
     el 404 obsoleto de un artículo. Se calienta aquí, antes del correo, y
     solo se da por bueno cuando los slugs de la ventana ya están en el
     cuerpo. Sin slugs en la ventana basta un 200. */
  const base = origenDelSitio()
  const slugsSitemap = recientes.map((post) => post.slug)
  const sitemapCalentado = await calentarSitemap(base, slugsSitemap)
  if (!sitemapCalentado.ok) {
    console.error(
      '[cron] el sitemap no incluye los artículos de la ventana',
      sitemapCalentado
    )
  }

  /* 2. CALENTAR la página antes de anunciarla.
        Las 100 rutas están prerenderizadas como 404 y una entrada vencida
        dentro de su `expire` se sirve obsoleta mientras regenera. Pedirla
        aquí hace que el primer lector —o Googlebot— no reciba ese 404. */
  const calentadas: { slug: string; status: number | string }[] = []
  /** Intentos por artículo. El 1.º casi siempre devuelve la versión obsoleta. */
  const INTENTOS_CALENTADO = 4
  /** Espera entre intentos. Da tiempo a que termine la regeneración. */
  const ESPERA_MS = 1200
  /** Techo de tiempo para TODO el calentado, no por artículo: con varios
   *  pendientes, cuatro intentos cada uno se comerían la invocación. */
  const PRESUPUESTO_MS = 45000

  const t0Calentado = Date.now()

  for (const post of recientes) {
    const url = `${base}/es/blog/${post.slug}`
    let ultimo: number | string = 'sin intentos'
    let intentosHechos = 0

    for (let intento = 1; intento <= INTENTOS_CALENTADO; intento++) {
      /* El presupuesto se comprueba ANTES de gastar, no después: si ya no
         queda, este artículo se queda sin calentar y por tanto sin correo,
         que es el resultado seguro. */
      if (intento > 1 && Date.now() - t0Calentado > PRESUPUESTO_MS) {
        console.error(
          `[cron] presupuesto de calentado agotado con ${post.slug} en ${ultimo}; no se anuncia`
        )
        break
      }

      intentosHechos = intento
      try {
        const r = await fetch(url, {
          cache: 'no-store',
          headers: { 'user-agent': 'carlosanayaruiz.com/cron-warmup' },
          signal: AbortSignal.timeout(8000),
        })
        ultimo = r.status
        if (r.status === 200) break

        /* Un 404 en el primer intento es lo ESPERADO, no un error: es la
           versión obsoleta, y pedirla es lo que arranca la regeneración. Solo
           se registra fuerte cuando ya no quedan intentos. */
        if (intento < INTENTOS_CALENTADO) {
          await new Promise((r) => setTimeout(r, ESPERA_MS))
        }
      } catch (e) {
        ultimo = e instanceof Error ? e.name : 'error'
        console.error(`[cron] fallo al calentar ${url} (intento ${intento})`, e)
        if (intento < INTENTOS_CALENTADO) {
          await new Promise((r) => setTimeout(r, ESPERA_MS))
        }
      }
    }

    calentadas.push({ slug: post.slug, status: ultimo })

    if (ultimo !== 200) {
      console.error(
        `[cron] la página de ${post.slug} sigue en ${ultimo} tras ${intentosHechos} intento(s) — NO se anuncia por correo`
      )
    } else if (intentosHechos > 1) {
      console.log(
        `[cron] ${post.slug} levantó en el intento ${intentosHechos} (el 1.º sirve la versión obsoleta)`
      )
    }
  }

  /* 3. Enviar. Solo lo que de verdad responde 200: anunciar por correo una
        URL que devuelve 404 es el peor resultado posible de todo esto. */
  const enviables = recientes
    .filter((p) => p.n <= ULTIMO_DE_LA_SERIE)
    .filter((p) => calentadas.find((c) => c.slug === p.slug)?.status === 200)
    // Del más reciente hacia atrás, y con tope: ver MAX_CORREOS.
    .slice(-MAX_CORREOS)

  const omitidos = recientes
    .filter((p) => !enviables.includes(p))
    .map((p) => p.slug)

  const enviados: { slug: string; resultado: string }[] = []
  if (isBroadcastConfigured()) {
    for (const post of enviables) {
      const resultado = await sendPostBroadcast(post)
      enviados.push({ slug: post.slug, resultado })
    }
  }

  const siguiente = BLOG_POSTS.filter((p) => !isPublished(p, ahora)).sort(
    (a, b) => Date.parse(a.publishedAt) - Date.parse(b.publishedAt)
  )[0]

  /* Un fallo de revalidación o de calentamiento NO puede pasar por 200.
     Antes se registraba y se devolvía `ok: true`, así que en el panel de Cron
     Jobs de Vercel una ejecución que dejó la página en 404 se veía idéntica a
     una correcta — y eso es cómo se tarda una semana en enterarse. */
  const problemas = [
    ...falloRevalidacion.map((r) => `revalidación falló: ${r}`),
    ...(sitemapCalentado.ok
      ? []
      : [
          `el sitemap responde ${sitemapCalentado.status} y le faltan: ${
            sitemapCalentado.faltan.join(', ') || '(sin cuerpo)'
          }`,
        ]),
    ...calentadas
      .filter((c) => c.status !== 200)
      .map((c) => `la página de ${c.slug} responde ${c.status}`),
    ...enviados
      .filter((e) => e.resultado === 'error')
      .map((e) => `el correo de ${e.slug} falló`),
  ]

  return Response.json(
    {
      ok: problemas.length === 0,
      momento: new Date(ahora).toISOString(),
      revalidadas: rutas,
      sitemap: sitemapCalentado,
      enVentana: recientes.map((p) => p.slug),
      calentadas,
      omitidos: omitidos.length ? omitidos : undefined,
      correo: isBroadcastConfigured()
        ? enviados
        : 'sin configurar: falta RESEND_API_KEY, RESEND_AUDIENCE_ID o NEWSLETTER_FROM',
      problemas: problemas.length ? problemas : undefined,
      siguiente: siguiente
        ? { slug: siguiente.slug, fecha: siguiente.publishedAt }
        : 'la serie terminó',
    },
    { status: problemas.length ? 500 : 200 }
  )
}
