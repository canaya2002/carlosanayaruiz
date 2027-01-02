import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { mkdirSync, readFileSync } from 'node:fs'

function gateRoutes() {
  try {
    return JSON.parse(readFileSync('gate-routes.json', 'utf8')) as string[]
  } catch {
    return ['/es', '/en']
  }
}

const ROUTES = gateRoutes()
const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
]

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      window.localStorage.setItem('car_tracking_pref', 'continued')
    } catch {}
  })
  await page.route('**/*', async (route) => {
    if (route.request().resourceType() !== 'document') {
      await route.continue()
      return
    }
    const response = await route.fetch()
    const headers = { ...response.headers() }
    const csp = headers['content-security-policy']
    if (csp?.includes('upgrade-insecure-requests')) {
      headers['content-security-policy'] = csp.replace(/;?\s*upgrade-insecure-requests/g, '')
      await route.fulfill({ response, headers })
      return
    }
    await route.fulfill({ response })
  })
})

for (const path of ROUTES) {
  for (const viewport of VIEWPORTS) {
    test(`${path} ${viewport.width}x${viewport.height} keeps invariants`, async ({ page }) => {
      await page.setViewportSize(viewport)
      const response = await page.goto(path)
      expect(response?.status()).toBeLessThan(400)
      await expect(page.locator('h1')).toHaveCount(1)
      const visible = await page.locator('body').innerText()
      const all = (await page.locator('body').textContent()) || ''
      expect(visible).not.toMatch(/-\d+\s*(proyectos|projects)/i)
      expect(all).not.toMatch(/iaguardcademy|Mesivia|Obsivia|Blacknel/)
      expect(visible).not.toMatch(/117 expedientes|500 docs|51\s?%|44\s?%/)
      if (path === '/es' || path === '/es/sobre-mi' || path === '/en' || path === '/en/about') {
        expect(all).toContain('Juan Pablo Mendoza Alcázar')
        expect(all).toContain('Ximena Fernanda Valdés Robles')
        expect(all).toContain('Jorge Alejandro Cárdenas Villaseñor')
      }
      mkdirSync('test-results/visual', { recursive: true })
      const slug = path.replaceAll('/', '_') || 'root'
      await page.screenshot({
        path: `test-results/visual/${slug}-${viewport.width}.png`,
        fullPage: false,
      })
    })
  }

  test(`${path} has no critical or serious axe violations`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto(path)
    /* El contraste se mide con la página ya hidratada. networkidle no es esa
       señal en WebKit: en el runner la portada no llega a ese estado dentro
       del tiempo del test. __lcpReady lo pone lcp-boot.js cuando terminó de
       cargar los chunks, y las fuentes tienen que estar listas para medir. */
    await page.evaluate(() => document.fonts.ready)
    /* waitForFunction evalúa un string y WebKit lo rechaza bajo esta CSP
       (script-src sin unsafe-eval). evaluate corre la función ya compilada. */
    await expect
      .poll(async () => page.evaluate(() => (window as Window & { __lcpReady?: boolean }).__lcpReady === true), {
        timeout: 15_000,
      })
      .toBe(true)
    await expect
      .poll(async () => page.evaluate(() => document.documentElement.dataset.hydrated === 'true'), {
        timeout: 15_000,
      })
      .toBe(true)
    /* El contraste se mide en reposo. Un fundido a mitad de camino mezcla el
       texto con el fondo y axe lo reporta como fallo, aunque el estado final pase. */
    await page.addStyleTag({
      content:
        '*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important}',
    })
    await page.evaluate(() => {
      for (const el of document.querySelectorAll<HTMLElement>('[style*="opacity"]')) {
        const opacity = Number(getComputedStyle(el).opacity)
        if (opacity > 0 && opacity < 1) el.style.opacity = '1'
      }
    })
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze()
    const bad = results.violations.filter((item) => item.impact === 'critical' || item.impact === 'serious')
    expect(bad, bad.map((item) => `${item.id}:${item.nodes.length}`).join(', ')).toEqual([])
  })
}
