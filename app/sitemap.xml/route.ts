import { buildSitemapEntries, renderSitemapXml } from '@/lib/sitemap'

/**
 * ════════════════════════════════════════════════════════════════
 * /sitemap.xml — route handler, no metadata route
 *
 * `app/sitemap.ts` con `export const revalidate = 1800` se emitía en Next
 * 16.4 como archivo estático (vercel/next.js#99055): el adaptador ignora
 * `revalidate` y `revalidatePath('/sitemap.xml')` no regenera nada. En
 * producción el XML se quedó en el build del 3/11, sin los artículos que
 * ya respondían 200 y ya estaban en `/feed.xml`.
 *
 * El feed sí se actualiza porque es un route handler. Este archivo es el
 * mismo patrón: `revalidate` gobierna la caché y `revalidatePath` del cron
 * la purga. Las reglas de las entradas no cambian; viven en `lib/sitemap.ts`.
 *
 * 15-dic-2026: aun como route handler con `revalidate = 1800`, Next 16.4
 * lo emitió ESTÁTICO (cabecera `public, max-age=0, must-revalidate`, age
 * desde el build): el artículo de las 14:00 UTC seguía fuera a las 20:30 y
 * el cron lo registró como error. Ahora es dinámico y la caché la lleva el
 * CDN con `s-maxage`: 15 min en el peor caso, sin depender de un deploy.
 * ════════════════════════════════════════════════════════════════
 */
export const dynamic = 'force-dynamic'

export function GET() {
  const body = renderSitemapXml(buildSitemapEntries())
  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      /* `s-maxage` lo respeta el CDN de Vercel; el navegador siempre revalida. */
      'Cache-Control': 'public, max-age=0, s-maxage=900, stale-while-revalidate=86400',
    },
  })
}
