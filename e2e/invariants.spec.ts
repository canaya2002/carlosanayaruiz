import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const TIER1 = ['/es', '/en', '/es/aliados', '/es/primera-version-5-dias', '/en/first-version-5-days', '/es/agenda', '/es/sobre-mi']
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

for (const path of TIER1) {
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
      if (path === '/es' || path === '/es/sobre-mi') {
        expect(all).toContain('Juan Pablo Mendoza Alcázar')
        expect(all).toContain('Ximena Fernanda Valdés Robles')
        expect(all).toContain('Jorge Alejandro Cárdenas Villaseñor')
      }
    })
  }
}

test('tier 1 home has no critical or serious axe violations', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/es')
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag22aa']).analyze()
  const bad = results.violations.filter((item) => item.impact === 'critical' || item.impact === 'serious')
  expect(bad, bad.map((item) => item.id).join(', ')).toEqual([])
})
