import { expect, test, type Page } from '@playwright/test'

// Local `next start` is HTTP. The production CSP asks the browser to upgrade
// every request to HTTPS, and WebKit does, then the TLS handshake fails and
// the page never hydrates. Production is already HTTPS, so stripping the
// directive only matters on this server.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    try {
      window.localStorage.setItem('car_tracking_pref', 'continued')
    } catch {
      /* el aviso de cookies no debe tapar el menú en la prueba */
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
      headers['content-security-policy'] = csp.replace(
        /;?\s*upgrade-insecure-requests/g,
        ''
      )
      await route.fulfill({ response, headers })
      return
    }
    await route.fulfill({ response })
  })
})

test.afterEach(async ({ page }) => {
  await page.unrouteAll({ behavior: 'ignoreErrors' })
})

const DESTINATIONS = ['Servicios', 'Trayectoria', 'Fundador', 'Blog'] as const

async function assertLandsAtTop(page: Page, click: () => Promise<void>) {
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await click()
  await page.waitForTimeout(1500)
  expect(await page.evaluate(() => window.scrollY)).toBeLessThan(50)
}

test.describe('client navigation lands at the top', () => {
  for (const label of DESTINATIONS) {
    test(`desktop ${label}`, async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 900 })
      await page.goto('/es')
      await assertLandsAtTop(page, () =>
        page.locator('header').getByRole('link', { name: label, exact: true }).click()
      )
    })

    test(`mobile ${label}`, async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 })
      await page.goto('/es')
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
      await page.getByRole('button', { name: 'Abrir menú' }).click()
      await page.locator('#header-mobile-menu').getByRole('link', { name: label, exact: true }).click()
      await page.waitForTimeout(1500)
      expect(await page.evaluate(() => window.scrollY)).toBeLessThan(50)
    })
  }
})

test('caret click keeps a hover-opened menu open', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/es')
  const nav = page.getByRole('navigation', { name: 'Navegación principal' })
  const caret = page.getByRole('button', { name: 'Servicios: abrir submenú' })
  await nav.getByRole('link', { name: 'Servicios', exact: true }).hover()
  await expect(caret).toHaveAttribute('aria-expanded', 'true')
  await caret.click()
  await expect(caret).toHaveAttribute('aria-expanded', 'true')
})

test('mobile menu hides the sticky bar', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/es/contacto')
  await page.getByRole('button', { name: 'Abrir menú' }).click()
  await expect(page.locator('.sticky-agenda')).toBeHidden()
})

const MAP_CITIES = [
  'Guadalajara',
  'Monterrey',
  'Ciudad de México',
  'Querétaro',
  'Puebla',
  'Mérida',
  'Tijuana',
  'Puerto Vallarta',
  'León',
  'Houston',
  'Los Angeles',
  'Miami',
  'Austin',
  'Phoenix',
  'Cancún',
]

test('map keeps one pin per city', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/es/proyectos')
  const box = await page.locator('.region-map-frame').boundingBox()
  expect(box).not.toBeNull()
  expect(box!.width / box!.height).toBeGreaterThan(1.5)
  expect(box!.width / box!.height).toBeLessThan(1.7)
  const dot = await page.locator('.map-hits .map-hit-dot').first().boundingBox()
  expect(dot).not.toBeNull()
  expect(dot!.width).toBeGreaterThanOrEqual(10)
  const labels = await page.locator('.map-hits a').evaluateAll((els) =>
    els.map((el) => el.getAttribute('aria-label') || '')
  )
  expect(labels).toHaveLength(MAP_CITIES.length)
  for (const city of MAP_CITIES) {
    expect(labels.filter((label) => label.includes(city))).toHaveLength(1)
  }
  const guadalajara = labels.find((label) => label.includes('Guadalajara')) || ''
  expect(guadalajara).not.toMatch(/Querétaro|León|Puerto Vallarta|Puebla/)
  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 800 })
    await page.goto('/es/proyectos')
    const fits = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth
    )
    expect(fits, `overflow at ${width}`).toBe(true)
  }
})

