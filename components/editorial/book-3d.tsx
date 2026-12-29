'use client'

import { useEffect, useRef } from 'react'
import {
  AnimatePresence,
  clamp,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { BookVolume } from './book-cover'

/** Pose de reposo: lomo a la izquierda y canto superior a la vista. */
const REST_TURN = 30
const REST_TILT = -7
const SPRING = { stiffness: 90, damping: 20, mass: 0.7 }
const EASE = [0.22, 0.7, 0.2, 1] as const

/**
 * El libro como objeto. El cursor (en toda la sección marcada con
 * `data-book-stage`) y el scroll lo giran del lomo al canto de las hojas, y la
 * luz recorre la portada con el giro. Solo cambian transform y opacity.
 *
 * En táctil y con movimiento reducido no se registra nada: queda la pose de
 * reposo, que es también la que pinta el servidor.
 */
export function Book3D({
  src,
  alt,
  spine,
  square = false,
  opening = false,
  priority = false,
  sizes = '(min-width: 1000px) 21rem, 58vw',
}: {
  src: string
  alt: string
  spine: string
  /** Edición de audiolibro: tapa cuadrada y lomo delgado. */
  square?: boolean
  /** Está en la primera pantalla: el giro empieza al bajar, no al entrar. */
  opening?: boolean
  priority?: boolean
  sizes?: string
}) {
  const scene = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const live = useMotionValue(0)
  const { scrollYProgress } = useScroll({
    target: scene,
    offset: opening ? ['start start', 'end start'] : ['start end', 'end start'],
  })

  const turnTo = useTransform(() => {
    const p = px.get()
    const scroll = scrollYProgress.get()
    const byPointer = p > 0 ? p * -68 : p * -6
    const byScroll = opening ? scroll * -62 : (0.5 - scroll) * 40
    return clamp(-38, 38, REST_TURN + live.get() * (byPointer + byScroll))
  })
  const tiltTo = useTransform(() => REST_TILT + py.get() * 5)
  const rotateY = useSpring(turnTo, SPRING)
  const rotateX = useSpring(tiltTo, SPRING)
  const lightX = useTransform(rotateY, [-38, 38], ['34%', '-34%'])
  const lightY = useTransform(rotateX, [-12, -2], ['-22%', '22%'])

  useEffect(() => {
    const node = scene.current
    if (!node || reduced) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const stage = node.closest<HTMLElement>('[data-book-stage]') ?? node
    live.set(1)
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const box = node.getBoundingClientRect()
      const x = event.clientX - (box.left + box.width / 2)
      const y = event.clientY - (box.top + box.height / 2)
      px.set(clamp(-1, 1, x / (box.width * 0.75)))
      py.set(clamp(-1, 1, y / box.height))
    }
    const rest = () => {
      px.set(0)
      py.set(0)
    }
    stage.addEventListener('pointermove', move, { passive: true })
    stage.addEventListener('pointerleave', rest)
    return () => {
      stage.removeEventListener('pointermove', move)
      stage.removeEventListener('pointerleave', rest)
      rest()
      live.set(0)
    }
  }, [reduced, live, px, py])

  const duration = reduced ? 0 : 0.8
  return (
    <div ref={scene} className="bk3">
      <AnimatePresence initial={false}>
        {/* La opacidad va aquí, por encima de la perspectiva: más adentro
            aplanaría el volumen a media transición. */}
        <motion.div
          key={src}
          className="bk3-stage"
          data-square={square || undefined}
          initial="before"
          animate="here"
          exit="after"
          variants={{ before: { opacity: 0 }, here: { opacity: 1 }, after: { opacity: 0 } }}
          transition={{ duration: duration * 0.6, ease: 'linear' }}
        >
          <motion.div className="bk3-node" style={{ rotateX }}>
            <motion.div className="bk3-node" style={{ rotateY }}>
              <motion.div
                className="bk3-node"
                variants={{
                  before: { rotateY: reduced ? 0 : 64 },
                  here: { rotateY: 0 },
                  after: { rotateY: reduced ? 0 : -64 },
                }}
                transition={{ duration, ease: EASE }}
              >
                <BookVolume
                  src={src}
                  alt={alt}
                  spine={spine}
                  sizes={sizes}
                  priority={priority}
                  light={<motion.span className="bk3-light" style={{ x: lightX, y: lightY }} aria-hidden="true" />}
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
