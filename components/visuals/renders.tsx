import Image from 'next/image'
import { PHOTOS, type PhotoKey } from '@/data/photos'

const FLOW = '/3d/flow-3d.jpg'

/**
 * Fondo de las bandas oscuras: una FOTO real (manos al teclado de noche,
 * Pexels — ver public/photos/CREDITS.md), no un render. Decorativa; el velo
 * de `.ink-scrim` sostiene el contraste AA del texto blanco encima.
 */
export function InkArt({
  photo = 'perfil-escritorio',
  sizes = '(min-width: 1280px) 1200px, 100vw',
}: {
  photo?: PhotoKey
  sizes?: string
}) {
  const p = PHOTOS[photo]
  return (
    <div className="ink-art" aria-hidden="true">
      <Image
        src={p.src}
        alt=""
        fill
        sizes={sizes}
        quality={75}
        placeholder="blur"
        blurDataURL={p.blur}
        className="ink-art-img"
      />
      <span className="ink-scrim" />
      {/* Ronda 6: el fondo 3D de las bandas oscuras de la producción anterior
          a la ronda 5, con su haz de luz. La foto de la ronda 5 sigue debajo. */}
      <Image
        src="/3d/ink-band-3d.jpg"
        alt=""
        fill
        sizes="100vw"
        quality={70}
        className="ink-art-img r6-ink-3d"
      />
      <span className="ink-scrim r6-ink-scrim" />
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