test('menu agenda button stays on short screens', async ({ page }) => {
  for (const [width, height] of [
    [360, 640],
    [375, 667],
    [390, 844],
  ] as const) {
    await page.setViewportSize({ width, height })
    await page.goto('/es')
    await page.getByRole('button', { name: 'Abrir menú' }).click()
    const button = page.locator('#header-mobile-menu .menu-sheet-cta a')
    const box = await button.boundingBox()
    expect(box, `${width}x${height}`).not.toBeNull()
    expect(box!.y).toBeGreaterThanOrEqual(0)
    expect(box!.y + box!.height).toBeLessThanOrEqual(height + 1)
    if (height <= 667) {
      const cta = await page.locator('.menu-sheet-cta').boundingBox()
      expect(cta).not.toBeNull()
      for (const name of ['Inicio', 'Servicios', 'Trayectoria', 'Fundador', 'Blog', 'Libros', 'Contacto']) {
        const link = await page
          .locator('#header-mobile-menu')
          .getByRole('link', { name, exact: true })
          .boundingBox()
        expect(link, name).not.toBeNull()
        expect(link!.y + link!.height).toBeLessThanOrEqual(cta!.y + 1)
      }
      const fits = await page
        .locator('.menu-sheet-nav')
        .evaluate((el) => el.scrollHeight <= el.clientHeight + 1)
      expect(fits).toBe(true)
    }
    await page.keyboard.press('Escape')
  }
})

test('agenda panel is padded and centered', async ({ page }) => {
  for (const width of [1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/es/agenda')
    const panel = await page.locator('.studio-root').boundingBox()
    const stamp = await page.locator('.studio-root .studio-eyebrow').boundingBox()
    expect(panel).not.toBeNull()
    expect(stamp).not.toBeNull()
    expect(stamp!.x).toBeGreaterThan(panel!.x + 12)
    const rightGap = width - (panel!.x + panel!.width)
    expect(Math.abs(panel!.x - rightGap)).toBeLessThan(20)
    const frame = await page.locator('.agenda-frame').boundingBox()
    expect(frame).not.toBeNull()
    expect(frame!.x).toBeGreaterThan(panel!.x)
    expect(frame!.x + frame!.width).toBeLessThanOrEqual(panel!.x + panel!.width + 1)
  }
})

test('english agenda asks Cal.com for English', async ({ page }) => {
  await page.goto('/en/agenda')
  await expect(page.locator('iframe.agenda-frame')).toHaveAttribute('src', /[?&]locale=en(?:&|$)/)
})

test('agenda is a page on this site', async ({ page }) => {
  const response = await page.goto('/es/agenda')
  expect(response?.status()).toBeLessThan(400)
  expect(page.url()).toContain('/es/agenda')
  await expect(page.locator('iframe.agenda-frame')).toHaveAttribute(
    'src',
    /cal\.com\/(?:[a-z]{2}\/)?carlos-r-kmbjhd\/diagnostico-proyecto/
  )
})

// Carlos aprobó el WhatsApp del negocio (…1203) el 13-dic-2026 (PR #48).
// La regla vigente: solo ese número, nunca el personal.
test('contact offers only the business WhatsApp', async ({ page }) => {
  for (const path of ['/es/contacto', '/en/contact']) {
    await page.goto(path)
    const links = page.locator('a[href*="wa.me"]')
    expect(await links.count()).toBeGreaterThan(0)
    const hrefs = await links.evaluateAll((as) =>
      as.map((a) => a.getAttribute('href') || '')
    )
    for (const href of hrefs) {
      expect(href).toMatch(/^https:\/\/wa\.me\/525569201203(\?|$)/)
    }
  }
})

test('english blog index is a real page', async ({ page }) => {
  const response = await page.goto('/en/blog')
  expect(response?.status()).toBeLessThan(400)
  expect(page.url()).toContain('/en/blog')
  await expect(page.locator('body')).toContainText('These articles are written in Spanish.')
})

test('showcase carousel autoplays and loops past the last slide without control buttons', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto('/es')
  await expect
    .poll(async () => page.evaluate(() => document.documentElement.dataset.hydrated === 'true'), {
      timeout: 15_000,
    })
    .toBe(true)
  const carousel = page.locator('.pv-carousel')
  await carousel.scrollIntoViewIfNeeded()
  await page.mouse.move(4, 4)
  // r7: sin botones de pausa, flechas ni pestañas; el carrusel avanza solo.
  await expect(carousel.locator('button')).toHaveCount(0)
  const current = carousel.locator('.pv-slide[data-current] h3')
  const first = (await current.textContent()) || ''
  await expect(current).not.toHaveText(first, { timeout: 15000 })
  // Dos vueltas completas hacia adelante con las flechas del teclado: la última vuelve a la primera.
  const order = ['Tablero de operación', 'Automatización', 'SEO técnico', 'Portal de clientes']
  const start = order.indexOf((await current.textContent()) || '')
  const seen: string[] = []
  for (let i = 0; i < 8; i++) {
    await carousel.press('ArrowRight')
    await page.waitForTimeout(750)
    seen.push((await current.textContent()) || '')
  }
  expect(seen).toEqual([...Array(8)].map((_, i) => order[(start + 1 + i) % 4]))
  // Y hacia atrás desde la primera.
  while (((await current.textContent()) || '') !== 'Portal de clientes') {
    await carousel.press('ArrowRight')
    await page.waitForTimeout(750)
  }
  await carousel.press('ArrowLeft')
  await page.waitForTimeout(750)
  await expect(current).toHaveText('SEO técnico')
  await expect(carousel.locator('.pv-slide[data-current]')).toBeInViewport()
})

