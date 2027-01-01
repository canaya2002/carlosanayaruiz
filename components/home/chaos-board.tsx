'use client'

import { useState } from 'react'

const TILES = [
  { id: 'wa', es: 'WhatsApp sin control', en: 'WhatsApp with no owner' },
  { id: 'xl', es: 'Excel duplicado', en: 'Duplicated Excel' },
  { id: 'erp', es: 'CONTPAQi aislado', en: 'CONTPAQi on its own' },
  { id: 'cfdi', es: 'CFDI y cobranza', en: 'CFDI and collections' },
] as const

export function ChaosBoard({ en }: { en: boolean }) {
  const [ordered, setOrdered] = useState(false)
  const [drag, setDrag] = useState<string | null>(null)

  return (
    <section className="v6-chaos" aria-labelledby="v6-chaos-title">
      <p className="v6-kicker">{en ? '(Operation)' : '(Operación)'}</p>
      <h2 id="v6-chaos-title">{en ? 'From operational chaos to a system' : 'Del caos operativo al sistema'}</h2>
      <div className="v6-tiles" data-ordered={ordered ? 'true' : 'false'}>
        {TILES.map((tile, index) => (
          <button
            key={tile.id}
            type="button"
            className="v6-tile"
            draggable
            style={{ ['--i' as string]: index }}
            onDragStart={() => setDrag(tile.id)}
            onDragEnd={() => setDrag(null)}
            data-dragging={drag === tile.id ? 'true' : undefined}
          >
            {en ? tile.en : tile.es}
          </button>
        ))}
      </div>
      <button type="button" className="v6-order" onClick={() => setOrdered(true)}>
        {en ? 'Order the system in 5 days' : 'Ordenar sistema en 5 días'}
      </button>
      {ordered ? (
        <ol className="v6-arch">
          <li>{en ? 'Intake' : 'Entrada'}</li>
          <li>{en ? 'Rules' : 'Reglas'}</li>
          <li>ERP</li>
          <li>CFDI</li>
        </ol>
      ) : null}
    </section>
  )
}
