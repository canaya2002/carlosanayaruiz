'use client'

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from '@/i18n/navigation'
import { Photo } from '@/components/visuals/photo'
import type { PhotoKey } from '@/data/photos'

type Href = '/seo-tecnico' | '/desarrollo-web' | '/automatizacion-ia' | '/dashboards'

interface Slide {
  id: string
  photo: PhotoKey
  href: Href
  title: { es: string; en: string }
  note: { es: string; en: string }
  points: { es: string[]; en: string[] }
}

const SLIDES: Slide[] = [
  {
    id: 'portal',
    photo: 'show-portal',
    href: '/desarrollo-web',
    title: { es: 'Portal de clientes', en: 'Client portal' },
    note: {
      es: 'Tus clientes consultan pedidos, documentos y estatus sin escribirte.',
      en: 'Your clients check orders, documents, and status without emailing you.',
    },
    points: {
      es: ['Acceso por cliente', 'Documentos y estatus', 'Avisos automáticos'],
      en: ['Per-client access', 'Documents and status', 'Automatic notices'],
    },
  },
  {
    id: 'board',
    photo: 'show-tablero',
    href: '/dashboards',
    title: { es: 'Tablero de operación', en: 'Operations dashboard' },
    note: {
      es: 'Las cifras que sí se usan, actualizadas solas desde tus sistemas.',
      en: 'The numbers people actually use, refreshed from your systems.',
    },
    points: {
      es: ['Una sola fuente', 'Actualización diaria', 'Alertas por umbral'],
      en: ['One source of truth', 'Daily refresh', 'Threshold alerts'],
    },
  },
  {
    id: 'flow',
    photo: 'show-flujo',
    href: '/automatizacion-ia',
    title: { es: 'Automatización', en: 'Automation' },
    note: {
      es: 'De un evento a una acción: captura, valida y avisa sin copiar y pegar.',
      en: 'From an event to an action: capture, validate, and notify without copy-paste.',
    },
    points: {
      es: ['Facturas y reportes', 'Integración con tu CRM', 'Aprobación humana'],
      en: ['Invoices and reports', 'CRM integration', 'Human approval'],
    },
  },
  {
    id: 'seo',
    photo: 'show-seo',
    href: '/seo-tecnico',
    title: { es: 'SEO técnico', en: 'Technical SEO' },
    note: {
      es: 'Qué indexa Google, qué tarda y qué se arregla primero.',
      en: 'What Google indexes, what is slow, and what to fix first.',
    },
    points: {
      es: ['Core Web Vitals', 'Datos estructurados', 'Rastreo e indexación'],
      en: ['Core Web Vitals', 'Structured data', 'Crawl and indexing'],
    },
  },
]

const N = SLIDES.length
const AUTOPLAY_MS = 6000
const MOVE_MS = 560

/**
 * Carrusel con bucle infinito real: la pista lleva un clon del último antes del
 * primero y un clon del primero después del último. Al terminar la transición
 * hacia un clon, la pista salta sin transición a su gemelo real, así que la
 * vuelta del último al primero es un paso hacia adelante y nunca un rebobinado.
 * El salto no depende solo de `transitionend` (que no llega con la pestaña en
 * segundo plano o sin transición): hay un temporizador de respaldo.
 */
