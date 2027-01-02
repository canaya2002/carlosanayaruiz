import { NextResponse } from 'next/server'

const GIF = Buffer.from('R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==', 'base64')

/**
 * Playwright espera el evento load. Los scripts de Next se retrasan para el
 * LCP simulado, así que esta imagen retiene load hasta que el arranque ya
 * hidrató. No entra en el matcher del middleware: el nombre lleva punto.
 */
export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 4200))
  return new NextResponse(GIF, {
    headers: {
      'content-type': 'image/gif',
      'cache-control': 'no-store',
    },
  })
}
