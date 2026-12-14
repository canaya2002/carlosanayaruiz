/**
 * Auditoría visual estricta de TODAS las rutas del sitemap, en 5 anchos.
 *
 *   node scripts/premium-audit.mjs [base=http://localhost:3417] [outDir] [--only=/es,/en] [--widths=1440,390]
 *
 * Por ruta y ancho: scroll completo por pasos, captura de página completa,
 * errores de consola/página, peticiones fallidas (sin analítica de terceros),
 * desborde horizontal con culpables, texto atascado invisible, imágenes
 * pixeladas (píxeles reales del archivo vs. ancho pintado × DPR), iconos
 * descentrados en botones/enlaces, carrusel (2+ vueltas), axe-core
 * serio/crítico y solape de la barra fija móvil. Escribe JSON + Markdown.
 */
import { chromium } from 'playwright'
import AxeBuilder from '@axe-core/playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const args = process.argv.slice(2)
const flag = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1]
const positional = args.filter((a) => !a.startsWith('--'))
const BASE = (positional[0] || 'http://localhost:3417').replace(/\/$/, '')
const OUT = positional[1] || '/workspace/claude-redesign/shots/premium-v3'
const SHOTS = path.join(OUT, 'audit')
const VIEWPORTS = [
  { w: 1440, h: 900, dpr: 2 },
  { w: 1024, h: 768, dpr: 1 },
  { w: 768, h: 1024, dpr: 1 },
  { w: 390, h: 844, dpr: 2 },
  { w: 360, h: 740, dpr: 1 },
].filter((v) => !flag('widths') || flag('widths').split(',').map(Number).includes(v.w))
const CONCURRENCY = Number(flag('jobs') || 6)
const THIRD_PARTY = /analytics\.google\.com|google-analytics|googletagmanager|doubleclick|vercel-insights|_vercel\/(insights|speed)|cal\.com|vitals\.vercel|va\.vercel/i

await mkdir(SHOTS, { recursive: true })

async function routes() {
  if (flag('only')) return flag('only').split(',')
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text()
  const all = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  if (flag('all')) return all
  // Plantillas repetidas (artículos, fichas de proyecto, casos): con dos muestras
  // por plantilla basta; el resto de las rutas va completo.
  const seen = {}
  return all.filter((r) => {
    const m = r.match(/^\/(es|en)\/(blog|proyectos|projects|casos|cases)\/[^/]+/)
    if (!m) return true
    const k = m[1] + m[2]
    seen[k] = (seen[k] || 0) + 1
    return seen[k] <= 2
  })
}
const TEMPLATE = /^\/(es|en)\/(blog|proyectos|projects|casos|cases)\/[^/]+/

