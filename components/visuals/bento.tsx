'use client'

import { usePathname } from 'next/navigation'
import { Av } from '@/components/acme/acme'
import { isCroLandingPath, isEditorialPath } from '@/lib/cro-paths'

function Visual({ kind }: { kind: string }) {
  if (kind === 'bars') {
    return (
      <div className="bv-bars" aria-hidden="true">
        <i style={{ height: '46%' }} />
        <i style={{ height: '72%' }} />
        <i style={{ height: '58%' }} />
        <i style={{ height: '90%' }} />
      </div>
    )
  }
  if (kind === 'people') {
    return (
      <div className="bv-people" aria-hidden="true">
        <Av id="ana" size={40} ring />
        <Av id="marco" size={40} ring />
        <Av id="mei" size={40} ring />
      </div>
    )
  }
  if (kind === 'week') {
    return (
      <div className="bv-week" aria-hidden="true">
        {['L', 'M', 'X', 'J', 'V'].map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>
    )
  }
  if (kind === 'flow') {
    return (
      <div className="bv-flow" aria-hidden="true">
        <span />
        <i />
        <span />
        <i />
        <span />
      </div>
    )
  }
  if (kind === 'pin') {
    return (
      <div className="bv-pin" aria-hidden="true">
        <i />
      </div>
    )
  }
  return (
    <div className="bv-badges" aria-hidden="true">
      <span>PMP</span>
      <span>Scrum</span>
    </div>
  )
}

const TILES = {
  es: [
    { title: 'Primera versión', body: 'Sin costo. La puedes abrir antes de pagar.', kind: 'bars', size: 'tall' },
    { title: 'Portal', body: 'El expediente, en una pantalla.', kind: 'people', size: '' },
    { title: 'Menos de 24 h', body: 'Para responderte.', kind: 'week', size: '' },
    { title: 'Automatización', body: 'De un evento a una acción.', kind: 'flow', size: 'wide' },
    { title: 'ES / EN', body: 'Español e inglés, estés donde estés.', kind: 'pin', size: '' },
    { title: 'En el registro', body: 'Tec de Monterrey, PMP, Scrum Master.', kind: 'badges', size: '' },
  ],
  en: [
    { title: 'First version', body: 'No cost. You can open it before you pay.', kind: 'bars', size: 'tall' },
    { title: 'Portal', body: 'The file, on one screen.', kind: 'people', size: '' },
    { title: 'Within 24 h', body: 'To get back to you.', kind: 'week', size: '' },
    { title: 'Automation', body: 'From an event to an action.', kind: 'flow', size: 'wide' },
    { title: 'ES / EN', body: 'Spanish and English, wherever you are.', kind: 'pin', size: '' },
    { title: 'On the record', body: 'Tec de Monterrey, PMP, Scrum Master.', kind: 'badges', size: '' },
  ],
}

export function BentoGrid({ en }: { en: boolean }) {
  const tiles = en ? TILES.en : TILES.es
  return (
    <section className="bento" aria-label={en ? 'What the work includes' : 'Qué incluye el trabajo'}>
      {tiles.map((tile) => (
        <article key={tile.title} className={`bento-tile tilt-card ${tile.size}`}>
          <Visual kind={tile.kind} />
          <p className="bento-label">{tile.title}</p>
          <p>{tile.body}</p>
        </article>
      ))}
    </section>
  )
}

export function PageBento() {
  const path = usePathname() || '/'
  if (path === '/es' || path === '/en' || path === '/') return null
  if (isCroLandingPath(path) || isEditorialPath(path)) return null
  return <BentoGrid en={path.startsWith('/en')} />
}
