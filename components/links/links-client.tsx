'use client'

import { useEffect, useSyncExternalStore } from 'react'
import { track as trackVercel } from '@vercel/analytics'
import { Link } from '@/i18n/navigation'
import { pushDataLayer } from '@/lib/datalayer'
import { track } from '@/lib/measure'
import { WHATSAPP_URL } from '@/lib/constants'

/**
 * Islas de cliente de /enlaces (link in bio). Todo lo demás es de servidor.
 *
 * ── ORIGEN (`?src=`) ──
 * La página es estática y su canonical no lleva parámetros, así que el
 * origen se lee en el navegador: sin JS los enlaces salen con el valor por
 * omisión (`linkinbio` / «tus redes») y siguen funcionando. Nunca reordena.
 */
const SOURCES = {
  ig: 'Instagram',
  li: 'LinkedIn',
  x: 'X',
  fb: 'Facebook',
  md: 'Medium',
  gh: 'GitHub',
} as const
type Src = keyof typeof SOURCES

function readSrc(): Src | null {
  const raw = new URLSearchParams(window.location.search).get('src')?.toLowerCase()
  return raw && raw in SOURCES ? (raw as Src) : null
}

const noop = () => () => {}

/** `null` en el servidor y en la hidratación; el valor real después. */
function useSrc() {
  return useSyncExternalStore(noop, readSrc, () => null)
}

export function agendaQuery(src: string | null) {
  return {
    utm_source: src ?? 'linkinbio',
    utm_medium: 'social',
    utm_campaign: 'linkinbio',
  }
}

export function waHref(en: boolean, src: Src | null) {
  const from = src ? SOURCES[src] : en ? 'your social media' : 'tus redes'
  const text = en
    ? `Hi Carlos, I'm coming from ${from} and I'd like to explore a first version at no cost.`
    : `Hola Carlos, vengo de ${from} y quiero explorar una primera versión sin costo.`
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`
}

/** Enlace a /agenda con UTM. Los eventos de agenda los manda `LinksIsland`. */
export function AgendaLink({
  id,
  className,
  children,
  ...rest
}: {
  id: string
  className?: string
  children: React.ReactNode
  'aria-label'?: string
  tabIndex?: number
  elId?: string
}) {
  const src = useSrc()
  const { elId, ...aria } = rest
  return (
    <Link
      {...aria}
      id={elId}
      className={className}
      href={{ pathname: '/agenda', query: agendaQuery(src) }}
      data-link-id={id}
      data-link-kind="agenda"
      data-agenda-cta=""
      data-cta-location={`linkinbio-${id}`}
    >
      {children}
    </Link>
  )
}

/**
 * Enlace a WhatsApp. `click_whatsapp` lo manda el escuchador global
 * (ConversionClicks) con `data-wa-placement`; aquí no se repite.
 */
export function WaLink({
  id,
  en,
  className,
  children,
  ...rest
}: {
  id: string
  en: boolean
  className?: string
  children: React.ReactNode
  'aria-label'?: string
  tabIndex?: number
}) {
  const src = useSrc()
  return (
    <a
      {...rest}
      className={className}
      href={waHref(en, src)}
      target="_blank"
      rel="noopener"
      data-link-id={id}
      data-wa-placement={`linkinbio-${id}`}
    >
      {children}
    </a>
  )
}

/**
 * Un solo escuchador delegado: `linkinbio_click` en cada enlace con
 * `data-link-id`, más los eventos de agenda que ya manda `AgendaCta` en el
 * resto del sitio (click_agenda + schedule_click + agenda_click de Vercel).
 * También la barra fija de móvil (scroll + rAF) y el tilt del CTA en escritorio.
 */
export function LinksIsland() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-lnk]')
    if (!root) return
    const page = window.location.pathname

    const onClick = (event: MouseEvent) => {
      const a = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[data-link-id]')
      if (!a) return
      const link_id = a.dataset.linkId || 'unknown'
      const destination = (a.getAttribute('href') || '').split('?')[0]
      track('linkinbio_click', { link_id, destination, link_url: destination, location: link_id })
      if (a.dataset.linkKind === 'agenda') {
        const location = `linkinbio-${link_id}`
        trackVercel('agenda_click', { page, location })
        track('click_agenda', { page, location, cta_location: location })
        track('book_call', { method: 'agenda_cta', page, location, cta_location: location })
        pushDataLayer({ event: 'schedule_click', page, location })
      }
    }
    root.addEventListener('click', onClick, { capture: true })

    /* ── Barra fija: visible cuando el CTA salió por arriba y el pie no está en pantalla ── */
    const bar = document.getElementById('lnk-bar')
    const cta = document.getElementById('lnk-cta')
    const foot = document.getElementById('lnk-foot')
    /* No IntersectionObserver: solo avisa en transiciones, y un salto de
       scroll que pasa por encima del CTA (ancla, restauración, fling) no
       cambia su estado. Leer dos rects por frame de scroll es barato. */
    let barRaf = 0
    let onScroll = () => {}
    if (bar && cta && foot) {
      let last = ''
      const sync = () => {
        barRaf = 0
        const ctaGone = cta.getBoundingClientRect().bottom < 0
        const footIn = foot.getBoundingClientRect().top < window.innerHeight
        const show = ctaGone && !footIn ? '1' : '0'
        if (show === last) return
        last = show
        bar.dataset.show = show
        if (show === '1') {
          bar.removeAttribute('aria-hidden')
          bar.removeAttribute('inert')
        } else {
          bar.setAttribute('aria-hidden', 'true')
          bar.setAttribute('inert', '')
        }
      }
      onScroll = () => {
        if (!barRaf) barRaf = requestAnimationFrame(sync)
      }
      sync()
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll, { passive: true })
    }

    /* ── Tilt del CTA: solo puntero fino, sin movimiento reducido ── */
    const tilt = document.getElementById('lnk-tilt')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    let cleanupTilt = () => {}
    if (tilt && fine && !calm) {
      let tx = 0
      let ty = 0
      let x = 0
      let y = 0
      let active = false
      const loop = () => {
        x += (tx - x) * 0.15
        y += (ty - y) * 0.15
        tilt.style.transform = `perspective(900px) rotateX(${y.toFixed(2)}deg) rotateY(${x.toFixed(2)}deg)`
        if (active || Math.abs(x) > 0.01 || Math.abs(y) > 0.01) {
          raf = requestAnimationFrame(loop)
        } else {
          raf = 0
          tilt.style.transform = ''
          tilt.style.willChange = ''
        }
      }
      const kick = () => {
        if (!raf) raf = requestAnimationFrame(loop)
      }
      const move = (e: PointerEvent) => {
        const r = tilt.getBoundingClientRect()
        tx = ((e.clientX - r.left) / r.width - 0.5) * 8
        ty = -((e.clientY - r.top) / r.height - 0.5) * 8
        kick()
      }
      const enter = () => {
        active = true
        tilt.style.willChange = 'transform'
      }
      const leave = () => {
        active = false
        tx = 0
        ty = 0
        kick()
      }
      tilt.addEventListener('pointerenter', enter)
      tilt.addEventListener('pointermove', move)
      tilt.addEventListener('pointerleave', leave)
      cleanupTilt = () => {
        tilt.removeEventListener('pointerenter', enter)
        tilt.removeEventListener('pointermove', move)
        tilt.removeEventListener('pointerleave', leave)
      }
    }

    return () => {
      root.removeEventListener('click', onClick, { capture: true })
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (barRaf) cancelAnimationFrame(barRaf)
      cleanupTilt()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return null
}