test('track record is visible without scrolling into it', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/es#trayectoria')
  await page.waitForTimeout(1500)
  const opacities = await page
    .locator('.pv-track-card')
    .evaluateAll((els) => els.map((el) => Number(getComputedStyle(el).opacity)))
  expect(opacities.length).toBeGreaterThan(3)
  for (const o of opacities.slice(0, 2)) expect(o).toBeGreaterThan(0.9)
})

test('deep link to #trayectoria keeps the section label below the fixed bar', async ({ page }) => {
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height })
    await page.goto('/es#trayectoria')
    await page.waitForTimeout(1500)
    const { label, bar } = await page.evaluate(() => ({
      label: document.querySelector('.pv-track .pv-eyebrow')!.getBoundingClientRect().top,
      bar: document.querySelector('header')!.getBoundingClientRect().bottom,
    }))
    expect(label, `${width}px`).toBeGreaterThanOrEqual(bar)
  }
})

test('nav and footer links resolve', async ({ page, request }) => {
  for (const start of ['/es', '/en']) {
    await page.goto(start)
    const hrefs = await page.locator('header a[href], footer a[href]').evaluateAll((nodes) =>
      nodes
        .map((node) => node.getAttribute('href') || '')
        .filter((href) => href.startsWith('/') && !href.startsWith('//'))
    )
    for (const href of [...new Set(hrefs)]) {
      const response = await request.get(href)
      expect(response.status(), href).toBeLessThan(400)
    }
  }
  expect((await request.get('/es/libros')).status()).toBeLessThan(400)
  expect((await request.get('/en/books')).status()).toBeLessThan(400)
})

