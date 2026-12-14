'use client'

import { usePathname } from 'next/navigation'
import { Photo } from '@/components/visuals/photo'
import type { PhotoKey } from '@/data/photos'

const STEPS: { photo: PhotoKey; day: [string, string]; title: [string, string]; body: [string, string] }[] = [
  {
    photo: 'perfil-escritorio',
    day: ['Día 1', 'Day 1'],
    title: ['Llamada de 15 minutos', '15-minute call'],
    body: ['Nos cuentas qué quieres construir, en una frase.', 'You tell us what you want built, in one sentence.'],
  },
  {
    photo: 'hero-almacen',
    day: ['Días 2 y 3', 'Days 2 and 3'],
    title: ['Tu proceso', 'Your process'],
    body: ['Trabajamos con tus datos y tus pasos reales, no con una plantilla.', 'We work with your real data and steps, not a template.'],
  },
  {
    photo: 'hero-laptop',
    day: ['Día 4', 'Day 4'],
    title: ['Construcción y ajustes', 'Build and adjustments'],
    body: ['Carlos dirige el proyecto y lo revisamos contigo mientras avanza.', 'Carlos leads the project, and you review it together as it moves.'],
  },
  {
    photo: 'show-portal',
    day: ['Día 5', 'Day 5'],
    title: ['Primera versión, sin costo', 'First version, at no cost'],
    body: ['La abres y la pruebas. Precio cerrado solo si te gusta.', 'You open it and try it. Closed price only if you like it.'],
  },
]

/**
 * Ronda 7: sección compartida de todas las páginas internas. Al bajar, queda
 * fija y los cuatro pasos cambian solos con el scroll (fotos, número y
 * barra de avance), sin botones. Sin soporte de animaciones ligadas al
 * scroll, o con movimiento reducido, los pasos se ven uno debajo de otro.
 */
export function PageJourney() {
  const path = usePathname() || '/'
  if (path === '/es' || path === '/en' || path === '/') return null
  // Páginas que ya explican el proceso con su propia sección: una sola por página.
  const OWN_PROCESS = [
    '/servicios', '/services', '/dashboards', '/automatizacion-ia', '/ai-automation',
    '/seo-tecnico', '/technical-seo', '/desarrollo-web', '/web-development',
    '/desarrollador-python-freelance', '/integraciones-api-erp', '/portal-de-clientes',
    '/blog/automatizar-facturacion-cfdi-4-0', '/blog/chatbot-whatsapp-empresas',
  ]
  const bare = path.replace(/^\/(es|en)(?=\/|$)/, '') || '/'
  if (OWN_PROCESS.includes(bare)) return null
  const en = path.startsWith('/en')
  const i = en ? 1 : 0
  return (
    <section className="r7-journey" aria-labelledby="r7-journey-title">
      <div className="r7-journey-pin">
        <div className="r7-journey-inner">
          <header className="r7-journey-head">
            <p className="pv-eyebrow">{en ? 'How it works' : 'Cómo funciona'}</p>
            <h2 id="r7-journey-title" className="pv-h2">
              {en ? 'From the call to a version you can open, in 5 business days.' : 'De la llamada a una versión que puedes abrir, en 5 días hábiles.'}
            </h2>
            <div className="r7-journey-bar" aria-hidden="true">
              <i />
            </div>
          </header>
          <div className="r7-journey-stage">
            <ol className="r7-journey-steps">
              {STEPS.map((s, k) => (
                <li key={s.photo} className="r7-journey-step" data-k={k}>
                  <span className="r7-journey-num">{String(k + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="r7-journey-day">{s.day[i]}</p>
                    <h3>{s.title[i]}</h3>
                    <p>{s.body[i]}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="r7-journey-photos" aria-hidden="true">
              {STEPS.map((s, k) => (
                <span key={s.photo} className="r7-journey-photo" data-k={k}>
                  <Photo k={s.photo} en={en} sizes="(min-width: 900px) 520px, 92vw" />
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
