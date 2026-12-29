'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Photo } from '@/components/visuals/photo'
import type { PhotoKey } from '@/data/photos'
import { isCroLandingPath, isEditorialPath } from '@/lib/cro-paths'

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

const OWN_PROCESS = [
  '/servicios', '/services', '/dashboards', '/automatizacion-ia', '/ai-automation',
  '/seo-tecnico', '/technical-seo', '/desarrollo-web', '/web-development',
  '/desarrollador-python', '/integraciones-api-erp', '/portal-de-clientes',
  '/consultora-de-software-mexico', '/desarrollador-freelance-mexico',
  '/blog/automatizar-facturacion-cfdi-4-0', '/blog/chatbot-whatsapp-empresas',
]

export function PageJourney() {
  const path = usePathname() || '/'
  const [active, setActive] = useState(0)

  if (path === '/es' || path === '/en' || path === '/') return null

  const bare = path.replace(/^\/(es|en)(?=\/|$)/, '') || '/'
  if (OWN_PROCESS.includes(bare) || isCroLandingPath(path) || isEditorialPath(path)) return null

  const en = path.startsWith('/en')
  const i = en ? 1 : 0

  return (
    <section className="r7-journey" aria-labelledby="r7-journey-title">
      <div className="r7-journey-inner">
        <header className="r7-journey-head">
          <p className="pv-eyebrow">{en ? 'How it works' : 'Cómo funciona'}</p>
          <h2 id="r7-journey-title" className="pv-h2">
            {en
              ? 'From the call to a version you can open, in 5 business days.'
              : 'De la llamada a una versión que puedes abrir, en 5 días hábiles.'}
          </h2>
          <div className="r7-journey-bar" aria-hidden="true">
            <i style={{ transform: `scaleX(${(active + 1) / STEPS.length})` }} />
          </div>
        </header>

        <div className="r7-journey-stage">
          <ol className="r7-journey-steps">
            {STEPS.map((s, k) => (
              <li key={s.photo}>
                <button
                  type="button"
                  className="r7-journey-step"
                  data-k={k}
                  data-active={active === k ? '1' : undefined}
                  aria-pressed={active === k}
                  onClick={() => setActive(k)}
                  onMouseEnter={() => setActive(k)}
                >
                  <span className="r7-journey-num">{String(k + 1).padStart(2, '0')}</span>
                  <div>
                    <p className="r7-journey-day">{s.day[i]}</p>
                    <h3>{s.title[i]}</h3>
                    <p>{s.body[i]}</p>
                  </div>
                </button>
              </li>
            ))}
          </ol>

          <div className="r7-journey-photos" aria-hidden="true">
            <span className="r7-journey-photo r7-journey-photo-active">
              <Photo
                k={STEPS[active].photo}
                en={en}
                sizes="(min-width: 900px) 560px, 92vw"
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}