'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import type { CourseModule } from '@/data/teaching-courses'

/** Ruta modular: una fila por módulo, se abre una a la vez. */
export function LearningPath({ modules, en }: { modules: CourseModule[]; en: boolean }) {
  const [open, setOpen] = useState(0)
  const reduced = useReducedMotion()

  return (
    <ol className="bk-path">
      <noscript>
        <style>{`@layer theme{.bk-path-body[hidden]{display:grid!important}}`}</style>
      </noscript>
      {modules.map((module, index) => {
        const active = index === open
        return (
          <li key={module.id} data-active={active || undefined}>
            <h3>
              <button
                type="button"
                aria-expanded={active}
                aria-controls={`module-${module.id}`}
                onClick={() => setOpen(active ? -1 : index)}
              >
                <span className="bk-chapter-mark">{index + 1}</span>
                <span>{module.title}</span>
                <span className="bk-path-sign" aria-hidden="true">{active ? '−' : '+'}</span>
              </button>
            </h3>
            <motion.div
              id={`module-${module.id}`}
              className="bk-path-body"
              hidden={!active}
              key={`${module.id}-${active}`}
              initial={active && !reduced && open !== 0 ? { opacity: 0, y: -10 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 0.7, 0.2, 1] }}
            >
              <p>{module.summary}</p>
              <p className="bk-path-practice">
                <strong>{en ? 'You build: ' : 'Construyes: '}</strong>
                {module.practice}
              </p>
              <ul aria-label={en ? 'Topics' : 'Temas'}>
                {module.topics.map((topic) => (
                  <li key={topic}>{topic}</li>
                ))}
              </ul>
            </motion.div>
          </li>
        )
      })}
    </ol>
  )
}
