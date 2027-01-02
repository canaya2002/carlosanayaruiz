import { expect, test, type Page } from '@playwright/test'

/**
 * Cada acción de conversión manda UN solo hit a GA4. Se cuentan los comandos
 * `gtag('event', nombre, …)` que quedan en `window.dataLayer` (un objeto
 * `arguments`, que es lo único que gtag.js procesa como comando). Los efectos
 * de la ronda 3 (botones magnéticos, inclinación, etc.) no deben duplicarlos.
 */
/* Los clics se cuentan cuando los listeners ya están. networkidle no llega
   en WebKit: el arranque diferido y la imagen de espera mantienen la red
   ocupada. __lcpReady lo pone lcp-boot.js al terminar de cargar los chunks,
   y el CTA del héroe solo registra el clic cuando React ya hidrató ese nodo. */
async function pageReady(page: Page) {
  await page.evaluate(() => document.fonts.ready)
  await expect
    .poll(
      async () =>
        page.evaluate(() => {
          if ((window as Window & { __lcpReady?: boolean }).__lcpReady !== true) return false
          const node = document.querySelector('a[data-agenda-cta], main a, header a')
          return !!node && Object.keys(node).some((key) => key.startsWith('__reactProps'))
        }),
      { timeout: 15_000 }
    )
    .toBe(true)
}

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
/* Ronda 9: en robots, ?qa=1 y fuera del dominio NO se mide. Para contar los
   comandos se activa el modo en seco: se encolan en dataLayer pero gtag.js y
   gtm.js no se cargan, así que nada sale a Google. Las pruebas «sin medir»
   no lo activan. */
test.beforeEach(async ({ page }, info) => {
  if (!info.title.startsWith('no measurement')) {
    await page.addInitScript(() => {
      ;(window as unknown as { __carMeasureDryRun?: boolean }).__carMeasureDryRun = true
      try {
        window.localStorage.setItem('car_tracking_pref', 'accepted')
      } catch {
        /* el modo privado no debe tumbar la prueba */
      }
    })
  }
})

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
  await pageReady(page)
  // El puntero pasa por encima primero: el efecto magnético no debe disparar nada.
  const cta = page.locator('.hero-screen a.btn-primary').first()
  await cta.hover()
  await page.waitForTimeout(300)
  await cta.click()
  await page.waitForURL('**/agenda')
  await page.waitForTimeout(600)
  expect(await gtagCount(page, 'click_agenda')).toBe(1)
  // Un clic no es una reserva.
  expect(await gtagCount(page, 'book_call')).toBe(0)
})

