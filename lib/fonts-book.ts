import { Instrument_Serif } from 'next/font/google'

/**
 * La cara recta de Instrument Serif, solo para las páginas de libros: la
 * portada impresa está compuesta en una serif de display. Vive fuera de
 * `lib/fonts.ts` porque ese módulo lo importa el layout y la precargaría en
 * todo el sitio. La itálica ya viaja con el layout (`--font-serif`).
 */
export const bookSerif = Instrument_Serif({
  subsets: ['latin'],
  display: 'swap',
  weight: '400',
  style: 'normal',
  variable: '--font-book',
  adjustFontFallback: true,
  preload: false,
})