const slug = (route) => (route === '/' ? 'root' : route.replace(/^\//, '').replace(/[^a-z0-9]+/gi, '_'))

async function auditOne(browser, route, vp) {
  const context = await browser.newContext({
    viewport: { width: vp.w, height: vp.h },
    deviceScaleFactor: vp.dpr,
  })
  // `next start` es HTTP: la CSP pide subir a HTTPS y WebKit/Chromium lo intentan.
  await context.route('**/*', async (r) => {
    // Nunca mandar hits de auditoría a la propiedad real de GA4/GTM.
    if (THIRD_PARTY.test(r.request().url())) return r.abort()
    if (r.request().resourceType() !== 'document') return r.continue()
    let res
    for (let i = 0; i < 3 && !res; i++) {
      try { res = await r.fetch() } catch { await new Promise((ok) => setTimeout(ok, 800)) }
    }
    if (!res) return r.continue().catch(() => {})
    const headers = { ...res.headers() }
    if (headers['content-security-policy'])
      headers['content-security-policy'] = headers['content-security-policy'].replace(/;?\s*upgrade-insecure-requests/g, '')
    return r.fulfill({ response: res, headers }).catch(() => {})
  })
  const page = await context.newPage()
  const issues = { console: [], pageErrors: [], failed: [] }
  page.on('console', (m) => {
    if (m.type() === 'error' && !THIRD_PARTY.test(m.text()) && !THIRD_PARTY.test(m.location()?.url || ''))
      issues.console.push(m.text().slice(0, 300))
  })
  page.on('pageerror', (e) => issues.pageErrors.push(String(e.message).slice(0, 300)))
  page.on('requestfailed', (r) => {
    const err = r.failure()?.errorText || ''
    if (!THIRD_PARTY.test(r.url()) && !err.includes('ERR_ABORTED')) issues.failed.push(`${r.failure()?.errorText} ${r.url()}`.slice(0, 300))
  })
  page.on('response', (r) => {
    if (r.status() >= 400 && !THIRD_PARTY.test(r.url()) && !r.url().includes('favicon'))
      issues.failed.push(`${r.status()} ${r.url()}`.slice(0, 300))
  })

  const result = { route, width: vp.w }
  try {
    const res = await page.goto(BASE + route, { waitUntil: 'load', timeout: 45000 })
    result.status = res?.status()
    await page.evaluate(() => document.fonts.ready)
    await page.evaluate(async () => {
      const step = Math.round(innerHeight * 0.8)
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        scrollTo(0, y)
        await new Promise((r) => setTimeout(r, 60))
      }
      scrollTo(0, document.documentElement.scrollHeight)
    })
    await page.waitForTimeout(900)

    Object.assign(result, await page.evaluate(collect, { w: vp.w }))

    if (/^\/(es|en)\/?$/.test(route)) result.carousel = await checkCarousel(page)
    if (vp.w <= 390) result.sticky = await page.evaluate(checkSticky)

    if (vp.w === 1440 || vp.w === 390 || flag('axe-all')) {
      const axe = await new AxeBuilder({ page }).disableRules(['region']).analyze()
      result.axe = axe.violations
        .filter((v) => v.impact === 'serious' || v.impact === 'critical')
        .map((v) => ({ id: v.id, impact: v.impact, n: v.nodes.length, sample: v.nodes[0]?.target?.join(' ') }))
    }
    await page.evaluate(() => scrollTo(0, 0))
    await page.waitForTimeout(250)
    await page.screenshot({ path: path.join(SHOTS, `${slug(route)}_${vp.w}.png`), fullPage: true, scale: 'css', type: 'png' })
  } catch (error) {
    result.error = String(error.message).slice(0, 300)
  }
  Object.assign(result, issues)
  await context.close()
  return result
}

/* Corre DENTRO de la página. */
function collect() {
  const out = {}
  const doc = document.scrollingElement
  out.overflow = doc.scrollWidth - innerWidth
  if (out.overflow > 1) {
    out.overflowers = [...document.body.querySelectorAll('*')]
      .filter((el) => {
        const r = el.getBoundingClientRect()
        return r.width > 0 && r.right > innerWidth + 1
      })
      .slice(0, 6)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(' ').slice(0, 2).join('.')} → ${Math.round(el.getBoundingClientRect().right)}`)
  }

  // Texto atascado invisible.
  const skip = (el) =>
    el.closest('[aria-hidden="true"],[inert],[hidden],details:not([open]) > :not(summary),.sr-only,.pv-story-scene,.pv-story-lines,noscript,script,style,template,#header-mobile-menu,[role="tooltip"],.drop-panel,.pv-slider-bubble')
  const effOpacity = (el) => {
    let o = 1
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) o *= Number(getComputedStyle(n).opacity)
    return o
  }
  out.invisible = []
  for (const el of document.body.querySelectorAll('h1,h2,h3,h4,p,li,a,button,span,strong,time,dd,dt,figcaption,label')) {
    if (out.invisible.length >= 8) break
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim().length > 1)
    if (!own || skip(el)) continue
    const r = el.getBoundingClientRect()
    if (r.width < 2 || r.height < 2) continue
    const cs = getComputedStyle(el)
    if (cs.display === 'none') continue
    if (cs.visibility === 'hidden' || effOpacity(el) < 0.05)
      out.invisible.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} «${el.textContent.trim().slice(0, 40)}»`)
  }

  // Imágenes: píxeles reales del archivo servido contra lo pintado × DPR.
  out.images = []
  for (const img of document.images) {
    const r = img.getBoundingClientRect()
    if (r.width < 48 || !img.complete || !img.naturalWidth) continue
    if (img.closest('[aria-hidden="true"]')) continue
    out.images.push({ src: img.currentSrc || img.src, drawn: Math.round(r.width * devicePixelRatio), alt: img.alt.slice(0, 40) })
  }

  // Iconos descentrados.
  out.icons = []
  for (const ctl of document.querySelectorAll('a, button')) {
    const svg = ctl.querySelector(':scope > svg, :scope > span > svg')
    if (!svg || ctl.closest('[aria-hidden="true"],[inert],[hidden]')) continue
    const c = ctl.getBoundingClientRect()
    const s = svg.getBoundingClientRect()
    if (c.width < 8 || s.width < 6 || c.width > 600) continue
    const iconOnly = (ctl.textContent || '').trim().length === 0 || ctl.querySelector('.sr-only')
    const dy = Math.abs(s.top + s.height / 2 - (c.top + c.height / 2))
    const dx = iconOnly ? Math.abs(s.left + s.width / 2 - (c.left + c.width / 2)) : 0
    if (dx > 1.5 || dy > 1.5)
      out.icons.push(`${ctl.tagName.toLowerCase()}.${String(ctl.className).split(' ')[0]} dx=${dx.toFixed(1)} dy=${dy.toFixed(1)} «${(ctl.getAttribute('aria-label') || ctl.textContent || '').trim().slice(0, 30)}»`)
  }
  return out
}

