import Image from 'next/image'
import type { PhotoKey } from '@/data/photos'

const FLOW = '/3d/flow-3d.jpg'

/**
 * Fondo de las bandas oscuras (ronda 8): sin fotos. Malla de luz azul-morada
 * que respira, rejilla en perspectiva que avanza y un haz de luz: todo CSS,
 * nítido a cualquier tamaño y sin bytes de imagen. `photo` se ignora (la API
 * se conserva para no tocar a quien la llama).
 */
export function InkArt(_props: { photo?: PhotoKey; sizes?: string } = {}) {
  void _props
  return (
    <div className="ink-art v8-ink" aria-hidden="true">
      <span className="v8-ink-mesh">
        <i />
        <i />
        <i />
      </span>
      <span className="v8-ink-grid" />
      <span className="ink-beam" />
    </div>
  )
}

export function FlowArt({ sizes = '(min-width: 900px) 420px, 92vw' }: { sizes?: string }) {
  return (
    <figure className="flow-art">
      <Image
        src={FLOW}
        alt=""
        width={1024}
        height={1024}
        sizes={sizes}
        quality={75}
        className="flow-plate"
      />
      <svg className="flow-lines" viewBox="0 0 100 100" aria-hidden="true">
        <path d="M30 34 C 42 36, 54 33, 68 32" />
        <path d="M30 38 C 28 50, 28 58, 32 68" />
        <path d="M70 38 C 74 50, 74 58, 70 66" />
        <path d="M34 72 C 46 70, 56 72, 66 70" />
      </svg>
    </figure>
  )
}
