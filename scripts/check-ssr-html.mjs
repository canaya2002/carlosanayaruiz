#!/usr/bin/env node
/**
 * El HTML servido de cada URL del sitemap no puede traer contadores negativos
 * ni las figuras prohibidas. Corre contra `next start`.
 */
const base = process.argv[2] || 'http://127.0.0.1:3199'

const NEGATIVE = [
  /-\d[\d,.]*\s*(proyectos|projects|empresas|companies)/i,
  /USD\s*-\s*\d/i,
  /-\d[\d,.]*\s*K\b/,
]

const BANNED = [
  /iaguardcademy\.com/i,
  /\bMesivia\b/,
  /\bObsivia\b/,
  /\bBlacknel\b/,
  /117 expedientes/,
  /117 files/,
  /500 docs/,
  /51\s?%\s*(menos|less|reducción|reduction)/i,
  /44\s?%\s*(menos|less|mejora|efficiency|eficiencia)/i,
  /tráfico orgánico subió 51/i,
  /organic traffic rose 51/i,
  /más del 40\s?%/,
  /Smartlead/i,
  /Zapmail/i,
  /MillionVerifier/i,
]

async function urlsFromSitemap() {
  const xml = await fetch(`${base}/sitemap.xml`).then((r) => {
    if (!r.ok) throw new Error(`sitemap ${r.status}`)
    return r.text()
  })
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace('https://www.carlosanayaruiz.com', base).replace('https://carlosanayaruiz.com', base))
}

const urls = await urlsFromSitemap()
if (urls.length < 10) {
  console.error(`sitemap corto: ${urls.length} URLs`)
  process.exit(1)
}

let failed = 0
for (const url of urls) {
  const res = await fetch(url, { redirect: 'follow' })
  const html = await res.text()
  if (!res.ok) {
    console.error(`${res.status} ${url}`)
    failed++
    continue
  }
  for (const pattern of NEGATIVE) {
    if (pattern.test(html)) {
      console.error(`contador negativo ${pattern} en ${url}`)
      failed++
    }
  }
  for (const pattern of BANNED) {
    if (pattern.test(html)) {
      console.error(`texto prohibido ${pattern} en ${url}`)
      failed++
    }
  }
}

if (failed) {
  console.error(`${failed} hallazgos en ${urls.length} URLs`)
  process.exit(1)
}
console.log(`SSR OK: ${urls.length} URLs, 0 contadores negativos, 0 figuras prohibidas`)