function checkSticky() {
  const bar = document.querySelector('.sticky-agenda')
  if (!bar || getComputedStyle(bar).display === 'none') return { present: false }
  const top = bar.getBoundingClientRect().top
  const out = { present: true, covered: [] }
  // Al fondo del documento, el último texto del pie tiene que quedar por encima de la barra.
  scrollTo(0, document.documentElement.scrollHeight)
  const footerTexts = [...document.querySelectorAll('footer a, footer p, footer li')].filter((e) => e.getBoundingClientRect().height > 0)
  const last = footerTexts.at(-1)
  if (last && last.getBoundingClientRect().bottom > bar.getBoundingClientRect().top + 1)
    out.covered.push(`footer: «${last.textContent.trim().slice(0, 30)}» queda bajo la barra`)
  // Cada CTA, centrado en pantalla, no debe quedar tapado.
  for (const cta of document.querySelectorAll('main .wa-cta, main .btn-primary')) {
    if (cta.closest('.sticky-agenda,[inert],[aria-hidden="true"]')) continue
    cta.scrollIntoView({ block: 'center' })
    const r = cta.getBoundingClientRect()
    if (r.height === 0) continue
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
    if (hit && bar.contains(hit)) out.covered.push(`${cta.className.split(' ')[0]} «${cta.textContent.trim().slice(0, 25)}»`)
  }
  out.barTop = Math.round(top)
  return out
}

async function checkCarousel(page) {
  const root = page.locator('.pv-carousel')
  if (!(await root.count())) return { present: false }
  await root.scrollIntoViewIfNeeded()
  const next = root.locator('.pv-carousel-controls button:not(.pv-play)').nth(1)
  const titles = []
  for (let i = 0; i < 9; i++) {
    await next.click()
    await page.waitForTimeout(720)
    titles.push(((await root.locator('.pv-slide[data-current] h3').textContent()) || '').trim())
  }
  // «Atascado» = no se asienta en 2 s. Bajo carga la transición de 560 ms puede
  // seguir en vuelo a los 720 ms; eso no es un defecto, quedarse a medias sí.
  const visible = await root.locator('.pv-slide[data-current]').evaluate(async (el) => {
    for (let t = 0; t < 20; t++) {
      const r = el.getBoundingClientRect()
      const v = el.closest('.pv-carousel-viewport').getBoundingClientRect()
      // Coverflow: la actual va CENTRADA en el visor (y entera dentro de él).
      if (Math.abs(r.left + r.width / 2 - (v.left + v.width / 2)) < 3 && r.left >= v.left - 1 && r.right <= v.right + 1 && r.width > 0) return true
      await new Promise((ok) => setTimeout(ok, 100))
    }
    return false
  })
  const unique = [...new Set(titles)]
  const wraps = titles.length === 9 && unique.length === 4 && titles[0] === titles[4] && titles[4] === titles[8]
  return { present: true, titles, wraps, visible }
}

/* Píxeles reales de cada imagen (una sola vez por URL). */
const sizeCache = new Map()
async function realWidth(browser, src) {
  if (sizeCache.has(src)) return sizeCache.get(src)
  const ctx = await browser.newContext()
  const p = await ctx.newPage()
  let width = 0
  try {
    await p.goto(src, { timeout: 20000 })
    width = await p.evaluate(() => document.images[0]?.naturalWidth || 0)
  } catch {}
  await ctx.close()
  sizeCache.set(src, width)
  return width
}

