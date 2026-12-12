import { chromium } from 'playwright'

const BASE = 'http://127.0.0.1:3199'
const PAGES = [
  '/es',
  '/en',
  '/es/casos',
  '/en/cases',
  '/es/casos/plataformas',
  '/es/casos/automatizacion',
  '/es/casos/ia-aplicada',
  '/es/casos/cloud',
  '/es/casos/integraciones',
  '/es/casos/analitica',
  '/en/cases/platforms',
  '/en/cases/automation',
  '/en/cases/applied-ai',
  '/en/cases/cloud',
  '/en/cases/integrations',
  '/en/cases/analytics',
]

const failures = []
function fail(message) {
  failures.push(message)
  console.error('FAIL', message)
}

async function status(url) {
  try {
    const response = await fetch(url, { redirect: 'manual' })
    return response.status
  } catch (error) {
    return String(error)
  }
}

const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text()
for (const path of PAGES) {
  if (!sitemap.includes(`https://www.carlosanayaruiz.com${path}<`)) {
    fail(`sitemap missing ${path}`)
  }
}
const banned = ['15 encargos', '10 empresas', 'USD 10,000', 'USD $10,000', 'Solis']
const browser = await chromium.launch()
const page = await browser.newPage()
const seen = new Set()

for (const path of PAGES) {
  const errors = []
  const http404 = []
  page.removeAllListeners('console')
  page.removeAllListeners('pageerror')
  page.removeAllListeners('response')
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  page.on('pageerror', (error) => errors.push(String(error)))
  page.on('response', (response) => {
    if (response.status() >= 400 && !response.url().includes('/_vercel/')) {
      http404.push(`${response.status()} ${response.url()}`)
    }
  })
  const response = await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle' })
  if (!response || response.status() !== 200) fail(`${path} status ${response?.status()}`)
  const html = await page.content()
  for (const phrase of banned) {
    if (html.includes(phrase)) fail(`${path} contains ${phrase}`)
  }
  if (path === '/es' && !html.includes('ahorro operativo anual estimado')) {
    fail('home es missing estimated savings label')
  }
  if (path === '/en' && !html.includes('estimated annual operating savings')) {
    fail('home en missing estimated savings label')
  }
  const report = await page.evaluate(() => {
    const h1 = document.querySelectorAll('h1').length
    const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href') || ''
    const langs = [...document.querySelectorAll('link[rel="alternate"]')].map((node) => ({
      hreflang: node.getAttribute('hreflang'),
      href: node.getAttribute('href'),
    }))
    const blocks = [...document.querySelectorAll('script[type="application/ld+json"]')].map((node) => {
      try {
        return JSON.parse(node.textContent || '')
      } catch (error) {
        return { invalid: String(error) }
      }
    })
    const links = [...document.querySelectorAll('a[href]')].map((node) => node.getAttribute('href') || '')
    const images = [...document.querySelectorAll('img')].filter((img) => !img.getAttribute('alt') && img.getAttribute('alt') !== '')
    return { h1, canonical, langs, blocks, links, missingAlt: images.length }
  })
  if (report.h1 !== 1) fail(`${path} h1 count ${report.h1}`)
  if (!report.canonical.includes('carlosanayaruiz.com')) fail(`${path} canonical ${report.canonical}`)
  const codes = report.langs.map((item) => item.hreflang)
  if (!codes.includes('es-MX') || !codes.includes('x-default')) fail(`${path} hreflang ${codes.join(',')}`)
  if (path.startsWith('/en/blog')) {
    /* blog index is special */
  } else if (!path.startsWith('/es/blog') && !codes.includes('en-US') && path !== '/es/blog') {
    if (!codes.includes('en-US')) fail(`${path} missing en-US`)
  }
  for (const block of report.blocks) {
    if (block.invalid) fail(`${path} jsonld ${block.invalid}`)
    const nodes = block['@graph'] || [block]
    for (const node of nodes) {
      if (!node['@type']) fail(`${path} jsonld node without @type`)
    }
  }
  if (path.includes('casos') || path.includes('cases')) {
    const flat = JSON.stringify(report.blocks)
    if (!flat.includes('ItemList') || !flat.includes('CreativeWork') || !flat.includes('BreadcrumbList')) {
      fail(`${path} missing ItemList, CreativeWork, or BreadcrumbList`)
    }
  }
  if (report.missingAlt) fail(`${path} images missing alt ${report.missingAlt}`)
  for (const href of report.links) {
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) continue
    const absolute = href.startsWith('http') ? href : new URL(href, `${BASE}${path}`).toString()
    if (seen.has(absolute)) continue
    seen.add(absolute)
    if (absolute.startsWith(BASE)) {
      const code = await status(absolute.split('#')[0])
      if (typeof code === 'number' && code >= 400) fail(`${path} internal ${href} -> ${code}`)
    } else if (absolute.startsWith('http')) {
      const code = await status(absolute.split('#')[0])
      const blocked = code === 999 || code === 401 || code === 403 || code === 429
      if (typeof code === 'number' && code >= 400 && !blocked) {
        fail(`${path} external ${href} -> ${code}`)
      }
    }
  }
  for (const width of [360, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 })
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    if (overflow > 1) fail(`${path} overflow ${overflow}px at ${width}`)
  }
  const hydration = errors.filter((item) => /hydration|did not match/i.test(item))
  const noisy = errors.filter(
    (item) =>
      !/favicon|google|gtm|analytics|downloadable font|_vercel\/|Failed to load resource: the server responded with a status of 404/i.test(
        item
      )
  )
  if (hydration.length) fail(`${path} hydration ${hydration[0]}`)
  if (http404.length) fail(`${path} resource ${http404[0]}`)
  if (noisy.length) fail(`${path} console ${noisy[0].slice(0, 180)}`)
  console.log('ok', path, 'links checked so far', seen.size)
}

await browser.close()
console.log(failures.length ? `\n${failures.length} failures` : '\nAUDIT CLEAN')
if (failures.length) process.exit(1)
