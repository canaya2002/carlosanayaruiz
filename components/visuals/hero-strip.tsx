import { Photo } from '@/components/visuals/photo'
import type { PhotoKey } from '@/data/photos'

/**
 * Ronda 7: franja de fotos reales bajo el hero de blog, recursos y contacto.
 * Tres fotos con profundidad; al bajar, cada una se desplaza a distinta
 * velocidad (scroll-driven CSS). Sin botones.
 */
export function HeroStrip({ en, photos, caption }: { en: boolean; photos: [PhotoKey, PhotoKey, PhotoKey]; caption?: [string, string] }) {
  return (
    <div className="r7-strip" aria-label={caption ? caption[en ? 1 : 0] : undefined}>
      {photos.map((k, i) => (
        <figure key={k} className="r7-strip-item" data-k={i}>
          <Photo k={k} en={en} sizes="(min-width: 900px) 420px, 70vw" />
        </figure>
      ))}
      {caption ? <p className="r7-strip-cap">{caption[en ? 1 : 0]}</p> : null}
    </div>
  )
}
