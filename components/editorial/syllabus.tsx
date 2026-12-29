'use client'

import { useRef, useState, type KeyboardEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { BookPart } from '@/data/books'

/**
 * Temario por partes. Todos los paneles van en el HTML (los inactivos con
 * `hidden`), así que los 14 capítulos y 3 apéndices se leen sin JavaScript.
 */
export function Syllabus({ parts, label }: { parts: BookPart[]; label: string }) {
  const [active, setActive] = useState(0)
  const [touched, setTouched] = useState(false)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const reduced = useReducedMotion()

  const select = (index: number) => {
    setTouched(true)
    setActive(index)
  }
  const onKey = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key]
    let next: number
    if (step) next = (active + step + parts.length) % parts.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = parts.length - 1
    else return
    event.preventDefault()
    select(next)
    tabs.current[next]?.focus()
  }

  return (
    <div className="bk-syllabus">
      <noscript>
        <style>{`@layer theme{.bk-panel[hidden]{display:block!important}}`}</style>
      </noscript>
      <div className="bk-tabs" role="tablist" aria-label={label} onKeyDown={onKey}>
        {parts.map((part, index) => (
          <button
            key={part.id}
            ref={(node) => {
              tabs.current[index] = node
            }}
            type="button"
            role="tab"
            id={`tab-${part.id}`}
            aria-controls={part.id}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => select(index)}
          >
            <span className="bk-tab-label">{part.label}</span>
            <span className="bk-tab-title">{part.title}</span>
            {index === active ? (
              <motion.span
                layoutId="bk-tab-mark"
                className="bk-tab-mark"
                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 34 }}
              />
            ) : null}
          </button>
        ))}
      </div>

      {parts.map((part, index) => (
        <div
          key={part.id}
          id={part.id}
          className="bk-panel"
          role="tabpanel"
          aria-labelledby={`tab-${part.id}`}
          hidden={index !== active}
        >
          <ol>
            {part.chapters.map((chapter, i) => (
              <motion.li
                key={`${chapter.mark}-${index === active}`}
                initial={touched && !reduced && index === active ? { opacity: 0, x: 18 } : false}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.055, duration: 0.42, ease: [0.22, 0.7, 0.2, 1] }}
              >
                <span className="bk-chapter-mark">{chapter.mark}</span>
                <span>{chapter.title}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  )
}
