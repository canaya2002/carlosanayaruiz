import { expect, test } from '@playwright/test'

const VENDORS = [/Smartlead/i, /Zapmail/i, /MillionVerifier/i]

test('every route SSR HTML omits the three prospecting vendor names', async ({ request, baseURL }) => {
  test.setTimeout(180_000)
  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.ok()).toBeTruthy()
  const xml = await sitemap.text()
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
    match[1]
      .replace('https://www.carlosanayaruiz.com', baseURL || '')
      .replace('https://carlosanayaruiz.com', baseURL || '')
  )
  expect(urls.length).toBeGreaterThan(10)

  for (const url of urls) {
    const response = await request.get(url)
    expect(response.ok(), url).toBeTruthy()
    const html = await response.text()
    for (const vendor of VENDORS) {
      expect(html, `${vendor} in ${url}`).not.toMatch(vendor)
    }
  }
})
