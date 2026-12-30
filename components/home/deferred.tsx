'use client'

import dynamic from 'next/dynamic'

/**
 * Piezas DECORATIVAS de la portada que no viajan en el HTML inicial.
 *
 * Las dos van en `aria-hidden`, están en posición absoluta (montarlas no mueve
 * nada: CLS 0) y el CSS las apaga en móvil. Como viven dentro de un
 * `<HydrateNear>`, su código tampoco se pide hasta que el bloque se acerca.
 * Nada con texto indexable, enlaces o encabezados puede entrar aquí.
 */
export const FinishDeckLazy = dynamic(
  () => import('@/components/acme/finish-deck').then((m) => m.FinishDeck),
  { ssr: false }
)

export const InkVisualLazy = dynamic(
  () => import('@/components/visuals/scenes').then((m) => m.Visual),
  { ssr: false }
)
