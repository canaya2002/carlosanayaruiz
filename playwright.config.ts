import { defineConfig, devices } from '@playwright/test'

const port = 3199

export default defineConfig({
  testDir: 'e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  retries: process.env.CI ? 1 : 0,
  use: { baseURL: `http://127.0.0.1:${port}` },
  webServer: {
    command: `npm run start -- -p ${port}`,
    url: `http://127.0.0.1:${port}/es`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
        // En Linux, si hay un bus de sesión D-Bus, GIO elige el resolvedor
        // de proxy de GNOME; sin el esquema `org.gnome.system.proxy`
        // instalado, el proceso de red de WebKit aborta y TODA navegación
        // falla con «WebKit encountered an internal error» — también contra
        // un servidor estático. No es el sitio: era la causa de los 13
        // fallos de WebKit. `dummy` = conexión directa. Inocuo en macOS.
        launchOptions: { env: { ...process.env, GIO_USE_PROXY_RESOLVER: 'dummy' } },
      },
    },
  ],
})
