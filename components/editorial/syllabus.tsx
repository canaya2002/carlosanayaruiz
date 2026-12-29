'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { BookPart } from '@/data/books'

const EASE = [0.22, 0.7, 0.2, 1] as const
const VIEW = { once: true, margin: '0px 0px -12% 0px' } as const

/**
 * Temario completo, a la vista. Cada fila entra una vez al llegar a pantalla:
 * primero se traza su regla y después sube el título. Todo va en el HTML; sin
 * JavaScript, al imprimir y con movimiento reducido, `books.css` y el
 * `<noscript>` fijan el estado final.
 */
export function Syllabus({ parts }: { parts: BookPart[] }) {
  const reduced = useReducedMotion()
  const still = { duration: 0 }

  return (
    <div className="bk-syllabus">
      <noscript>
        <style>{`.bk-enter{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      {parts.map((part) => (
        <section key={part.id} id={part.id} className="bk-part" aria-labelledby={`${part.id}-title`}>
          <motion.div
            className="bk-part-head bk-enter"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEW}
            transition={reduced ? still : { duration: 0.6, ease: EASE }}
          >
            <h3 id={`${part.id}-title`}>
              <span>{part.label}</span> {part.title}
            </h3>
          </motion.div>
          <ol>
            {part.chapters.map((chapter) => (
              <motion.li key={chapter.mark} initial="before" whileInView="here" viewport={VIEW}>
                <motion.span
                  className="bk-rule bk-enter"
                  aria-hidden="true"
                  variants={{ before: { scaleX: 0 }, here: { scaleX: 1 } }}
                  transition={reduced ? still : { duration: 0.8, ease: EASE }}
                />
                <motion.span
                  className="bk-chapter bk-enter"
                  variants={{ before: { opacity: 0, y: 16 }, here: { opacity: 1, y: 0 } }}
                  transition={reduced ? still : { duration: 0.55, delay: 0.12, ease: EASE }}
                >
                  <span className="bk-chapter-mark">{chapter.mark}</span>
                  <span>{chapter.title}</span>
                </motion.span>
              </motion.li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  )
}
