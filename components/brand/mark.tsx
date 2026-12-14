import Image from 'next/image'
/**
 * LA FIRMA — «Carlos Anaya Ruiz · consultora de software».
 *
 * Wordmark tipográfico, sin avatar. La foto en un círculo junto al nombre es
 * la gramática de un perfil de freelancer; una consultora firma con su nombre
 * y su descriptor, como un despacho que lleva el nombre de su fundador.
 *
 * El descriptor va DEBAJO del nombre y no al lado: no añade ancho a la fila
 * del nav (que en xl ya va justa) y cabe en los 44 px de alto del enlace.
 * Por debajo de `sm` se oculta: a 390 px el nombre ya ocupa lo que hay.
 * Es texto real (no `aria-hidden`): el nombre accesible del enlace dice la
 * firma completa.
 */
export function Wordmark({ en }: { en: boolean }) {
  return (
    <span className="firm-mark">
      <span className="firm-name">Carlos Anaya Ruiz</span>
      <span className="firm-descriptor">
        {en ? 'Software consultancy' : 'Consultora de software'}
      </span>
    </span>
  )
}

/** Retrato circular junto al nombre, como en la producción anterior a la ronda 5. */
export function Mark() {
  return (
    <span className="logo-mark" aria-hidden="true">
      <Image
        src="/carlos-anaya-ruiz-avatar-384.webp"
        alt=""
        width={128}
        height={128}
        sizes="40px"
        className="logo-photo"
      />
    </span>
  )
}
