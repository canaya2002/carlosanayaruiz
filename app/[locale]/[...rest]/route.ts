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

  const agenda = `/${locale}${ROUTES.agenda[locale]}`
  const cases = `/${locale}${ROUTES.casos[locale]}`
  const about = `/${locale}${ROUTES.sobreMi[locale]}`
  const wa = 'https://wa.me/525569201203'
  const voice = en ? 'The first version, at no cost.' : 'La primera versión, sin costo.'
  const photo = (w: number) => `/_next/image?url=%2Fphotos%2Fcierre-escritorio.jpg&w=${w}&q=75`

  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<meta name="theme-color" content="#f4f1eb" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(copy.lead)}" />
<link rel="icon" href="/icon.svg" type="image/svg+xml" />
<style>
  :root{--paper:#f4f1eb;--ink:#16140f;--muted:#5a554c;--line:#ddd6ca;--accent:#2340b5}
  *{box-sizing:border-box}
  body{margin:0;background:var(--paper);color:var(--ink);font-family:ui-sans-serif,-apple-system,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;-webkit-font-smoothing:antialiased}
  a{color:inherit}
  a:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
  .bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.75rem 1.5rem;padding:1rem clamp(1rem,4vw,2.5rem);border-bottom:1px solid var(--line)}
  .brand{font-weight:700;letter-spacing:-.02em;text-decoration:none;font-size:1.05rem}
  .bar nav{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem 1.25rem;font-size:.92rem}
  .bar nav a{text-decoration:none;color:var(--muted)}
  .bar nav a:hover{color:var(--ink)}
  .btn{display:inline-flex;align-items:center;gap:.5rem;min-height:2.75rem;padding:.7rem 1.1rem;border-radius:.375rem;background:var(--ink);color:var(--paper)!important;text-decoration:none;font-weight:600;border:1px solid var(--ink)}
  .btn:hover{background:var(--accent);border-color:var(--accent)}
  .btn.ghost{background:transparent;color:var(--ink)!important;border-color:var(--line)}
  .btn.ghost:hover{border-color:var(--ink);background:transparent}
  main{display:grid;gap:2.5rem;max-width:76rem;margin:0 auto;padding:clamp(2.5rem,7vw,6rem) clamp(1rem,4vw,2.5rem) 5rem}
  @media(min-width:860px){main{grid-template-columns:1.05fr .95fr;align-items:center}}
  .kicker{display:flex;align-items:center;gap:.6rem;margin:0;color:var(--muted);font-size:.75rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase}
  .kicker::before{content:"";width:1.75rem;height:1px;background:currentColor}
  h1{font-size:clamp(2.6rem,1.4rem + 5vw,5.2rem);line-height:.95;letter-spacing:-.05em;font-weight:700;margin:1.1rem 0 0;max-width:12ch}
  .voice{margin:.6rem 0 0;font-family:'Instrument Serif',Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;font-size:clamp(1.8rem,1.1rem + 2.6vw,3rem);line-height:1;letter-spacing:-.02em;color:var(--accent)}
  .lead{max-width:38rem;margin:1.5rem 0 0;font-size:1.1rem;line-height:1.55;color:var(--muted)}
  .actions{display:flex;flex-wrap:wrap;gap:.75rem;margin:2rem 0 0}
  .more{display:flex;flex-wrap:wrap;gap:.5rem 1.5rem;margin:2rem 0 0;padding:1.1rem 0 0;border-top:1px solid var(--line);font-size:.95rem}
  .more a{text-underline-offset:.25em}
  figure{margin:0}
  figure img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:cover;border-radius:.375rem;background:#2e2a23}
  figcaption{margin-top:.6rem;font-family:'Instrument Serif',Georgia,serif;font-style:italic;color:var(--muted);font-size:.95rem}
  footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.5rem 1.5rem;padding:1.4rem clamp(1rem,4vw,2.5rem);border-top:1px solid var(--line);color:var(--muted);font-size:.85rem}
</style>
</head>
<body>
<header class="bar">
<a class="brand" href="${esc(home)}">Carlos Anaya Ruiz</a>
<nav aria-label="${en ? 'Main' : 'Principal'}">
<a href="${esc(services)}">${esc(nav.services)}</a>
<a href="${esc(cases)}">${en ? 'Cases' : 'Casos'}</a>
<a href="${esc(about)}">${en ? 'About' : 'Sobre mí'}</a>
<a href="${esc(blog)}">${esc(nav.blog)}</a>
<a href="${esc(contact)}">${esc(nav.contact)}</a>
<a class="btn" href="${esc(agenda)}">${en ? 'Book 15 minutes' : 'Agenda 15 minutos'} <span aria-hidden="true">→</span></a>
</nav>
</header>
<main id="main-content">
<div>
<p class="kicker">${esc(copy.title)}</p>
<h1>${esc(copy.heading)}</h1>
<p class="voice">${esc(voice)}</p>
<p class="lead">${esc(copy.lead)}</p>
<p class="actions">
<a class="btn" href="${esc(primaryHref)}">${esc(primaryLabel)} <span aria-hidden="true">→</span></a>
<a class="btn ghost" href="${esc(secondaryHref)}">${esc(secondaryLabel)}</a>
<a class="btn ghost" href="${wa}" rel="noopener">WhatsApp</a>
</p>
<nav class="more" aria-label="${en ? 'Other pages' : 'Otras páginas'}">
<a href="${esc(services)}">${esc(nav.services)}</a>
${extra}
<a href="mailto:${esc(NAP.email)}">${en ? 'report the broken link' : 'reportar el enlace roto'}</a>
</nav>
</div>
<figure>
<img src="${photo(1080)}" srcset="${photo(640)} 640w, ${photo(1080)} 1080w" sizes="(min-width: 860px) 36rem, 92vw" width="1080" height="720" alt="" decoding="async" />
<figcaption>${en ? 'Illustrative photo' : 'Foto ilustrativa'}</figcaption>
</figure>
</main>
<footer>
<a href="${esc(home)}">Carlos Anaya Ruiz</a>
<span>${en ? 'Freelance software developer' : 'Desarrollador de software freelance'}</span>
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
