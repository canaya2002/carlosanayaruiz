'use client'

import { useEffect, useRef } from 'react'

const TILES = [
  { id: 'wa', es: 'WhatsApp sin control', en: 'WhatsApp with no owner' },
  { id: 'xl', es: 'Excel duplicado', en: 'Duplicated Excel' },
  { id: 'erp', es: 'CONTPAQi aislado', en: 'CONTPAQi on its own' },
  { id: 'cfdi', es: 'CFDI y cobranza', en: 'CFDI and collections' },
] as const

export function ChaosBoard({ en }: { en: boolean }) {
  const root = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const node = root.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let killed = false
    let instances: { kill: () => void }[] = []
    const start = () => {
      node.removeEventListener('pointerdown', start)
      void Promise.all([import('gsap'), import('gsap/Draggable'), import('gsap/InertiaPlugin')]).then(
        ([gsapMod, dragMod, inertiaMod]) => {
          if (killed || !root.current) return
          const gsap = gsapMod.default
          const Draggable = dragMod.Draggable
          gsap.registerPlugin(Draggable, inertiaMod.InertiaPlugin)
          instances = Draggable.create(root.current.querySelectorAll('.v6-tile'), {
            type: 'x,y',
            inertia: true,
            bounds: root.current,
          })
        }
      )
    }
    node.addEventListener('pointerdown', start, { once: true })
    return () => {
      killed = true
      node.removeEventListener('pointerdown', start)
      instances.forEach((item) => item.kill())
    }
  }, [])

  return (
    <section className="v6-chaos" aria-labelledby="v6-chaos-title">
      <p className="v6-kicker">{en ? '(Operation)' : '(Operación)'}</p>
      <h2 id="v6-chaos-title">{en ? 'From operational chaos to a system' : 'Del caos operativo al sistema'}</h2>
      <ol className="v6-tiles" ref={root}>
        {TILES.map((tile) => (
          <li key={tile.id} className="v6-tile">
            {en ? tile.en : tile.es}
          </li>
        ))}
      </ol>
      <ol className="v6-arch">
        <li>{en ? 'Intake' : 'Entrada'}</li>
        <li>{en ? 'Rules' : 'Reglas'}</li>
        <li>ERP</li>
        <li>CFDI</li>
      </ol>
    </section>
  )
}
