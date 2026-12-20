'use client'

import { useEffect, useRef } from 'react'
import { DashboardMock, FlowMock, PortalMock, SeoMock } from '@/components/home/mocks'

const STEPS = [
  {
    id: 'portal',
    word: { es: 'Portales.', en: 'Portals.' },
    line: {
      es: 'Tus clientes consultan sin escribirte.',
      en: 'Your clients check in without emailing you.',
    },
    Mock: PortalMock,
  },
  {
    id: 'flow',
    word: { es: 'Automatizaciones.', en: 'Automations.' },
    line: {
      es: 'El trabajo repetitivo se hace solo.',
      en: 'Repetitive work runs on its own.',
    },
    Mock: FlowMock,
  },
  {
    id: 'board',
    word: { es: 'Tableros.', en: 'Dashboards.' },
    line: {
      es: 'Las cifras del negocio, en una pantalla.',
      en: 'The numbers of the business, on one screen.',
    },
    Mock: DashboardMock,
  },
  {
    id: 'seo',
    word: { es: 'SEO.', en: 'SEO.' },
    line: {
      es: 'Que Google encuentre lo que vendes.',
      en: 'So Google finds what you sell.',
    },
    Mock: SeoMock,
  },
]

/**
 * Secuencia fijada SOLO en escritorio con movimiento permitido (≥ 1100 px):
 * el texto a la izquierda y la maqueta, centrada y grande, a la derecha. En
 * cualquier otro caso las cuatro escenas se apilan completas, cada una con su
 * título: nada depende de un observador para existir.
 */
export function Story({ en }: { en: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const progressRef = useRef<HTMLSpanElement>(null)
  const lang = en ? 'en' : 'es'

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const pinned = window.matchMedia('(min-width: 1100px) and (prefers-reduced-motion: no-preference)')
    let frame = 0
    let lastStep = -1

    const update = () => {
      if (!pinned.matches) return
      if (window.innerWidth < 1100) return

      const box = node.getBoundingClientRect()

      if (box.bottom <= 0 || box.top >= window.innerHeight) return

      const total = node.offsetHeight - window.innerHeight
      const progress = total <= 0 ? 1 : Math.min(1, Math.max(0, -box.top / total))

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(3)})`
      }

      const raw = progress * STEPS.length * 0.999
      const n = Math.min(STEPS.length - 1, Math.floor(raw))

      if (n !== lastStep) {
        lastStep = n
        node.dataset.step = String(n)
        node.querySelectorAll<HTMLElement>('.pv-story-scene').forEach((scene, i) => {
          scene.dataset.state = i < n ? 'past' : i === n ? 'now' : 'next'
        })
      }
    }

    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    pinned.addEventListener('change', onScroll)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      pinned.removeEventListener('change', onScroll)
    }
  }, [])

  /**
   * Clicking a word scrolls smoothly to the position inside the story section
   * that corresponds to that step's progress fraction.
   */
  const setStep = (node: HTMLElement, stepIndex: number) => {
    node.dataset.step = String(stepIndex)
    node.querySelectorAll<HTMLElement>('.pv-story-scene').forEach((scene, i) => {
      scene.dataset.state = i < stepIndex ? 'past' : i === stepIndex ? 'now' : 'next'
    })
  }

  const handleWordClick = (stepIndex: number) => {
    const node = ref.current
    if (!node) return

    if (window.innerWidth < 1100) {
      setStep(node, stepIndex)
      return
    }

    const reduced = !window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    const total = node.offsetHeight - window.innerHeight

    if (total <= 0 || reduced) {
      const scene = node.querySelectorAll<HTMLElement>('.pv-story-scene')[stepIndex]
      scene?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    const fraction = stepIndex / STEPS.length
    const targetScrollY = node.offsetTop + fraction * total
    window.scrollTo({ top: targetScrollY, behavior: 'smooth' })
  }

  return (
    <section className="pv-story" ref={ref} data-step="0" aria-labelledby="story-title">
      <div className="pv-story-pin">
        <div className="pv-story-copy">
          <p className="pv-eyebrow">{en ? 'One practice, four outcomes' : 'Una práctica, cuatro resultados'}</p>
          <h2 id="story-title" className="pv-story-words">
            {STEPS.map((step, i) => (
              <button
                key={step.id}
                type="button"
                data-i={i}
                onClick={() => handleWordClick(i)}
                style={{
                  all: 'unset',
                  cursor: 'pointer',
                  display: 'inline',
                }}
              >
                {step.word[lang]}
              </button>
            ))}
          </h2>
          <div className="pv-story-progress" aria-hidden="true">
            <span ref={progressRef} />
          </div>
          <ol className="pv-story-dots" aria-hidden="true">
            {STEPS.map((step, i) => (
              <li key={step.id} data-i={i} />
            ))}
          </ol>
          <ol className="pv-story-lines" aria-hidden="true">
            {STEPS.map((step, i) => (
              <li key={step.id} data-i={i}>
                {step.line[lang]}
              </li>
            ))}
          </ol>
        </div>
        <div className="pv-story-stage">
          <span className="pv-story-halo" aria-hidden="true" />
          {STEPS.map(({ id, word, line, Mock }, i) => (
            <div key={id} className="pv-story-scene" data-i={i} data-state={i === 0 ? 'now' : 'next'}>
              <div className="pv-story-scene-head">
                <h3>{word[lang]}</h3>
                <p>{line[lang]}</p>
              </div>
              <Mock lang={lang} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}