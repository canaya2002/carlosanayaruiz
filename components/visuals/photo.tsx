import Image from 'next/image'
import { PHOTOS, type PhotoKey } from '@/data/photos'

/**
 * Fotografía de ambiente (ver `public/photos/CREDITS.md`). Siempre por
 * next/image: AVIF/WebP, `srcset` real y `blurDataURL` de 16 px, así que el
 * hueco se pinta con el color de la foto antes de que llegue y nunca hay
 * salto de caja (`fill` dentro de un contenedor con proporción fija, o
 * `width`/`height` reales).
 *
 * Perezosa por omisión. Ninguna de estas es el LCP: el LCP es el retrato.
 */
export function Photo({
  k,
  en,
  sizes,
  className,
  fill = true,
  priority = false,
  decorative = false,
  quality = 75,
}: {
  k: PhotoKey
  en: boolean
  sizes: string
  className?: string
  fill?: boolean
  priority?: boolean
  /** La foto repite lo que dice el texto de al lado: `alt=""`. */
  decorative?: boolean
  quality?: 60 | 75
}) {
  const p = PHOTOS[k]
  const alt = decorative ? '' : p.alt[en ? 'en' : 'es']
  const common = {
    src: p.src,
    sizes,
    quality,
    className,
    placeholder: 'blur' as const,
    blurDataURL: p.blur,
    ...(priority ? { priority: true } : { loading: 'lazy' as const }),
  }
  return fill ? (
    <Image {...common} alt={alt} fill />
  ) : (
    <Image {...common} alt={alt} width={p.width} height={p.height} />
  )
}
