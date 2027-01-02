import { expect, test, type Page } from '@playwright/test'

const ROUTES = ['/es', '/en', '/es/sobre-mi', '/es/aliados'] as const
const VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
] as const

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      window.localStorage.setItem('car_tracking_pref', 'continued')
    } catch {
      /* el aviso de cookies no debe tapar la prueba */
    }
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

async function waitHydrated(page: Page) {
  await expect
    .poll(async () => page.evaluate(() => document.documentElement.dataset.hydrated === 'true'), {
      timeout: 15_000,
    })
    .toBe(true)
}

test('the boot loader keeps Turbopack chunk paths relative, including immutable builds', async ({
  request,
}) => {
  const boot = await request.get('/lcp-boot.js')
  expect(boot.ok()).toBe(true)
  const source = await boot.text()
  expect(source).toContain('getAttribute(\'src\')')
  expect(source).toContain('static\\/(?:immutable\\/)?chunks\\/')
})

for (const path of ROUTES) {
  for (const viewport of VIEWPORTS) {
    test(`${path} ${viewport.width}x${viewport.height} hydrates`, async ({ page }) => {
      await page.setViewportSize(viewport)
      const response = await page.goto(path)
      expect(response?.status()).toBeLessThan(400)
      await waitHydrated(page)
      const chunkSrcs = await page.evaluate(() =>
        [...document.scripts]
          .map((script) => script.getAttribute('src') || '')
          .filter((src) => src.includes('/_next/static/'))
      )
      expect(chunkSrcs.length).toBeGreaterThan(0)
      expect(chunkSrcs.every((src) => src.startsWith('/_next/'))).toBe(true)
    })
  }
}

test('home media mounts and requests the sequence, models, and showreel', async ({ page }) => {
  const requested: string[] = []
  page.on('request', (req) => requested.push(req.url()))
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/es')
  await waitHydrated(page)
  await page.locator('.scroll-sequence').evaluate((node) => node.scrollIntoView({ block: 'center' }))
  await expect(page.locator('.scroll-sequence')).toBeVisible()
  await expect
    .poll(() => requested.some((url) => url.includes('/3d/sequences/')), { timeout: 20_000 })
    .toBe(true)
  await page.locator('.showreel').evaluate((node) => node.scrollIntoView({ block: 'center' }))
  await expect(page.locator('.showreel')).toBeVisible()
  await expect
    .poll(() => requested.some((url) => url.includes('/video/showreel')), { timeout: 15_000 })
    .toBe(true)
  await expect(page.locator('.model-viewer')).toHaveCount(2)
  await page.locator('.model-pair').evaluate((node) => node.scrollIntoView({ block: 'center' }))
  await expect
    .poll(() => requested.some((url) => url.includes('.glb')), { timeout: 20_000 })
    .toBe(true)
})

test('about portrait is in the document', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/es/sobre-mi')
  await waitHydrated(page)
  const portrait = page.locator('.portrait-shot')
  await expect(portrait).toBeVisible()
  await expect(portrait).toHaveAttribute('src', /sobre-mi/)
})

test('partner state machine changes step on click and the deal desk recalculates', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/es/aliados')
  await waitHydrated(page)
  const machine = page.locator('.state-machine')
  await machine.scrollIntoViewIfNeeded()
  const inset = await machine.evaluate((node) => node.querySelector('button')?.getBoundingClientRect().x ?? 0)
  expect(inset).toBeGreaterThanOrEqual(16)
  await machine.getByRole('button', { name: 'Co-venta sandbox' }).click()
  await expect(machine.locator('.state-machine-now')).toContainText('Co-venta sandbox')
  const amount = page.locator('.deal-sim input[type="number"]')
  await amount.fill('200000')
  await expect(page.locator('.deal-sim .margin-read')).toContainText('20,000')
})
