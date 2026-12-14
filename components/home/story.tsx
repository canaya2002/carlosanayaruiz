'use client'

import { useEffect, useRef } from 'react'
import { Photo } from '@/components/visuals/photo'
import type { PhotoKey } from '@/data/photos'

const STEPS = [
  {
    id: 'portal',
    photo: 'story-portal' as PhotoKey,
    word: { es: 'Portales.', en: 'Portals.' },
    line: {
      es: 'Tus clientes consultan sin escribirte.',
      en: 'Your clients check in without emailing you.',
    },
  },
  {
    id: 'flow',
    photo: 'story-flujo' as PhotoKey,
    word: { es: 'Automatizaciones.', en: 'Automations.' },
    line: {
      es: 'El trabajo repetitivo se hace solo.',
      en: 'Repetitive work runs on its own.',
    },
  },
  {
    id: 'board',
    photo: 'story-tablero' as PhotoKey,
    word: { es: 'Tableros.', en: 'Dashboards.' },
    line: {
      es: 'Las cifras del negocio, en una pantalla.',
      en: 'The numbers of the business, on one screen.',
    },
  },
  {
    id: 'seo',
    photo: 'story-seo' as PhotoKey,
    word: { es: 'SEO.', en: 'SEO.' },
    line: {
      es: 'Que Google encuentre lo que vendes.',
      en: 'So Google finds what you sell.',
    },
  },
]

/**
 * Secuencia fijada SOLO en escritorio con movimiento permitido (≥ 1100 px):
 * el texto a la izquierda y la foto a sangre como protagonista, sin maqueta. En
 * cualquier otro caso las cuatro escenas se apilan completas, cada una con su
 * título: nada depende de un observador para existir.
 */
export function Story({ en }: { en: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const lang = en ? 'en' : 'es'

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const pinned = window.matchMedia('(prefers-reduced-motion: no-preference)') /* r7: fijada también en móvil, como el antes */
    let frame = 0
    const update = () => {
      if (!pinned.matches) {
        node.style.removeProperty('--p')
        node.style.removeProperty('--sp')
        return
      }
      const box = node.getBoundingClientRect()
      const total = node.offsetHeight - window.innerHeight
      const progress = total <= 0 ? 1 : Math.min(1, Math.max(0, -box.top / total))
      node.style.setProperty('--p', progress.toFixed(3))
      const raw = progress * STEPS.length * 0.999
      const n = Math.min(STEPS.length - 1, Math.floor(raw))
      // Progreso DENTRO de la escena: alimenta la deriva 3D de la maqueta activa.
      node.style.setProperty('--sp', (raw - n).toFixed(3))
      const step = String(n)
      if (node.dataset.step !== step) {
        node.dataset.step = step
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

  return (
    <section className="pv-story" ref={ref} data-step="0" aria-labelledby="story-title">
      <div className="pv-story-pin">
        {/*
          Fijada en escritorio: una foto a sangre por resultado, apiladas, y
          solo la activa tiene opacidad (fundido de 0.9 s, compositor puro).
          El velo oscurece el lado del texto para AA. Fuera del modo fijado
          esta capa no se pinta (display: none), así que sus imágenes
          perezosas no se descargan: cada escena trae la suya arriba.
        */}
        <div className="ed-story-bg" aria-hidden="true">
          {STEPS.map((step, i) => (
            <div key={step.id} className="ed-story-bg-i" data-i={i}>
              <Photo k={step.photo} en={en} decorative sizes="100vw" />
            </div>
          ))}
          <span className="ed-story-veil" />
        </div>
        <div className="pv-story-copy">
          <p className="pv-eyebrow">{en ? 'One practice, four outcomes' : 'Una práctica, cuatro resultados'}</p>
          <h2 id="story-title" className="pv-story-words">
            {STEPS.map((step, i) => (
              <span key={step.id} data-i={i}>
                {step.word[lang]}
              </span>
            ))}
          </h2>
          <div className="pv-story-progress" aria-hidden="true">
            <span />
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
          {/* Nota 4c: la foto es la protagonista. Ya no hay maqueta de interfaz
              encima; solo este pie, texto sobre el velo. */}
          <p className="ed-story-credit">{en ? 'Illustrative photo' : 'Foto ilustrativa'}</p>
        </div>
        <div className="pv-story-stage">
          <span className="pv-story-halo" aria-hidden="true" />
          {STEPS.map(({ id, word, line, photo }, i) => (
            <div key={id} className="pv-story-scene" data-i={i} data-state={i === 0 ? 'now' : 'next'}>
              <div className="ed-scene-photo" aria-hidden="true">
                <Photo k={photo} en={en} decorative sizes="(min-width: 760px) 720px, 100vw" />
              </div>
              <div className="pv-story-scene-head">
                <h3>{word[lang]}</h3>
                <p>{line[lang]}</p>
              </div>
              <p className="ed-story-cap">{en ? 'Illustrative photo' : 'Foto ilustrativa'}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
