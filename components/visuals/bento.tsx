'use client'

import { usePathname } from 'next/navigation'

const TILES = {
  es: [
    { title: 'Primera versión', body: 'Sin costo y sin compromiso. La puedes abrir antes de pagar.' },
    { title: 'Alcance cerrado', body: 'Si sirve, lo que sigue es un precio fijo, por escrito.' },
    { title: 'Portal', body: 'El expediente del cliente, en una sola pantalla.' },
    { title: 'Automatización', body: 'De un evento a una acción, con el flujo a la vista.' },
    { title: 'Menos de 24 h', body: 'Ciudad de México. Español e inglés.' },
    { title: 'En el registro', body: 'Amazon, IBM, Wan Hai Lines. PMP y Scrum Master.' },
  ],
  en: [
    { title: 'First version', body: 'No cost and no commitment. You can open it before you pay.' },
    { title: 'Closed scope', body: 'If it is useful, the next step is a fixed price, in writing.' },
    { title: 'Portal', body: 'The client file, on one screen.' },
    { title: 'Automation', body: 'From an event to an action, with the flow in view.' },
    { title: 'Within 24 h', body: 'Mexico City. Spanish and English.' },
    { title: 'On the record', body: 'Amazon, IBM, Wan Hai Lines. PMP and Scrum Master.' },
  ],
}

export function BentoGrid({ en }: { en: boolean }) {
  const tiles = en ? TILES.en : TILES.es
  return (
    <section className="bento" aria-label={en ? 'What the work includes' : 'Qué incluye el trabajo'}>
      {tiles.map((tile) => (
        <article key={tile.title} className="bento-tile tilt-card">
          <h2>{tile.title}</h2>
          <p>{tile.body}</p>
          <span className="bento-glow" aria-hidden="true" />
        </article>
      ))}
    </section>
  )
}

export function PageBento() {
  const path = usePathname() || '/'
  if (path === '/es' || path === '/en' || path === '/') return null
  return <BentoGrid en={path.startsWith('/en')} />
}