const list = await routes()
const jobs = list.flatMap((route) => VIEWPORTS.filter((vp) => flag('all') || !TEMPLATE.test(route) || vp.w === 1440 || vp.w === 390).map((vp) => ({ route, vp })))
const browser = await chromium.launch()
const results = []
let cursor = 0
async function worker() {
  while (cursor < jobs.length) {
    const job = jobs[cursor++]
    let r
    try {
      r = await auditOne(browser, job.route, job.vp)
    } catch (e) {
      r = { route: job.route, width: job.vp.w, error: 'crash: ' + String(e.message).slice(0, 200), console: [], pageErrors: [], failed: [] }
    }
    results.push(r)
    if (results.length % 25 === 0) console.log(`${results.length}/${jobs.length}`)
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker))

// Pixelado: resolver píxeles reales.
for (const r of results) {
  r.blurry = []
  for (const img of r.images || []) {
    const real = await realWidth(browser, img.src)
    if (real && real < img.drawn * 0.98) r.blurry.push(`${img.src.replace(BASE, '')} real=${real}px pintado=${img.drawn}px`)
  }
  delete r.images
}
await browser.close()

results.sort((a, b) => a.route.localeCompare(b.route) || b.width - a.width)
await writeFile(path.join(OUT, 'audit-report.json'), JSON.stringify(results, null, 2))

const has = (r) =>
  r.error || r.status >= 400 || r.overflow > 1 || r.invisible?.length || r.blurry?.length || r.icons?.length ||
  r.console.length || r.pageErrors.length || r.failed.length || r.axe?.length || r.sticky?.covered?.length ||
  (r.carousel?.present && !(r.carousel.wraps && r.carousel.visible))
const bad = results.filter(has)
let md = `# Auditoría premium\n\nBase: ${BASE} · ${list.length} rutas (${flag('all') ? 'todas, a 5 anchos' : 'plantillas repetidas muestreadas: 2 por tipo, a 1440 y 390'}) = ${results.length} páginas · ${new Date().toISOString()}\n\n`
md += `| Chequeo | Páginas con hallazgo |\n|---|---|\n`
const count = (fn) => results.filter(fn).length
md += `| Errores de carga / HTTP ≥ 400 | ${count((r) => r.error || r.status >= 400)} |\n`
md += `| Errores de consola | ${count((r) => r.console.length)} |\n| Errores de página | ${count((r) => r.pageErrors.length)} |\n`
md += `| Peticiones fallidas | ${count((r) => r.failed.length)} |\n| Desborde horizontal | ${count((r) => r.overflow > 1)} |\n`
md += `| Texto invisible atascado | ${count((r) => r.invisible?.length)} |\n| Imágenes pixeladas | ${count((r) => r.blurry?.length)} |\n`
md += `| Iconos descentrados (>1.5 px) | ${count((r) => r.icons?.length)} |\n| axe serio/crítico | ${count((r) => r.axe?.length)} |\n`
md += `| Barra fija tapa contenido | ${count((r) => r.sticky?.covered?.length)} |\n`
md += `| Carrusel roto | ${count((r) => r.carousel?.present && !(r.carousel.wraps && r.carousel.visible))} |\n\n`
const carousels = results.filter((r) => r.carousel?.present)
if (carousels.length) md += `Carrusel (9 clics → 2+ vueltas): ${carousels.map((r) => `${r.route}@${r.width} ${r.carousel.wraps && r.carousel.visible ? 'OK' : 'FALLA'}`).join(' · ')}\n\n`
md += `## Detalle (${bad.length} páginas con algo)\n\n`
for (const r of bad) {
  md += `### ${r.route} @ ${r.width}\n`
  if (r.error) md += `- error: ${r.error}\n`
  if (r.status >= 400) md += `- HTTP ${r.status}\n`
  if (r.overflow > 1) md += `- desborde ${r.overflow}px: ${(r.overflowers || []).join('; ')}\n`
  for (const k of ['invisible', 'blurry', 'icons', 'console', 'pageErrors', 'failed'])
    if (r[k]?.length) md += `- ${k}: ${[...new Set(r[k])].slice(0, 5).join(' | ')}\n`
  if (r.axe?.length) md += `- axe: ${r.axe.map((a) => `${a.id}(${a.impact},${a.n}) ${a.sample || ''}`).join(' | ')}\n`
  if (r.sticky?.covered?.length) md += `- barra fija: ${r.sticky.covered.join(' | ')}\n`
  if (r.carousel?.present && !(r.carousel.wraps && r.carousel.visible)) md += `- carrusel: ${r.carousel.titles.join(' → ')}\n`
  md += '\n'
}
await writeFile(path.join(OUT, 'audit-report.md'), md)
console.log(`listo: ${results.length} páginas, ${bad.length} con hallazgos → ${path.join(OUT, 'audit-report.md')}`)
