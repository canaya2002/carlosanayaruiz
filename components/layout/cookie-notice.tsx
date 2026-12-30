'use client'

import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { usePathname } from 'next/navigation'
import {
  clearTrackingData,
  getTrackingPref,
  setTrackingPref,
  TRACKING_CHANGE,
  type TrackingPref,
} from '@/lib/tracking-pref'

const OPEN_EVENT = 'car:open-cookie-preferences'

export function CookieNotice({ locale }: { locale: string }) {
  const en = locale === 'en'
  const pathname = usePathname()
  const banner = useRef<HTMLElement>(null)
  const shown = useRef(false)
  const lastPath = useRef(pathname)
  const [open, setOpen] = useState(false)
  const [pref, setPref] = useState<TrackingPref>(null)
  const [error, setError] = useState(false)

  useEffect(() => {
    const current = getTrackingPref()
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPref(current)
    if (!current) setOpen(true)
    const show = () => {
      setPref(getTrackingPref())
      setOpen(true)
    }
    const change = () => setPref(getTrackingPref())
    const sync = (event: StorageEvent) => {
      if (event.key === 'car_tracking_pref' || event.key === null) window.location.reload()
    }
    window.addEventListener(OPEN_EVENT, show)
    window.addEventListener('storage', sync)
    window.addEventListener(TRACKING_CHANGE, change)
    return () => {
      window.removeEventListener(OPEN_EVENT, show)
      window.removeEventListener('storage', sync)
      window.removeEventListener(TRACKING_CHANGE, change)
    }
  }, [])

  useEffect(() => {
    if (!open) {
      shown.current = false
      return
    }
    let first = 0
    let second = 0

    const visible = () => {
      const el = banner.current
      if (!el || document.visibilityState !== 'visible') return false
      const rect = el.getBoundingClientRect()
      const style = window.getComputedStyle(el)
      return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < window.innerHeight &&
        style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0
    }
    const markShown = () => {
      if (visible()) shown.current = true
    }
    first = window.requestAnimationFrame(() => {
      second = window.requestAnimationFrame(markShown)
    })

    const proceed = () => {
      if (!shown.current || getTrackingPref() !== null) return
      setTrackingPref('continued')
    }

    const onInteraction = (event: Event) => {
      if (!event.isTrusted) return
      if (getTrackingPref() !== null) return
      if (!shown.current) return
      const raw = event.target
      const target = raw instanceof Element ? raw : raw instanceof Node ? raw.parentElement : null
      if (target?.closest('[data-cookie-notice], [data-cookie-preferences]')) return

      if (event instanceof KeyboardEvent) {
        // Allow keyboard users to reach the controls in the notice.
        if (['Tab', 'Shift', 'Control', 'Alt', 'Meta', 'Escape', 'CapsLock'].includes(event.key)) return
      }

      // Reading the privacy notice before deciding does not enable tracking.
      const link = target?.closest('a[href]')
      if (link) {
        const href = link.getAttribute('href') || ''
        try {
          const url = new URL(href, window.location.href)
          if (url.origin === window.location.origin &&
              /^\/(?:es\/privacidad|en\/privacy|en\/privacidad)\/?$/.test(url.pathname)) {
            // Mark this navigation so the route-change effect also leaves tracking off.
            privacyNavigation = true
            window.setTimeout(() => { privacyNavigation = false }, 3000)
            return
          }
        } catch {
          /* Ignore invalid links. */
        }
      }
      proceed()
    }

    const onPopState = (event: PopStateEvent) => {
      if (event.isTrusted && window.location.pathname !== lastPath.current) proceed()
    }
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        window.requestAnimationFrame(() => window.requestAnimationFrame(markShown))
      }
    }

    const types = ['click', 'auxclick', 'wheel', 'touchmove', 'keydown', 'input', 'submit']
    for (const type of types) window.addEventListener(type, onInteraction, { capture: true, passive: true })
    window.addEventListener('popstate', onPopState)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.cancelAnimationFrame(first)
      window.cancelAnimationFrame(second)
      shown.current = false
      for (const type of types) window.removeEventListener(type, onInteraction, true)
      window.removeEventListener('popstate', onPopState)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [open])

  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    if (privacyNavigation) {
      privacyNavigation = false
      return
    }
    if (shown.current && getTrackingPref() === null) setTrackingPref('continued')
  }, [pathname])

  if (!open) return null

  const choose = (value: 'accepted' | 'disabled', event: MouseEvent<HTMLButtonElement>) => {
    if (value === 'accepted' && !event.nativeEvent.isTrusted) return
    const before = getTrackingPref()
    const saved = setTrackingPref(value)
    setPref(value)
    if (value === 'disabled') {
      clearTrackingData()
      if (!saved) {
        setError(true)
        return
      }
      setOpen(false)
      if (before === 'accepted' || before === 'continued') window.location.reload()
      return
    }
    setError(false)
    setOpen(false)
  }

  const href = en ? '/en/privacy#cookies' : '/es/privacidad#cookies'
  return (
    <section
      ref={banner}
      data-cookie-notice=""
      aria-label={en ? 'Cookie notice' : 'Aviso de cookies'}
      className="fixed inset-x-3 bottom-24 z-[60] max-h-[60vh] overflow-y-auto border border-hairline-strong bg-ground p-4 text-ink shadow-lg md:inset-x-auto md:bottom-4 md:left-4 md:max-w-md"
    >
      <p className="text-sm leading-relaxed">
        {en
          ? 'This site uses cookies, pixels, web beacons and browser storage. Analytics through Google Analytics 4, Google Tag Manager, Vercel Analytics and Vercel Speed Insights runs with implied consent: it activates if you click «Accept» or if, after this notice is displayed, you continue browsing by visiting another page, scrolling or interacting with the site. You can disable analytics whenever you want. The Meta and TikTok pixels involve transfers of data for advertising and activate only with your express acceptance, when you click «Accept»; scrolling or continuing to browse never activates them. «Disable tracking» permanently blocks all of these tools in this browser until you expressly enable them again. '
          : 'Este sitio usa cookies, píxeles y balizas web, y almacenamiento del navegador. La analítica de Google Analytics 4, Google Tag Manager, Vercel Analytics y Vercel Speed Insights funciona con consentimiento tácito: se activa si pulsas «Aceptar» o si, después de mostrarse este aviso, sigues navegando al visitar otra página, desplazarte o interactuar con el sitio. Puedes desactivar la analítica cuando quieras. Los píxeles de Meta y TikTok implican transferencias de datos para publicidad y solo se activan con tu aceptación expresa, al pulsar «Aceptar»; desplazarte o seguir navegando nunca los activa. «Desactivar rastreo» bloquea de forma permanente todas estas herramientas en este navegador, hasta que vuelvas a activarlas expresamente. '}
        <a href={href} className="underline underline-offset-2">
          {en ? 'Privacy notice' : 'Aviso de privacidad'}
        </a>
        .
      </p>
      {pref === 'disabled' ? (
        <p className="mt-2 text-sm">
          {en ? 'Tracking is disabled in this browser.' : 'El rastreo está desactivado en este navegador.'}
        </p>
      ) : null}
      {error ? (
        <p role="alert" className="mt-2 text-sm">
          {en
            ? 'Your browser did not allow us to save this choice. Tracking is disabled for this visit. Block cookies in your browser settings. '
            : 'Tu navegador no permitió guardar esta elección. El rastreo está desactivado en esta visita. Bloquea las cookies desde su configuración. '}
          <button type="button" className="underline" onClick={() => setOpen(false)}>
            {en ? 'Close' : 'Cerrar'}
          </button>
        </p>
      ) : null}
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={(event) => choose('disabled', event)}
          className="min-h-11 border border-hairline-strong px-4 text-sm text-ink hover:bg-ground-tint"
        >
          {en ? 'Disable tracking' : 'Desactivar rastreo'}
        </button>
        <button
          type="button"
          onClick={(event) => choose('accepted', event)}
          className="min-h-11 border border-hairline-strong px-4 text-sm text-ink hover:bg-ground-tint"
        >
          {en ? 'Accept' : 'Aceptar'}
        </button>
      </div>
    </section>
  )
}

let privacyNavigation = false

export function CookiePreferencesButton({ locale }: { locale: string }) {
  return (
    <button
      type="button"
      data-cookie-preferences=""
      className="underline underline-offset-2 hover:text-ink"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      {locale === 'en' ? 'Cookie preferences' : 'Preferencias de cookies'}
    </button>
  )
}
