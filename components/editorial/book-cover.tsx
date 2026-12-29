import type { ReactNode } from 'react'
import Image from 'next/image'

/**
 * El volumen impreso: seis caras de CSS 3D y su reflejo en el plano. No tiene
 * movimiento propio; lo orienta `Book3D`. Las medidas (--w, --h, --d) viven en
 * `app/books.css`.
 *
 * Nada de `opacity`, `filter` ni `overflow` en el contenedor `preserve-3d`:
 * cualquiera de los tres aplana el volumen. Van solo en las caras.
 */
export function BookVolume({
  src,
  alt,
  spine,
  priority = false,
  sizes,
  light,
}: {
  src: string
  alt: string
  spine: string
  priority?: boolean
  sizes: string
  /** Brillo especular; lo mueve quien orienta el volumen. */
  light?: ReactNode
}) {
  const spineText = (
    <>
      <span>{spine}</span>
      <span>CARLOS ANAYA RUIZ</span>
    </>
  )
  return (
    <div className="bk3-vol">
      <span className="bk3-shadow" aria-hidden="true" />
      <span className="bk3-face bk3-back" aria-hidden="true" />
      <span className="bk3-face bk3-bottom" aria-hidden="true" />
      <span className="bk3-face bk3-top" aria-hidden="true" />
      <span className="bk3-face bk3-fore" aria-hidden="true" />
      <span className="bk3-face bk3-spine" aria-hidden="true">{spineText}</span>
      <div className="bk3-face bk3-front">
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
        {light}
      </div>
      <span className="bk3-mirror bk3-mirror-spine" aria-hidden="true">
        <span className="bk3-spine-art">{spineText}</span>
      </span>
      <span className="bk3-mirror bk3-mirror-front" aria-hidden="true">
        <span className="bk3-mirror-art">
          <Image src={src} alt="" fill sizes={sizes} />
        </span>
      </span>
    </div>
  )
}
