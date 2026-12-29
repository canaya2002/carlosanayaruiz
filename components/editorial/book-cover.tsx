'use client'

import Image from 'next/image'
import type { PointerEvent } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'

/**
 * La portada como objeto: cara, lomo y canto de hojas, inclinada hacia el
 * puntero. Solo se animan transform y opacity. En táctil o con movimiento
 * reducido se queda en su pose de reposo.
 *
 * La primera pintada no lleva animación de entrada: es el LCP.
 */
export function BookCover({
  src,
  alt,
  square = false,
  priority = false,
  sizes = '(min-width: 900px) 22rem, 70vw',
}: {
  src: string
  alt: string
  square?: boolean
  priority?: boolean
  sizes?: string
}) {
  const reduced = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const spring = { stiffness: 130, damping: 18, mass: 0.6 }
  const rotateY = useSpring(useTransform(px, [0, 1], [-28, -6]), spring)
  const rotateX = useSpring(useTransform(py, [0, 1], [9, -7]), spring)
  const lightX = useTransform(px, [0, 1], ['15%', '85%'])
  const lightY = useTransform(py, [0, 1], ['10%', '80%'])
  const glare = useMotionTemplate`radial-gradient(60% 50% at ${lightX} ${lightY}, rgb(244 241 235 / 0.2), transparent 70%)`

  const track = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    px.set((event.clientX - box.left) / box.width)
    py.set((event.clientY - box.top) / box.height)
  }
  const rest = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <div
      className="bk-scene"
      data-square={square || undefined}
      onPointerMove={track}
      onPointerLeave={rest}
    >
      <motion.div className="bk-book" style={{ rotateX, rotateY }}>
        <span className="bk-spine" aria-hidden="true" />
        <span className="bk-pages" aria-hidden="true" />
        <div className="bk-face">
          <AnimatePresence initial={false}>
            <motion.div
              key={src}
              className="bk-face-img"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.35 }}
            >
              <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />
            </motion.div>
          </AnimatePresence>
          <motion.span className="bk-glare" style={{ background: glare }} aria-hidden="true" />
        </div>
      </motion.div>
    </div>
  )
}
