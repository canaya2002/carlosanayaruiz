import Image from 'next/image'

/** Retrato circular. El archivo de origen es 800 px, y `sizes` pide el
 *  recorte que el navegador necesita (40 CSS px, 2× y 3×). */
export function Mark() {
  return (
    <span className="logo-mark">
      <Image
        src="/carlos-anaya-ruiz.jpg"
        alt=""
        width={128}
        height={128}
        sizes="40px"
        className="logo-photo"
      />
    </span>
  )
}