test('cases pages list the register without client names', async ({ page }) => {
  const index = await page.goto('/es/casos')
  expect(index?.status()).toBeLessThan(400)
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.locator('body')).not.toContainText(/estimado/i)
  await expect(page.locator('body')).not.toContainText('Mesivia')
  await expect(page.locator('body')).not.toContainText('Obsivia')
  await expect(page.locator('body')).toContainText('IA Guard')
  await expect(page.locator('body')).toContainText('Astrova')
  await expect(page.locator('body')).not.toContainText(/solis/i)
  await expect(page.locator('body')).not.toContainText(/amazon|wan ?hai|\bibm\b/i)
  const sector = await page.goto('/es/casos/plataformas')
  expect(sector?.status()).toBeLessThan(400)
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.locator('#proyecto-01')).toContainText('Estimado:')
  const english = await page.goto('/en/cases/platforms')
  expect(english?.status()).toBeLessThan(400)
  await expect(page.locator('h1')).toHaveCount(1)
  await expect(page.locator('#proyecto-01')).toContainText('Estimated:')
})

test('home hero does not overflow or cover its own text', async ({ page }) => {
  /* 24 viewports, cada uno con su espera de 1 s. En local WebKit tarda ~131 s;
     en el runner de CI esa misma pasada supera los 180 s y el corte cae en
     document.fonts.ready, aunque las fuentes sí terminan de cargar. */
  test.setTimeout(300_000)
  const widths = [320, 360, 375, 390, 414, 768, 834, 1024, 1280, 1440, 1920]
  const heights = [640, 800, 1080]
  for (const width of widths) {
    for (const height of heights) {
      if (width >= 1024 && height === 640) continue
      if (width < 768 && height === 1080) continue
      await page.setViewportSize({ width, height })
      await page.goto('/es', { waitUntil: 'commit' })
      const pair = () => {
        const h1 = document.querySelector('.hero-screen h1.hero-offer')?.getBoundingClientRect()
        const lead = document.querySelector('.hero-screen .saas-lead')?.getBoundingClientRect()
        const gap = h1 && lead && h1.height > 8 ? lead.top - h1.bottom : -1
        return { gap, text: document.querySelector('.hero-stats li:last-child strong .r10-sr')?.textContent || '' }
      }
      const early = await page.evaluate(pair)
      expect(early.gap, `${width}x${height} headline overlaps lead at t=0`).toBeGreaterThanOrEqual(8)
      expect(early.text, `${width}x${height} stat not final at t=0`).toBe('USD 150K')
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(1000)
      const fit = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth - window.innerWidth
        const copy = document.querySelector('.saas-hero-copy')?.getBoundingClientRect()
        const visual = document.querySelector('.hero-screen .hero-studio')?.getBoundingClientRect()
        const h1 = document.querySelector('.hero-screen h1.hero-offer')?.getBoundingClientRect()
        const lead = document.querySelector('.hero-screen .saas-lead')?.getBoundingClientRect()
        const gap = h1 && lead && h1.height > 8 ? lead.top - h1.bottom : -1
        const money = document.querySelector('.hero-stats li:last-child strong')
        const moneyBox = money?.getBoundingClientRect()
        const overlaps =
          !!copy &&
          !!visual &&
          copy.width > 0 &&
          visual.width > 0 &&
          !(
            copy.right <= visual.left + 1 ||
            visual.right <= copy.left + 1 ||
            copy.bottom <= visual.top + 1 ||
            visual.bottom <= copy.top + 1
          )
        const clipped = money
          ? money.scrollWidth - money.clientWidth > 1 ||
            (moneyBox ? moneyBox.right > window.innerWidth + 1 : false)
          : true
        const calc = document.querySelector('.pv-calc-big .pv-num')
        const calcCut = calc
          ? calc.getBoundingClientRect().height < 8 || calc.scrollHeight - calc.clientHeight > 2
          : true
        const title = document.querySelector('#calc-title')
        const titleBox = title?.getBoundingClientRect()
        const titleSeen =
          title && titleBox && titleBox.top < window.innerHeight && titleBox.bottom > 0
            ? Number(getComputedStyle(title).opacity) < 0.99 || title.querySelector('.word-rise') !== null
            : false
        return { overflow, overlaps, clipped, text: money?.querySelector('.r10-sr')?.textContent || '', calcCut, gap, titleSeen }
      })
      expect(fit.gap, `${width}x${height} headline overlaps lead after settle`).toBeGreaterThanOrEqual(8)
      expect(fit.overflow, `${width}x${height} overflow`).toBeLessThanOrEqual(1)
      expect(fit.overlaps, `${width}x${height} text covered by visual`).toBe(false)
      expect(fit.clipped, `${width}x${height} USD 150K clipped`).toBe(false)
      expect(fit.calcCut, `${width}x${height} calculator result clipped`).toBe(false)
      expect(fit.titleSeen, `${width}x${height} calculator heading hidden`).toBe(false)
      expect(fit.text).toBe('USD 150K')
    }
  }
})