test('click_whatsapp fires exactly once from the hero', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/es')
  await pageReady(page)
  await blockWhatsApp(page)
  await page.locator('.hero-screen a[href*="wa.me/525569201203"]').first().click()
  await page.waitForTimeout(600)
  expect(await gtagCount(page, 'click_whatsapp')).toBe(1)
  // Un segundo clic fuera de la ventana anti-rebote es otra acción: otro hit.
  await page.waitForTimeout(900)
  await page.locator('.hero-screen a[href*="wa.me/525569201203"]').first().click()
  await page.waitForTimeout(300)
  expect(await gtagCount(page, 'click_whatsapp')).toBe(2)
  expect(await gtagCount(page, 'generate_lead')).toBe(0)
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

/** Responde a la Server Action con «ok» en el formato RSC y cuenta los envíos. */
async function openForm(page: Page) {
  const posts: string[] = []
  await page.goto('/es/contacto')
  await pageReady(page)
  // Sin claves de Resend en local la entrega real no ocurre.
  await page.route('**/es/contacto', async (route) => {
    const request = route.request()
    if (request.method() !== 'POST' || !request.headers()['next-action']) return route.continue()
    posts.push(request.url())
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
  return { form, posts }
}

test('a delivered form fires the verified event and generate_lead once', async ({ page }) => {
  const { form, posts } = await openForm(page)
  await page.waitForTimeout(2600)
  await form.locator('button[type="submit"]').click()
  await expect.poll(() => gtagCount(page, 'contact_form_submit_verified'), { timeout: 8000 }).toBe(1)
  await page.waitForTimeout(800)
  expect(await gtagCount(page, 'contact_form_submit_verified')).toBe(1)
  expect(await gtagCount(page, 'generate_lead')).toBe(1)
  expect((await lastParams(page, 'contact_form_submit_verified'))?.form_name).toBe('contact')
  expect(posts).toHaveLength(1)
})

test('a filled honeypot sends nothing and fires no lead event', async ({ page }) => {
  const { form, posts } = await openForm(page)
  await form.locator('input[name="company_website"]').evaluate((el) => {
    ;(el as HTMLInputElement).value = 'https://spam.example'
  })
  await page.waitForTimeout(2600)
  await form.locator('button[type="submit"]').click()
  await page.waitForTimeout(800)
  expect(posts).toHaveLength(0)
  expect(await gtagCount(page, 'contact_form_submit_verified')).toBe(0)
  expect(await gtagCount(page, 'generate_lead')).toBe(0)
})

test('a submit faster than a person sends nothing', async ({ page }) => {
  // El reloj de la página se congela: el envío ocurre «al instante» de montar.
  await page.addInitScript(() => {
    performance.now = () => 1000
  })
  const { form, posts } = await openForm(page)
  await form.locator('button[type="submit"]').click()
  await page.waitForTimeout(800)
  expect(posts).toHaveLength(0)
  expect(await gtagCount(page, 'contact_form_submit_verified')).toBe(0)
})

async function lastParams(page: Page, name: string) {
  return page.evaluate((event) => {
    const layer = ((window as unknown as { dataLayer?: unknown[] }).dataLayer ?? []) as unknown[]
    const hits = layer.filter((e) => e && Object.prototype.toString.call(e) === '[object Arguments]' && (e as ArrayLike<unknown>)[1] === event)
    const last = hits[hits.length - 1] as ArrayLike<unknown> | undefined
    return last ? (last[2] as Record<string, string>) : null
  }, name)
}

test('no measurement for robots: no GA4/GTM script and no events', async ({ page }) => {
  const google: string[] = []
  page.on('request', (r) => {
    if (/googletagmanager|google-analytics|g\/collect/.test(r.url())) google.push(r.url())
  })
  await page.goto('/es')
  await pageReady(page)
  await blockWhatsApp(page)
  await page.locator('.hero-screen a[href*="wa.me/525569201203"]').first().click()
  await page.waitForTimeout(2500)
  expect(google).toEqual([])
  expect(await gtagCount(page, 'click_whatsapp')).toBe(0)
  expect(await page.locator('script[src*="googletagmanager"]').count()).toBe(0)
})

test('click_whatsapp carries page_path, cta_location and session UTM', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/es?utm_source=google&utm_medium=cpc&utm_campaign=python')
  await pageReady(page)
  await page.goto('/es/servicios')
  await pageReady(page)
  await blockWhatsApp(page)
  await page.locator('main a[href*="wa.me/525569201203"]:visible').first().click()
  await page.waitForTimeout(400)
  const p = await lastParams(page, 'click_whatsapp')
  expect(p?.page_path).toBe('/es/servicios')
  expect(p?.cta_location).toBeTruthy()
  expect(p?.utm_source).toBe('google')
  expect(p?.utm_medium).toBe('cpc')
  expect(p?.utm_campaign).toBe('python')
})

test('click_agenda fires once from the header CTA with its location', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/es/servicios')
  await pageReady(page)
  await page.locator('header a[data-agenda-cta]').first().click()
  await page.waitForURL('**/agenda')
  await page.waitForTimeout(400)
  expect(await gtagCount(page, 'click_agenda')).toBe(1)
  const p = await lastParams(page, 'click_agenda')
  expect(p?.page_path).toBeTruthy()
  expect(p?.cta_location).toBeTruthy()
})

test('click_email fires on mailto links', async ({ page }) => {
  await page.goto('/es/contacto')
  await pageReady(page)
  const mail = page.locator('a[href^="mailto:"]').first()
  test.skip((await mail.count()) === 0, 'sin enlace mailto en la página')
  await page.evaluate(() => document.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a[href^="mailto:"]')) e.preventDefault() }, true))
  await mail.click()
  await page.waitForTimeout(400)
  expect(await gtagCount(page, 'click_email')).toBe(1)
  expect((await lastParams(page, 'click_email'))?.page_path).toBe('/es/contacto')
})

test('B2B diagnostic sends one click per channel and nothing else', async ({ page }) => {
  await page.goto('/es/diagnostico')
  await blockWhatsApp(page)
  const box = page.locator('.dx')
  for (const name of ['Manufactura', 'Odoo', 'Juntar cifras para decidir', 'Por WhatsApp']) {
    await box.getByRole('button', { name }).click()
  }
  const agenda = box.locator('a[href*="/es/agenda"]')
  await expect(agenda).toHaveAttribute('href', /utm_source=sitio&utm_medium=interno&utm_campaign=diagnostico-b2b/)
  const whatsapp = box.locator('a[href*="wa.me"]')
  expect(decodeURIComponent((await whatsapp.getAttribute('href'))!)).toContain('Sistema: Odoo.')
  await whatsapp.click()
  await expect.poll(() => gtagCount(page, 'click_whatsapp')).toBe(1)
  await agenda.click()
  await expect.poll(() => gtagCount(page, 'click_agenda')).toBe(1)
  for (const name of ['book_call', 'generate_lead', 'contact_form_submit_verified']) {
    expect(await gtagCount(page, name), name).toBe(0)
  }
})

test('B2B diagnostic keeps the ad that brought the visit', async ({ page }) => {
  await page.goto('/es/distribuidores?utm_source=google&utm_campaign=ads&gclid=abc')
  const box = page.locator('.dx')
  for (const name of ['Aspel', 'Recapturar pedidos', 'Videollamada']) {
    await box.getByRole('button', { name }).click()
  }
  await expect(box.locator('a[href*="/es/agenda"]')).toHaveAttribute(
    'href',
    '/es/agenda?utm_source=google&utm_campaign=ads&gclid=abc'
  )
})
