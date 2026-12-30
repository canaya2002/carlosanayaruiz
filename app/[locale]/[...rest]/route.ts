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
  libros: ['Libros', 'Books'],
  cursos: ['Cursos', 'Courses'],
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
  despachosContables: ['Despachos contables', 'Accounting firms'],
  diagnostico: ['Diagnóstico', 'Diagnostic'],
  salud: ['Salud', 'Healthcare'],
  privacidad: ['Aviso de privacidad', 'Privacy notice'],
  terminos: ['Términos', 'Terms'],
  prensa: ['Prensa y conferencias', 'Press and speaking'],
  manifiesto: ['Manifiesto', 'Manifesto'],
  glosario: ['Glosario', 'Glossary'],
  calculadoraExcel: ['Calculadora de Excel manual', 'Excel cost calculator'],
  cfdiExcel: ['CFDI a Excel', 'CFDI to Excel'],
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
    [about, en ? 'Founder' : 'Fundador'],
    [blog, nav.blog],
    [contact, nav.contact],
  ]
    .map(([href, label]) => `<a href="${esc(href)}">${esc(label)}</a>`)
    .join('\n')
  const voice = en ? 'The first version, at no cost.' : 'La primera versión, sin costo.'
  const guesses = suggest(rest, locale)
  const askedRaw = '/' + rest.join('/')
  const asked = askedRaw.length > 30 ? askedRaw.slice(0, 29) + '…' : askedRaw
  const rowsSrc = (guesses.length ? guesses : [
    { href: services, label: nav.services },
    { href: blog, label: nav.blog },
    { href: contact, label: nav.contact },
  ]).slice(0, 3)
  const sceneRows = rowsSrc
    .map((g, i) => `<li style="--i:${i}"><span class="dot"></span><b>${esc(g.label)}</b><small>${esc(g.href)}</small><em>${i === 0 ? (en ? 'Best match' : 'Sugerido') : (en ? 'Page' : 'Página')}</em></li>`)
    .join('')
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

  /* Ronda 10: 404 con la misma cabecera y el mismo acabado que el sitio. */
  body{background:radial-gradient(900px 520px at 85% -10%,rgb(99 102 241 / .16),transparent 60%),radial-gradient(700px 420px at -10% 110%,rgb(192 132 252 / .14),transparent 60%),var(--paper);font-family:Inter,ui-sans-serif,-apple-system,'Segoe UI',Roboto,Arial,sans-serif}
  .bar{position:sticky;top:0;z-index:20;background:rgb(244 241 235 / .82);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
  .brand{display:inline-flex;align-items:center;gap:.6rem}
  .brand img{width:36px;height:36px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 2px #fff,0 0 0 3px rgb(99 102 241 / .35)}
  .brand span{display:grid;line-height:1.1}
  .brand b{font-size:1rem;letter-spacing:-.02em}
  .brand small{font-size:.6rem;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
  .btn{background:linear-gradient(120deg,#4f46e5,#7c3aed)!important;color:#fff!important;border:0!important;border-radius:999px!important;box-shadow:0 12px 30px -12px rgb(79 70 229 / .7)}
  .btn.ghost{background:#fff!important;color:var(--ink)!important;box-shadow:0 0 0 1px var(--line)}
  .voice{font-family:inherit!important;font-style:normal!important;font-weight:750!important;letter-spacing:-.03em;background:linear-gradient(100deg,#2340b5,#7c3aed);-webkit-background-clip:text;background-clip:text;color:transparent!important}
  h1{letter-spacing:-.045em}
  .scene{position:relative;margin:0;padding:1.5rem 0 2.6rem;perspective:1400px}
  .win{position:relative;border-radius:22px;padding:0 0 1rem;color:#ecebff;background:linear-gradient(160deg,#1e1b4b,#0c0b1e);box-shadow:0 50px 90px -40px rgb(15 12 50 / .8),0 0 80px -30px rgb(124 58 237 / .6);transform:rotateY(-9deg) rotateX(5deg)}
  .win::after{content:"";position:absolute;inset:-1px;border-radius:inherit;padding:1px;pointer-events:none;background:conic-gradient(from var(--a,0deg),rgb(99 102 241 / .2),rgb(192 132 252 / .95),rgb(236 72 153 / .6),rgb(99 102 241 / .2));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
  @property --a{syntax:"<angle>";inherits:false;initial-value:0deg}
  .wbar{display:flex;align-items:center;gap:.45rem;padding:.8rem 1rem;border-bottom:1px solid rgb(255 255 255 / .08)}
  .wbar > i{width:9px;height:9px;border-radius:50%;background:rgb(255 255 255 / .18)}
  .mk svg{width:20px;height:20px;display:block;margin-left:.4rem}
  .wbar b{font-size:.85rem;font-weight:600;flex:1}
  .avs{display:flex}.avs img{width:22px;height:22px;border-radius:50%;margin-left:-6px;box-shadow:0 0 0 2px #1e1b4b;object-fit:cover}
  .q{display:flex;align-items:center;gap:.6rem;margin:1rem 1rem .4rem;padding:.7rem .85rem;border-radius:14px;background:rgb(255 255 255 / .06);box-shadow:inset 0 0 0 1px rgb(255 255 255 / .1)}
  .q svg{width:18px;height:18px;color:#a5b4fc;flex:none}
  .q code{flex:1;min-width:0;overflow-wrap:anywhere;font-size:.85rem;color:#fff}
  .q em{font-style:normal;font-size:.72rem;padding:.2rem .55rem;border-radius:99px;background:rgb(244 63 94 / .16);color:#fda4af;white-space:nowrap}
  .res{list-style:none;margin:.5rem 1rem 0;padding:0;display:grid;gap:.45rem}
  .res li{display:grid;grid-template-columns:auto 1fr auto;align-items:center;column-gap:.6rem;padding:.6rem .8rem;border-radius:12px;background:rgb(255 255 255 / .04)}
  .res li:first-child{background:linear-gradient(90deg,rgb(99 102 241 / .28),rgb(192 132 252 / .12));box-shadow:inset 0 0 0 1px rgb(165 180 252 / .35)}
  .res .dot{grid-row:1/3;width:10px;height:10px;border-radius:50%;background:linear-gradient(135deg,#818cf8,#c084fc);box-shadow:0 0 10px rgb(192 132 252 / .8)}
  .res b{font-size:.9rem;font-weight:600}
  .res small{grid-column:2;font-size:.72rem;color:rgb(236 235 255 / .6);overflow-wrap:anywhere}
  .res em{grid-row:1/3;grid-column:3;font-style:normal;font-size:.68rem;color:#86efac}
  .spark{display:flex;align-items:flex-end;gap:6px;height:56px;margin:1rem 1rem 0}
  .spark i{flex:1;height:var(--h);border-radius:6px 6px 3px 3px;background:linear-gradient(180deg,#a78bfa,#4f46e5);opacity:.85}
  .toast{position:absolute;left:-1rem;bottom:.6rem;display:flex;align-items:center;gap:.6rem;padding:.5rem .7rem .5rem .5rem;border-radius:16px;color:#fff;background:rgb(17 16 40 / .94);box-shadow:0 24px 50px -20px rgb(0 0 0 / .7),inset 0 0 0 1px rgb(255 255 255 / .1)}
  .toast img{width:30px;height:30px;border-radius:50%;object-fit:cover}
  .toast span{display:grid;line-height:1.2}.toast b{font-size:.82rem;white-space:nowrap}.toast small{font-size:.7rem;color:rgb(255 255 255 / .6)}
  .toast i{width:18px;height:18px;border-radius:50%;background:#22c55e}
  .scene img{aspect-ratio:auto}
  .scene figcaption{position:absolute;right:0;bottom:0;margin:0;font-family:inherit;font-style:normal;font-size:.75rem}
  .svc a{border-radius:14px;padding-inline:.9rem;transition:background .3s,box-shadow .3s}
  .svc a:hover{background:#fff;box-shadow:0 20px 40px -26px rgb(49 46 129 / .45)}
  .guess{border-left:0;border-radius:18px;background:#fff;box-shadow:0 0 0 1px var(--line),0 24px 50px -34px rgb(49 46 129 / .45)}
  @media(prefers-reduced-motion:no-preference){
    .win::after{animation:spin 7s linear infinite}
    .win{animation:bob 9s ease-in-out infinite}
    .toast{animation:tl 8s cubic-bezier(.2,.8,.2,1) 1s infinite both}
    .res li{animation:rin .7s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(.4s + var(--i) * .18s)}
  }
  @keyframes spin{to{--a:360deg}}
  @keyframes bob{0%,100%{translate:0 0}50%{translate:0 -10px}}
  @keyframes tl{0%{opacity:0;transform:translateY(16px)}8%,64%{opacity:1;transform:none}74%,100%{opacity:0;transform:translateY(-8px)}}
  @keyframes rin{from{opacity:0;transform:translateX(14px)}}
  @media(max-width:520px){.win{transform:none}.toast{left:.5rem}}
  @media(max-width:430px){.menu-label{display:none}.menu summary{padding:0 .75rem}.bar{gap:.5rem}}
</style>
</head>
<body>
<header class="bar">
<a class="brand" href="${esc(home)}"><img src="/carlos-anaya-ruiz-avatar-192.webp" width="36" height="36" alt=""><span><b>Carlos Anaya Ruiz</b><small>${en ? 'Software consultancy' : 'Consultora de software'}</small></span></a>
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
<figure class="scene" aria-hidden="true">
<div class="win">
<div class="wbar"><i></i><i></i><i></i><span class="mk"><svg viewBox="0 0 24 24"><rect width="24" height="24" rx="7" fill="#14132b"/><path d="M6 18 11 6h2l-4.5 12z" fill="#ff8a4c"/><path d="M13 6h2l3 12h-2.2z" fill="#c084fc"/><circle cx="18.5" cy="6" r="1.8" fill="#e5488a"/></svg></span><b>${en ? 'Search · Operación B2B' : 'Buscador · Operación B2B'}</b><span class="avs"><img src="/acme/ana.webp" alt=""><img src="/acme/diego.webp" alt=""><img src="/acme/valeria.webp" alt=""></span></div>
<div class="q"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="m16 16 4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><code>${esc(asked)}</code><em>${en ? '0 results' : '0 resultados'}</em></div>
<ul class="res">${sceneRows}</ul>
<div class="spark"><i style="--h:38%"></i><i style="--h:56%"></i><i style="--h:47%"></i><i style="--h:72%"></i><i style="--h:64%"></i><i style="--h:88%"></i><i style="--h:100%"></i></div>
</div>
<div class="toast"><img src="/acme/ana.webp" alt=""><span><b>${en ? 'Link reported' : 'Enlace reportado'}</b><small>Distribuidora del Bajío · ${en ? 'example' : 'ejemplo'}</small></span><i></i></div>
<figcaption>${en ? 'Example interface · Distribuidora del Bajío' : 'Interfaz de ejemplo · Distribuidora del Bajío'}</figcaption>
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
