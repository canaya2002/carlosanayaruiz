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

/**
 * «¿Buscabas…?» calculado EN EL SERVIDOR con la ruta pedida: similitud de
 * bigramas (Dice) contra los slugs de las secciones, en los DOS idiomas
 * (alguien que escribe /es/contact busca /es/contacto) pero enlazando
 * siempre al idioma de la URL. Sin JS y sin índice que mantener.
 */
const LABELS: Partial<Record<keyof typeof ROUTES, [string, string]>> = {
  services: ['Servicios', 'Services'],
  seoTecnico: ['SEO técnico', 'Technical SEO'],
  desarrolloWeb: ['Desarrollo web', 'Web development'],
  automatizacionIa: ['Automatización con IA', 'AI automation'],
  dashboards: ['Dashboards', 'Dashboards'],
  sobreMi: ['Fundador', 'Founder'],
  contacto: ['Contacto', 'Contact'],
  agenda: ['Agenda 15 minutos', 'Book 15 minutes'],
  libros: ['Recursos', 'Resources'],
  casos: ['Casos', 'Cases'],
  proyectos: ['Proyectos', 'Projects'],
  premios: ['Premios', 'Awards'],
  certificaciones: ['Certificaciones', 'Certifications'],
  cv: ['CV', 'CV'],
  blog: ['Blog', 'Blog'],
  precios: ['Precios', 'Pricing'],
  industrias: ['Industrias', 'Industries'],
  distribuidores: ['Distribuidores', 'Distributors'],
  construccion: ['Construcción', 'Construction'],
  manufactura: ['Manufactura', 'Manufacturing'],
  logistica: ['Logística', 'Logistics'],
  serviciosProfesionales: ['Servicios profesionales', 'Professional services'],
  salud: ['Salud', 'Healthcare'],
  privacidad: ['Aviso de privacidad', 'Privacy notice'],
  terminos: ['Términos', 'Terms'],
}

function bigrams(s: string): string[] {
  const t = ` ${s} `
  const out: string[] = []
  for (let i = 0; i < t.length - 1; i++) out.push(t.slice(i, i + 2))
  return out
}

function dice(a: string, b: string): number {
  if (!a || !b) return 0
  const A = bigrams(a)
  const B = bigrams(b)
  const pool = new Map<string, number>()
  for (const g of B) pool.set(g, (pool.get(g) ?? 0) + 1)
  let hit = 0
  for (const g of A) {
    const n = pool.get(g) ?? 0
    if (n > 0) {
      hit++
      pool.set(g, n - 1)
    }
  }
  return (2 * hit) / (A.length + B.length)
}

function clean(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

function suggest(rest: string[], locale: Locale): { href: string; label: string }[] {
  const asked = clean(rest.join(' ').slice(0, 120))
  if (!asked) return []
  const scored: { key: keyof typeof ROUTES; score: number }[] = []
  for (const key of Object.keys(LABELS) as (keyof typeof ROUTES)[]) {
    const r = ROUTES[key]
    const label = LABELS[key]!
    const score = Math.max(
      dice(asked, clean(r.es)),
      dice(asked, clean(r.en)),
      dice(asked, clean(label[0])),
      dice(asked, clean(label[1]))
    )
    scored.push({ key, score })
  }
  return scored
    .filter((x) => x.score >= 0.34)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ key }) => ({
      href: `/${locale}${ROUTES[key][locale]}`,
      label: LABELS[key]![locale === 'en' ? 1 : 0],
    }))
}

