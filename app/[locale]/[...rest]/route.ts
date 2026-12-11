import { NextResponse } from 'next/server'
import { ROUTES } from '@/lib/constants'
import { NAP } from '@/lib/constants'
import { isRevisionOpen } from '@/data/revision-ficha'
import messagesEs from '@/messages/es.json'
import messagesEn from '@/messages/en.json'
import type { Locale } from '@/data/types'

/**
 * 404 de una URL bajo /es o /en que no es ninguna página.
 *
 * No es un `page.tsx` que llame a `notFound()`: en Next 16.4 ese throw
 * responde con `<html id="__next_error__">` y el cuerpo vacío. Y no vive en
 * `app/not-found.tsx`, porque leer `headers()` ahí vuelve dinámicas las
 * páginas que sí existen.
 *
 * Este handler solo corre para lo que no casó. El locale sale de `params`,
 * no de una cabecera. El resto del sitio sigue estático o en ISR.
 */

type Ctx = { params: Promise<{ locale: string; rest: string[] }> }

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function page(locale: Locale): string {
  const en = locale === 'en'
  const copy = en ? messagesEn.notFound : messagesEs.notFound
  const nav = en ? messagesEn.nav : messagesEs.nav
  const review = !en && isRevisionOpen()
  const home = `/${locale}`
  const contact = `/${locale}${ROUTES.contacto[locale]}`
  const services = `/${locale}${ROUTES.services[locale]}`
  const blog = `/${locale}${ROUTES.blog[locale]}`
  const revision = `/${locale}${ROUTES.revisionFicha[locale]}`
  const primaryHref = en ? home : review ? revision : home
  const primaryLabel = en
    ? 'Go to homepage'
    : review
      ? 'Pide tu revisión gratis'
      : 'Ir al inicio'
  const secondaryHref = en ? contact : review ? home : contact
  const secondaryLabel = en ? nav.contact : review ? 'Ir al inicio' : nav.contact
  const title = en
    ? '404 — Page not found | Carlos Anaya Ruiz'
    : '404 — Página no encontrada | Carlos Anaya Ruiz'
  const extra = en
    ? ''
    : review
      ? `<a href="${esc(contact)}">${esc(nav.contact)}</a>`
      : `<a href="${esc(blog)}">${esc(nav.blog)}</a>`

  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(copy.lead)}" />
<style>
  body{margin:0;background:#f6f5f2;color:#0b0b14;font-family:system-ui,sans-serif}
  a{color:#0b0b14}
  header,footer{padding:1.1rem 1.4rem}
  header a{font-weight:700;text-decoration:none}
  main{display:grid;gap:1.5rem;max-width:68rem;margin:0 auto;padding:2.5rem 1.4rem 4rem}
  @media(min-width:800px){main{grid-template-columns:1.1fr .9fr;align-items:center}}
  h1{font-size:clamp(2.4rem,6vw,4.2rem);line-height:.98;letter-spacing:-.04em;margin:.4rem 0 0}
  p{max-width:38rem;line-height:1.5;color:#3f3d48}
  .actions a{display:inline-block;margin:.4rem 1rem .4rem 0;padding:.7rem 1rem;border-radius:999px;background:#4f46e5;color:#fff;text-decoration:none;font-weight:650}
  .actions a.ghost{background:#fff;color:#0b0b14;border:1px solid #e7e5e0}
  nav{display:flex;flex-wrap:wrap;gap:.8rem 1.2rem}
  .win{overflow:hidden;border:1px solid #e7e5e0;border-radius:1rem;background:#fff;box-shadow:0 18px 40px rgb(11 11 20 / .08)}
  .win header{display:flex;gap:.35rem;padding:.7rem .8rem;border-bottom:1px solid #eeeae4}
  .win i{width:.45rem;height:.45rem;border-radius:99px;background:#ddd8d0}
  .bars{display:flex;align-items:end;gap:.4rem;height:8rem;padding:1rem}
  .bars b{flex:1;border-radius:.3rem .3rem .1rem .1rem;background:linear-gradient(#7c3aed,#4f46e5)}
  footer{border-top:1px solid #e7e5e0}
</style>
</head>
<body>
<header>
<a href="${esc(home)}">Carlos Anaya Ruiz</a>
</header>
<main id="main-content">
<div>
<p>${esc(copy.title)}</p>
<h1>${esc(copy.heading)}</h1>
<p>${esc(copy.lead)}</p>
<p class="actions">
<a href="${esc(primaryHref)}">${esc(primaryLabel)}</a>
<a class="ghost" href="${esc(secondaryHref)}">${esc(secondaryLabel)}</a>
</p>
<nav aria-label="${en ? 'Other pages' : 'Otras páginas'}">
<a href="${esc(services)}">${esc(nav.services)}</a>
${extra}
<a href="mailto:${esc(NAP.email)}">${en ? 'report the broken link' : 'reportar el enlace roto'}</a>
</nav>
</div>
<div class="win" aria-hidden="true">
<header><i></i><i></i><i></i></header>
<div class="bars"><b style="height:42%"></b><b style="height:68%"></b><b style="height:50%"></b><b style="height:86%"></b><b style="height:74%"></b></div>
</div>
</main>
<footer>
<a href="${esc(home)}">Carlos Anaya Ruiz</a>
</footer>
</body>
</html>
`
}

async function respond(ctx: Ctx) {
  const { locale } = await ctx.params
  const lang: Locale = locale === 'en' ? 'en' : 'es'
  return new NextResponse(page(lang), {
    status: 404,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=3600',
    },
  })
}

export function GET(_request: Request, ctx: Ctx) {
  return respond(ctx)
}

export function HEAD(_request: Request, ctx: Ctx) {
  return respond(ctx)
}
