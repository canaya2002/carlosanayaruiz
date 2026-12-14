import { expect, test, type Page } from '@playwright/test'

/**
 * Cada acción de conversión manda UN solo hit a GA4. Se cuentan los comandos
 * `gtag('event', nombre, …)` que quedan en `window.dataLayer` (un objeto
 * `arguments`, que es lo único que gtag.js procesa como comando). Los efectos
 * de la ronda 3 (botones magnéticos, inclinación, etc.) no deben duplicarlos.
 */
async function gtagCount(page: Page, name: string) {
  return page.evaluate((event) => {
    const layer = ((window as unknown as { dataLayer?: unknown[] }).dataLayer ?? []) as unknown[]
    return layer.filter((entry) => {
      if (!entry || typeof entry !== 'object' || Array.isArray(entry)) return false
      if (Object.prototype.toString.call(entry) !== '[object Arguments]') return false
      const args = Array.from(entry as ArrayLike<unknown>)
      return args[0] === 'event' && args[1] === event
    }).length
  }, name)
}

/* WebKit aplica `upgrade-insecure-requests` también a 127.0.0.1, así que en
   el servidor local (http) TODOS los chunks se piden por https y fallan: sin
   JS no hay listeners que contar. Solo en la prueba, y solo esa directiva, se
   retira de la cabecera del documento; producción (https) no cambia. */
test.beforeEach(async ({ page, browserName }) => {
  if (browserName !== 'webkit') return
  await page.route('**/*', async (route) => {
    const request = route.request()
    // Solo el documento propio: el iframe de Cal.com en /agenda también es un
    // `document`, y si la prueba termina mientras se descarga, `route.fetch`
    // revienta con «Target page… has been closed» (intermitente, 2 de 6).
    if (request.resourceType() !== 'document' || !request.url().startsWith('http://127.0.0.1')) {
      return route.continue().catch(() => {})
    }
    try {
      const response = await route.fetch()
      const headers = { ...response.headers() }
      const csp = headers['content-security-policy']
      if (csp) headers['content-security-policy'] = csp.replace(/;?\s*upgrade-insecure-requests/, '')
      await route.fulfill({ response, headers })
    } catch {
      // La página se cerró a media descarga: ya no hay nada que servir.
    }
  })
})

async function blockWhatsApp(page: Page) {
  // Cancela la navegación a wa.me SIN cortar la propagación: el listener
  // delegado de conversiones sigue recibiendo el clic.
  await page.evaluate(() => {
    window.addEventListener(
      'click',
      (event) => {
        const a = (event.target as HTMLElement | null)?.closest('a[href*="wa.me"]')
        if (a) event.preventDefault()
      },
      true
    )
  })
}

test('click_agenda fires exactly once from the hero CTA', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/es')
  await page.waitForLoadState('networkidle')
  // El puntero pasa por encima primero: el efecto magnético no debe disparar nada.
  const cta = page.locator('.hero-screen a.btn-primary').first()
  await cta.hover()
  await page.waitForTimeout(300)
  await cta.click()
  await page.waitForURL('**/agenda')
  await page.waitForTimeout(600)
  expect(await gtagCount(page, 'click_agenda')).toBe(1)
})

test('click_whatsapp fires exactly once from the hero', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/es')
  await page.waitForLoadState('networkidle')
  await blockWhatsApp(page)
  await page.locator('.hero-screen a[href*="wa.me/525569201203"]').first().click()
  await page.waitForTimeout(600)
  expect(await gtagCount(page, 'click_whatsapp')).toBe(1)
  // Un segundo clic fuera de la ventana anti-rebote es otra acción: otro hit.
  await page.waitForTimeout(900)
  await page.locator('.hero-screen a[href*="wa.me/525569201203"]').first().click()
  await page.waitForTimeout(300)
  expect(await gtagCount(page, 'click_whatsapp')).toBe(2)
})

test('book_call fires exactly once per Cal.com booking', async ({ page }) => {
  await page.goto('/es/agenda')
  await page.waitForLoadState('domcontentloaded')
  await page.waitForTimeout(800)
  await page.evaluate(() => window.dispatchEvent(new Event('cal-booking-successful')))
  await page.evaluate(() => window.dispatchEvent(new Event('cal-booking-successful')))
  await page.waitForTimeout(300)
  expect(await gtagCount(page, 'book_call')).toBe(1)
})

test('generate_lead fires exactly once when the form is delivered', async ({ page }) => {
  await page.goto('/es/contacto')
  await page.waitForLoadState('networkidle')
  // Sin claves de Resend en local la entrega real no ocurre: se responde a la
  // Server Action con el resultado «ok» en el formato RSC de Next.
  await page.route('**/es/contacto', async (route) => {
    const request = route.request()
    if (request.method() !== 'POST' || !request.headers()['next-action']) return route.continue()
    await route.fulfill({
      status: 200,
      headers: { 'content-type': 'text/x-component' },
      body: '0:{"a":"$@1","f":"","b":"e2e"}\n1:"ok"\n',
    })
  })
  const form = page.locator('form').filter({ has: page.locator('textarea[name="mensaje"]') })
  await form.locator('input[name="nombre"]').fill('Prueba E2E')
  await form.locator('input[name="email"]').fill('prueba@example.com')
  await form.locator('textarea[name="mensaje"]').fill('Mensaje de prueba automatizada.')
  await form.locator('button[type="submit"]').click()
  await expect.poll(() => gtagCount(page, 'generate_lead'), { timeout: 8000 }).toBe(1)
  await page.waitForTimeout(800)
  expect(await gtagCount(page, 'generate_lead')).toBe(1)
})
