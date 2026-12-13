'use client'

import { useEffect, useState } from 'react'
import { Link } from '@/i18n/navigation'
import { Visual, type VisualKind } from '@/components/visuals/scenes'

type UiKind = 'seo' | 'portal' | 'flow' | 'board'

const SCENE: Record<UiKind, VisualKind> = {
  portal: 'portal',
  board: 'kpi',
  flow: 'pipeline',
  seo: 'lighthouse',
}

const ITEMS: {
  es: string
  en: string
  note: { es: string; en: string }
  ui: UiKind
  href: '/seo-tecnico' | '/desarrollo-web' | '/automatizacion-ia' | '/dashboards'
}[] = [
  {
    es: 'Portal de clientes',
    en: 'Client portal',
    note: { es: 'El expediente, en una pantalla.', en: 'The file, on one screen.' },
    ui: 'portal',
    href: '/desarrollo-web',
  },
  {
    es: 'Tablero',
    en: 'Dashboard',
    note: { es: 'Las cifras que sí se usan.', en: 'The numbers people actually use.' },
    ui: 'board',
    href: '/dashboards',
  },
  {
    es: 'Automatización',
    en: 'Automation',
    note: { es: 'De un evento a una acción.', en: 'From an event to an action.' },
    ui: 'flow',
    href: '/automatizacion-ia',
  },
  {
    es: 'SEO técnico',
    en: 'Technical SEO',
    note: { es: 'Qué indexa y qué tarda.', en: 'What gets indexed, and how fast.' },
    ui: 'seo',
    href: '/seo-tecnico',
  },
]

export function Showcase({ en }: { en: boolean }) {
  const [active, setActive] = useState(0)
  useEffect(() => {
    const narrow = window.matchMedia('(max-width: 1099px)')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!narrow.matches || reduce.matches) return
    const timer = window.setInterval(() => {
      if (document.querySelector('.showcase')?.getAttribute('data-lock') === '1') return
      setActive((current) => (current + 1) % ITEMS.length)
    }, 4200)
    return () => window.clearInterval(timer)
  }, [])
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-show-i]'))
    if (nodes.length === 0) return
    const root = document.querySelector('.showcase')
    let last = window.scrollY
    const onScroll = () => {
      if (Math.abs(window.scrollY - last) > 90) root?.removeAttribute('data-lock')
      last = window.scrollY
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    const observer = new IntersectionObserver(
      (entries) => {
        if (root?.getAttribute('data-lock') === '1') return
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (!visible) return
        const index = Number((visible.target as HTMLElement).dataset.showI)
        if (!Number.isNaN(index)) setActive(index)
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: [0.2, 0.6] }
    )
    nodes.forEach((node) => observer.observe(node))
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  const item = ITEMS[active]

  return (
    <section className="showcase" id="trabajo" aria-labelledby="showcase-title">
      <div className="showcase-pin">
        <div className="showcase-copy">
          <h2 id="showcase-title">{en ? 'Four kinds of work' : 'Cuatro tipos de trabajo'}</h2>
          <div className="showcase-meter" aria-hidden="true"><span /></div>
          <ol>
            {ITEMS.map((row, index) => (
              <li key={row.ui}>
                <button
                  type="button"
                  aria-pressed={active === index}
                  onPointerDown={(event) => {
                  if (event.nativeEvent.isTrusted) {
                    document.querySelector('.showcase')?.setAttribute('data-lock', '1')
                  }
                }}
                onClick={(event) => {
                  if (event.nativeEvent.isTrusted) {
                    document.querySelector('.showcase')?.setAttribute('data-lock', '1')
                  }
                  setActive(index)
                }}
                >
                  <strong>{en ? row.en : row.es}</strong>
                  <span>{en ? row.note.en : row.note.es}</span>
                </button>
                <Link href={row.href}>{en ? 'Open' : 'Abrir'}</Link>
              </li>
            ))}
          </ol>
        </div>
        <div className="showcase-stage">
          <div className="showcase-window">
            <div className="app-ui vis-host" data-kind={item.ui}>
              <Visual key={item.ui} kind={SCENE[item.ui]} en={en} />
            </div>
          </div>
        </div>
      </div>
      <div className="showcase-track" aria-hidden="true">
        {ITEMS.map((row, index) => (
          <div key={row.ui} data-show-i={index} />
        ))}
      </div>
    </section>
  )
}