function page(locale: Locale, rest: string[] = []): string {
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
  const agendaLabel = en ? 'Book 15 minutes' : 'Agenda 15 minutos'
  const other = en ? '/es' : '/en'
  const otherLang = en ? 'es' : 'en'
  const otherLabel = en ? 'ES' : 'EN'
  const otherName = en ? 'Español' : 'English'
  const links = [
    [services, nav.services],
    [cases, en ? 'Cases' : 'Casos'],
    [about, en ? 'About' : 'Sobre mí'],
    [blog, nav.blog],
    [contact, nav.contact],
  ]
    .map(([href, label]) => `<a href="${esc(href)}">${esc(label)}</a>`)
    .join('\n')
  const voice = en ? 'The first version, at no cost.' : 'La primera versión, sin costo.'
  const guesses = suggest(rest, locale)
  const guessHtml = guesses.length
    ? `<section class="guess" aria-labelledby="guess-t">
<h2 id="guess-t">${en ? 'Were you looking for…' : '¿Buscabas…?'}</h2>
<ul>${guesses
        .map((g) => `<li><a href="${esc(g.href)}">${esc(g.label)} <span aria-hidden="true">→</span></a></li>`)
        .join('')}</ul>
</section>`
    : ''
  const svc: [keyof typeof ROUTES, string, string][] = [
    ['desarrolloWeb', 'Portales y sistemas a la medida', 'Portals and custom systems'],
    ['automatizacionIa', 'Flujos, integraciones e IA', 'Workflows, integrations and AI'],
    ['dashboards', 'Las cifras del negocio en una pantalla', 'Business figures on one screen'],
    ['seoTecnico', 'Que Google encuentre lo que vendes', 'Get found on Google'],
  ]
  const servicesHtml = `<section class="svc" aria-labelledby="svc-t">
<h2 id="svc-t">${en ? 'Or go straight to a service' : 'O ve directo a un servicio'}</h2>
<ul>${svc
    .map(
      ([key, es, enLabel]) =>
        `<li><a href="/${locale}${ROUTES[key][locale]}"><strong>${esc(LABELS[key]![en ? 1 : 0])}</strong><span>${esc(en ? enLabel : es)}</span><i aria-hidden="true">→</i></a></li>`
    )
    .join('')}</ul>
</section>`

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
  .bar{position:relative;display:flex;flex-wrap:nowrap;align-items:center;justify-content:space-between;gap:1rem;padding:.75rem clamp(1rem,4vw,2.5rem);border-bottom:1px solid var(--line);min-height:4rem}
  .brand{font-weight:700;letter-spacing:-.02em;text-decoration:none;font-size:1.05rem;white-space:nowrap}
  .wide{display:flex;align-items:center;gap:.4rem 1.25rem;font-size:.92rem;white-space:nowrap}
  .wide a:not(.btn){text-decoration:none;color:var(--muted)}
  .wide a:not(.btn):hover{color:var(--ink)}
  .compact{display:none;align-items:center;gap:.25rem}
  .lang{display:inline-flex;align-items:center;justify-content:center;min-width:2.75rem;min-height:2.75rem;font-size:.82rem;font-weight:600;letter-spacing:.08em;text-decoration:none;color:var(--muted)}
  .menu summary{display:inline-flex;align-items:center;gap:.55rem;min-height:2.75rem;padding:0 .9rem;border:1px solid var(--line);border-radius:.375rem;cursor:pointer;list-style:none;font-size:.9rem;font-weight:600}
  .menu summary::-webkit-details-marker{display:none}
  .menu summary:focus-visible{outline:2px solid var(--accent);outline-offset:3px}
  .bars{position:relative;width:1.1rem;height:1px;background:currentColor}
  .bars::before,.bars::after{content:"";position:absolute;left:0;width:100%;height:1px;background:currentColor}
  .bars::before{top:-5px}.bars::after{top:5px}
  .menu[open] .bars{background:transparent}
  .menu[open] .bars::before{top:0;transform:rotate(45deg)}
  .menu[open] .bars::after{top:0;transform:rotate(-45deg)}
  .sheet{position:absolute;left:0;right:0;top:100%;z-index:10;display:grid;padding:.5rem clamp(1rem,4vw,2.5rem) 1.25rem;background:var(--paper);border-bottom:1px solid var(--line);box-shadow:0 18px 30px -24px rgb(22 20 15 / .45)}
  .sheet > a:not(.btn){display:flex;align-items:center;min-height:3rem;border-bottom:1px solid var(--line);text-decoration:none;font-size:1.15rem;font-weight:600;letter-spacing:-.01em}
  .promo{margin:1rem 0;display:grid;gap:.75rem}
  .promo p{margin:0;color:var(--muted);line-height:1.5}
  .promo strong{color:var(--ink)}
  .sheet .btn{justify-content:center}
  @media(max-width:899.98px){.wide{display:none}.compact{display:flex}}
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
  .guess,.svc{grid-column:1/-1}
  .guess{padding:1.25rem 1.25rem 1rem;border-left:3px solid var(--accent);background:#ece7dd;border-radius:.25rem}
  .guess h2,.svc h2{margin:0;font-size:.78rem;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
  .guess ul{display:flex;flex-wrap:wrap;gap:.5rem 1.5rem;margin:.6rem 0 0;padding:0;list-style:none}
  .guess a{display:inline-flex;align-items:center;gap:.4rem;min-height:2.75rem;font-size:1.25rem;font-weight:650;letter-spacing:-.02em;text-underline-offset:.25em}
  .svc ul{display:grid;gap:0;margin:.9rem 0 0;padding:0;list-style:none;border-top:1px solid var(--line)}
  @media(min-width:700px){.svc ul{grid-template-columns:1fr 1fr;column-gap:2.5rem}}
  .svc a{display:grid;grid-template-columns:1fr auto;align-items:center;gap:.15rem 1rem;min-height:4.5rem;padding:.9rem 0;border-bottom:1px solid var(--line);text-decoration:none}
  .svc strong{font-size:1.15rem;letter-spacing:-.02em}
  .svc span{grid-column:1;color:var(--muted);font-size:.95rem}
  .svc i{grid-row:1/3;grid-column:2;font-style:normal;transition:transform .25s}
  .svc a:hover strong{text-decoration:underline;text-underline-offset:.25em}
  .svc a:hover i{transform:translateX(4px)}
  @media(prefers-reduced-motion:reduce){.svc i{transition:none}}
  footer{display:flex;flex-wrap:wrap;justify-content:space-between;gap:.5rem 1.5rem;padding:1.4rem clamp(1rem,4vw,2.5rem);border-top:1px solid var(--line);color:var(--muted);font-size:.85rem}
</style>
</head>
<body>
<header class="bar">
<a class="brand" href="${esc(home)}">Carlos Anaya Ruiz</a>
<nav class="wide" aria-label="${en ? 'Main' : 'Principal'}">
${links}
<a href="${esc(other)}" hreflang="${otherLang}" lang="${otherLang}">${otherLabel}</a>
<a class="btn" href="${esc(agenda)}">${agendaLabel} <span aria-hidden="true">→</span></a>
</nav>
<div class="compact">
<a class="lang" href="${esc(other)}" hreflang="${otherLang}" lang="${otherLang}" aria-label="${otherLabel} · ${otherName}">${otherLabel}</a>
<details class="menu">
<summary aria-label="${en ? 'Menu' : 'Menú'}"><span class="bars" aria-hidden="true"></span><span class="menu-label">${en ? 'Menu' : 'Menú'}</span></summary>
<nav class="sheet" aria-label="${en ? 'Main' : 'Principal'}">
${links}
<div class="promo">
<p><strong>${en ? 'Free first version' : 'Primera versión sin costo'}</strong> ${en ? 'in 5 business days, built on your real process. Closed price only if you like it.' : 'en 5 días hábiles, sobre tu proceso real. Precio cerrado solo si te gusta.'}</p>
<a class="btn ghost" href="${wa}" rel="noopener">WhatsApp <span aria-hidden="true">→</span></a>
</div>
<a class="btn" href="${esc(agenda)}">${agendaLabel} <span aria-hidden="true">→</span></a>
</nav>
</details>
</div>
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
<svg viewBox="0 0 540 360" width="1080" height="720" aria-hidden="true" style="width:100%;height:auto;display:block;border-radius:22px;background:linear-gradient(140deg,#eef0ff,#f7f2ff)"><rect x="30" y="30" width="480" height="300" rx="18" fill="#fff" stroke="#e3e4f3"/><circle cx="54" cy="52" r="5" fill="#ff8a8a"/><circle cx="70" cy="52" r="5" fill="#ffd27a"/><circle cx="86" cy="52" r="5" fill="#7ad99a"/><rect x="110" y="45" width="220" height="14" rx="7" fill="#f0f1fa"/><rect x="54" y="86" width="140" height="70" rx="12" fill="#f4f3ff"/><text x="70" y="114" font-family="Inter,system-ui,sans-serif" font-size="13" fill="#6b6b85">404</text><text x="70" y="140" font-family="Inter,system-ui,sans-serif" font-size="20" font-weight="700" fill="#4338ca">/?</text><rect x="210" y="86" width="276" height="70" rx="12" fill="#f8f8fc"/><path d="M226 140 L262 124 L298 130 L334 108 L370 116 L406 98 L442 104 L470 94" fill="none" stroke="#5b5bf0" stroke-width="3" stroke-linecap="round"/><g fill="#5b5bf0"><rect x="54" y="250" width="34" height="56" rx="6" opacity=".35"/><rect x="98" y="226" width="34" height="80" rx="6" opacity=".5"/><rect x="142" y="238" width="34" height="68" rx="6" opacity=".65"/><rect x="186" y="206" width="34" height="100" rx="6" opacity=".8"/><rect x="230" y="190" width="34" height="116" rx="6"/></g><rect x="290" y="176" width="196" height="24" rx="12" fill="#eef0ff"/><rect x="290" y="212" width="160" height="24" rx="12" fill="#f4f3ff"/><rect x="290" y="248" width="180" height="24" rx="12" fill="#eef0ff"/><rect x="290" y="284" width="120" height="24" rx="12" fill="#4338ca"/></svg>
<figcaption>${en ? 'Example interface' : 'Interfaz de ejemplo'}</figcaption>
</figure>
${guessHtml}
${servicesHtml}
</main>
<footer>
<a href="${esc(home)}">Carlos Anaya Ruiz</a>
<span>${en ? 'Software consultancy' : 'Consultora de software'}</span>
</footer>
</body>
</html>
`
}

async function respond(ctx: Ctx) {
  const { locale, rest } = await ctx.params
  const lang: Locale = locale === 'en' ? 'en' : 'es'
  return new NextResponse(page(lang, rest ?? []), {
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
