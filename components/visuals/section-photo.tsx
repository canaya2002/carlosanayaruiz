import { Photo } from '@/components/visuals/photo'
import type { PhotoKey } from '@/data/photos'

/**
 * La foto del margen derecho de una sección de texto (≥ 1100 px; debajo, va
 * después del texto a todo el ancho). Llena la mitad de la hoja que en las
 * páginas internas quedaba vacía junto a una columna de 68ch. Ambiente,
 * nunca «un cliente»: por eso el pie dice «Interfaz de ejemplo».
 */
export function SectionPhoto({ k, en, className = '' }: { k: PhotoKey; en: boolean; className?: string }) {
  return (
    <figure className={`ed-split-photo ${className}`}>
      <span className="ed-photo-frame">
        <Photo k={k} en={en} sizes="(min-width: 1100px) 30vw, 92vw" />
      </span>
      <figcaption>{en ? 'Example interface' : 'Interfaz de ejemplo'}</figcaption>
    </figure>
  )
}
