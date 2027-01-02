import { NextResponse } from 'next/server'
import { sendLead } from '@/lib/contact'

export async function POST(request: Request) {
  const started = Date.now()
  const body = (await request.json().catch(() => null)) as Record<string, string> | null
  if (!body) return NextResponse.json({ ok: false, error: 'datos-invalidos' }, { status: 400 })

  const result = await sendLead(
    {
      nombre: String(body.nombre ?? ''),
      email: String(body.email ?? ''),
      asunto: 'Deal Registration',
      sitio: String(body.empresa ?? ''),
      mensaje: String(body.mensaje ?? ''),
      origen: 'deal-registration',
      locale: body.locale === 'en' ? 'en' : 'es',
    },
    String(body.company_website ?? '')
  )

  const elapsedMs = Date.now() - started
  if (result !== 'ok') {
    return NextResponse.json({ ok: false, error: result, elapsedMs }, { status: result === 'sin-configurar' ? 503 : 400 })
  }
  return NextResponse.json({ ok: true, elapsedMs, within90s: elapsedMs < 90_000 })
}