test('home keeps the studio portrait as the hero image and a scroll story', async ({ page }) => {
  await page.goto('/es')
  const portrait = page.locator('img.v8-hero-cut')
  await expect(portrait).toBeVisible()
  // Sharp: the browser never paints it wider than the file it downloaded.
  // r7: con srcset de descriptores w, naturalWidth viene corregido por densidad
  // (da el ancho de `sizes`, no el del archivo). Se mide el archivo real.
  const fit = await portrait.evaluate(async (img: HTMLImageElement) => {
    let natural = img.naturalWidth
    try {
      const blob = await fetch(img.currentSrc || img.src).then((r) => r.blob())
      natural = (await createImageBitmap(blob)).width
    } catch {}
    return { natural, drawn: img.getBoundingClientRect().width * window.devicePixelRatio }
  })
  // Playwright's Linux WebKit advertises image/avif but cannot decode it
  // (every AVIF, next/image included, loads with naturalWidth 0). Real Safari
  // decodes AVIF since 16, so the sharpness check only runs where it can.
  const avifDecodes = await page.evaluate(async () => {
    const im = new Image()
    im.src = '/carlos-anaya-ruiz-estudio-hombros-640.avif'
    return im.decode().then(
      () => true,
      () => false
    )
  })
  if (avifDecodes) expect(fit.natural).toBeGreaterThanOrEqual(Math.min(fit.drawn, 851) - 1)
  // Nothing floats over the face.
  await expect(page.locator('.hero-screen .vis, .hero-screen .glass-hero')).toHaveCount(0)
  await expect(page.locator('.pv-story')).toBeVisible()
  // Ronda 10: sin fotos de stock; solo dos interfaces en código junto al retrato, fuera de su cara y pecho.
  await expect(page.locator('.hero-screen .ed-print img')).toHaveCount(0)
  await expect(page.locator('.hero-screen .v8-fc')).toHaveCount(2)
  await expect(page.locator('.hero-screen .deck-card')).toHaveCount(0)
  await expect(page.locator('.bento')).toHaveCount(1)
  await expect(page.locator('.bento .bento-tile')).toHaveCount(6)
})

test('inner pages close with an ink band', async ({ page }) => {
  await page.goto('/es/servicios')
  await expect(page.locator('.route-finish')).toBeVisible()
  await page.goto('/es')
  await expect(page.locator('.route-finish')).toBeHidden()
})

test('former employers are never named, and old employer slugs redirect', async ({ page, request }) => {
  for (const path of ['/es', '/en', '/es/proyectos', '/en/projects', '/es/sobre-mi', '/es/cv', '/en/cv']) {
    await page.goto(path)
    await expect(page.locator('body'), path).not.toContainText(/amazon|wan ?hai|\bibm\b|\bsol[ií]s\b|blacknel|freelancer?\b/i)
  }
  for (const [from, to] of [
    ['/es/proyectos/wan-hai-lines', '/es/proyectos/naviera-internacional'],
    ['/en/projects/ibm', '/en/projects/multinacional-tecnologia'],
    ['/es/proyectos/amazon', '/es/proyectos/empresa-tecnologica-multinacional'],
    ['/es/proyectos/blacknel', '/es/proyectos'],
  ]) {
    const response = await request.get(from, { maxRedirects: 0 })
    expect(response.status(), from).toBe(308)
    expect(response.headers()['location'], from).toContain(to)
  }
})