export function Showcase({ en }: { en: boolean }) {
  const lang = en ? 'en' : 'es'
  // pos en la pista con clones: 0 = clon del último, 1..N = reales, N+1 = clon del primero
  const [pos, setPos] = useState(1)
  const [animate, setAnimate] = useState(true)
  const [paused, setPaused] = useState(false)
  const [visible, setVisible] = useState(false)
  const [reduce, setReduce] = useState(false)
  const [drag, setDrag] = useState(0)
  const [stopped, setStopped] = useState(false)
  const [moveMs, setMoveMs] = useState(MOVE_MS)
  const busy = useRef(false)
  const posRef = useRef(1)
  const settleTimer = useRef<number | undefined>(undefined)
  const rootRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const pointer = useRef<{
    x: number
    y: number
    id: number
    w: number
    horizontal: boolean | null
    samples: { x: number; t: number }[]
  } | null>(null)

  const active = ((pos - 1 + N) % N + N) % N

  const settle = useCallback(() => {
    window.clearTimeout(settleTimer.current)
    busy.current = false
    setMoveMs(MOVE_MS)
    const current = posRef.current
    if (current <= 0 || current >= N + 1) {
      const real = current <= 0 ? N : 1
      posRef.current = real
      setAnimate(false)
      setPos(real)
    }
  }, [])

  const go = useCallback(
    (target: number) => {
      // Durante una transición se puede encadenar otro paso, salvo si la pista
      // está sobre un clon: ahí primero tiene que saltar a su gemelo real.
      if (busy.current && (posRef.current <= 0 || posRef.current >= N + 1)) return
      busy.current = true
      setAnimate(true)
      posRef.current = target
      setPos(target)
      window.clearTimeout(settleTimer.current)
      settleTimer.current = window.setTimeout(settle, (reduce ? 0 : MOVE_MS) + 80)
    },
    [reduce, settle]
  )

  const next = useCallback(() => go(pos + 1), [go, pos])
  const prev = useCallback(() => go(pos - 1), [go, pos])

  // Tras un salto sin transición, reactivarla en el frame siguiente.
  useEffect(() => {
    if (animate) return
    const frame = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)))
    return () => cancelAnimationFrame(frame)
  }, [animate])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduce(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const node = rootRef.current
    if (!node) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.35 })
    io.observe(node)
    return () => io.disconnect()
  }, [])

  // Autoavance: solo visible, sin pausa, sin movimiento reducido y con la pestaña al frente.
  useEffect(() => {
    if (reduce || paused || stopped || !visible) return
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') next()
    }, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [reduce, paused, stopped, visible, next])

  useEffect(() => () => window.clearTimeout(settleTimer.current), [])

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      next()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      prev()
    }
  }

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    pointer.current = {
      x: event.clientX,
      y: event.clientY,
      id: event.pointerId,
      w: event.currentTarget.offsetWidth || 1,
      horizontal: null,
      samples: [{ x: event.clientX, t: performance.now() }],
    }
  }
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const p = pointer.current
    if (!p || p.id !== event.pointerId) return
    const dx = event.clientX - p.x
    const dy = event.clientY - p.y
    if (p.horizontal === null && Math.abs(dx) + Math.abs(dy) > 8) {
      p.horizontal = Math.abs(dx) > Math.abs(dy)
      if (p.horizontal) viewportRef.current?.setPointerCapture(event.pointerId)
    }
    if (p.horizontal) {
      p.samples.push({ x: event.clientX, t: performance.now() })
      if (p.samples.length > 6) p.samples.shift()
      setDrag((dx / p.w) * 100)
    }
  }
  const onPointerEnd = (event: PointerEvent<HTMLDivElement>) => {
    const p = pointer.current
    pointer.current = null
    if (!p || p.id !== event.pointerId || !p.horizontal) {
      setDrag(0)
      // Un toque sobre una diapositiva vecina (coverflow) lleva a ella.
      if (p && p.id === event.pointerId && p.horizontal === null && event.type === 'pointerup') {
        const current = viewportRef.current?.querySelector<HTMLElement>('.pv-slide[data-current]')
        const box = current?.getBoundingClientRect()
        if (box && event.clientX < box.left) prev()
        else if (box && event.clientX > box.right) next()
      }
      return
    }
    const dx = event.clientX - p.x
    // Inercia: la velocidad de los últimos ~100 ms decide un lanzamiento
    // aunque el recorrido sea corto, y acorta la transición de llegada.
    const now = performance.now()
    const first = p.samples.find((sample) => now - sample.t < 110) ?? p.samples[0]!
    const velocity = (event.clientX - first.x) / Math.max(16, now - first.t)
    setDrag(0)
    const flick = Math.abs(velocity) > 0.45 && Math.abs(dx) > 24
    if (Math.abs(dx) > Math.min(80, p.w * 0.18) || flick) {
      setMoveMs(Math.round(Math.max(280, Math.min(MOVE_MS, MOVE_MS - Math.abs(velocity) * 160))))
      if (dx < 0) next()
      else prev()
    }
  }

  const track = [SLIDES[N - 1], ...SLIDES, SLIDES[0]]
  const offset = drag

  return (
    <section
      ref={rootRef}
      className="pv-section pv-carousel"
      id="trabajo"
      aria-labelledby="showcase-title"
      aria-roledescription={en ? 'carousel' : 'carrusel'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onKeyDown={onKeyDown}
    >
      <header className="pv-head pv-head-row">
        <div>
          <p className="pv-eyebrow">{en ? 'What I build' : 'Lo que construyo'}</p>
          <h2 id="showcase-title" className="pv-h2">
            {en ? 'Four kinds of work, one way of delivering.' : 'Cuatro tipos de trabajo, una sola forma de entregar.'}
          </h2>
        </div>
        <div className="pv-carousel-controls">
          <button
            type="button"
            className="pv-icon-btn pv-play"
            aria-pressed={stopped}
            aria-label={en ? 'Pause carousel' : 'Pausar carrusel'}
            onClick={() => setStopped((value) => !value)}
          >
            <svg className="pv-ring" viewBox="0 0 44 44" aria-hidden="true" focusable="false">
              <circle cx="22" cy="22" r="20" className="pv-ring-track" />
              <circle
                key={`${pos}-${paused}-${stopped}`}
                cx="22"
                cy="22"
                r="20"
                pathLength={1}
                className="pv-ring-run"
                data-run={!paused && !stopped && visible && !reduce ? '1' : undefined}
              />
            </svg>
            <svg className="pv-icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
              <path d={stopped ? 'M8 5.5v13l10.5-6.5z' : 'M8.5 6v12M15.5 6v12'} />
            </svg>
          </button>
          <button type="button" className="pv-icon-btn" onClick={prev} aria-label={en ? 'Previous slide' : 'Anterior'}>
            <Chevron dir="left" />
          </button>
          <button type="button" className="pv-icon-btn" onClick={next} aria-label={en ? 'Next slide' : 'Siguiente'}>
            <Chevron dir="right" />
          </button>
        </div>
      </header>

      <div
        ref={viewportRef}
        className="pv-carousel-viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        <div
          className="pv-carousel-track"
          data-animate={animate && drag === 0 && !reduce ? '1' : undefined}
          data-dragging={drag !== 0 ? '1' : undefined}
          style={{
            ['--pos' as string]: pos,
            ['--drag' as string]: `${offset}%`,
            ['--move' as string]: `${moveMs}ms`,
          }}
          onTransitionEnd={(event) => {
            if (event.target === event.currentTarget && event.propertyName === 'transform') settle()
          }}
          aria-live={paused || reduce ? 'polite' : 'off'}
        >
          {track.map((slide, index) => {
            const clone = index === 0 || index === N + 1
            const current = index === pos
            return (
              <div
                key={`${slide.id}-${index}`}
                className="pv-slide"
                role={clone ? undefined : 'group'}
                aria-roledescription={clone ? undefined : en ? 'slide' : 'diapositiva'}
                aria-label={clone ? undefined : `${index} / ${N} · ${slide.title[lang]}`}
                aria-hidden={current ? undefined : true}
                inert={!current}
                data-current={current ? '1' : undefined}
                data-near={index === pos - 1 ? 'prev' : index === pos + 1 ? 'next' : undefined}
              >
                <div className="pv-slide-copy">
                  <p className="pv-slide-index">
                    {String(((index - 1 + N) % N) + 1).padStart(2, '0')}
                    <span> / {String(N).padStart(2, '0')}</span>
                  </p>
                  <h3>{slide.title[lang]}</h3>
                  <p>{slide.note[lang]}</p>
                  <ul className="pv-checks">
                    {slide.points[lang].map((point) => (
                      <li key={point}>
                        <Check />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link href={slide.href} className="pv-link-arrow" draggable={false}>
                    {en ? 'See the service' : 'Ver el servicio'}
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
                <figure className="pv-slide-visual ed-slide-photo">
                  <span className="ed-photo-frame">
                    <Photo
                      k={slide.photo}
                      en={en}
                      sizes="(min-width: 1100px) 620px, (min-width: 1024px) 55vw, 92vw"
                    />
                  </span>
                  <figcaption>{en ? 'Illustrative photo' : 'Foto ilustrativa'}</figcaption>
                </figure>
              </div>
            )
          })}
        </div>
      </div>

      <div className="pv-dots" role="tablist" aria-label={en ? 'Choose a slide' : 'Elegir diapositiva'}>
        {SLIDES.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            role="tab"
            aria-selected={active === index}
            aria-label={slide.title[lang]}
            className="pv-dot"
            data-run={active === index && !paused && visible && !reduce ? '1' : undefined}
            onClick={() => go(index + 1)}
          >
            <span className="pv-dot-label">{slide.title[lang]}</span>
            <span className="pv-dot-bar" aria-hidden="true">
              <i key={`${pos}-${paused}`} />
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg className="pv-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
      <path d={dir === 'left' ? 'M14.5 6l-6 6 6 6' : 'M9.5 6l6 6-6 6'} />
    </svg>
  )
}

function Check() {
  return (
    <svg className="pv-icon pv-icon-check" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
      <path d="M5 12.5l4.2 4.2L19 7" />
    </svg>
  )
}
