'use client'

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import type { CroSolutionId } from '@/data/cro-solutions'

/**
 * v5 — héroe de las landings comerciales: retrato limpio.
 * El recorte con alfa de Carlos emerge de un aura orgánica azul→violeta
 * (sin marco, sin caja, sin tarjetas flotantes).
 *
 * Solo transform/opacity. La foto NO se anima: es el candidato a LCP.
 */

const PHOTO_FOR: Record<CroSolutionId, 'abrigo' | 'retrato'> = {
  despachos: 'abrigo',
  distribuidoras: 'retrato',
  manufactura: 'abrigo',
  'primera-version': 'retrato',
}

const PHOTOS = {
  abrigo: {
    avif: [480, 640, 880, 1120].map((w) => `/carlos-anaya-ruiz-abrigo-sin-fondo-${w}.avif ${w}w`).join(', '),
    webp: [480, 640, 880, 1120].map((w) => `/carlos-anaya-ruiz-abrigo-sin-fondo-${w}.webp ${w}w`).join(', '),
    fallback: '/carlos-anaya-ruiz-abrigo-sin-fondo-880.webp',
    w: 880,
    h: 1100,
  },
  retrato: {
    avif: [400, 640, 851, 1111].map((w) => `/carlos-anaya-ruiz-retrato-sin-fondo-${w}.avif ${w}w`).join(', '),
    webp: [400, 640, 851, 1111].map((w) => `/carlos-anaya-ruiz-retrato-sin-fondo-${w}.webp ${w}w`).join(', '),
    fallback: '/carlos-anaya-ruiz-retrato-sin-fondo-851.webp',
    w: 851,
    h: 1084,
  },
}

const SIZES = '(min-width: 1100px) 440px, (min-width: 760px) 44vw, min(20rem, calc(100vw - 2rem))'

export function CroHeroPortrait({ id, alt }: { id: CroSolutionId; alt: string }) {
  const reduced = !!useReducedMotion()
  const photo = PHOTOS[PHOTO_FOR[id]]

  const { scrollY } = useScroll()
  const auraY = useTransform(scrollY, [0, 700], [0, 26])
  const cutY = useTransform(scrollY, [0, 700], [0, -22])

  return (
    <div className="cp-wrap">
      <link rel="preload" as="image" imageSrcSet={photo.avif} imageSizes={SIZES} type="image/avif" fetchPriority="high" />
      <div className="cp-stage">
        <motion.div className="cp-layer" style={reduced ? undefined : { y: auraY }} aria-hidden="true">
          <span className="cp-aura">
            <i />
            <i />
            <i />
          </span>
          <span className="cp-beam" />
          <span className="cp-pedestal" />
        </motion.div>
        <motion.div className="cp-layer cp-pic" style={reduced ? undefined : { y: cutY }}>
          <picture>
            <source srcSet={photo.avif} sizes={SIZES} type="image/avif" />
            <source srcSet={photo.webp} sizes={SIZES} type="image/webp" />
            <img
              src={photo.fallback}
              width={photo.w}
              height={photo.h}
              alt={alt}
              className="cp-cut"
              loading="eager"
              decoding="async"
              fetchPriority="high"
            />
          </picture>
        </motion.div>
      </div>
    </div>
  )
}
