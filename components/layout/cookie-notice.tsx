'use client'

import { useEffect, useState } from 'react'
import {
  clearTrackingData,
  getTrackingPref,
  setTrackingPref,
  type TrackingPref,
} from '@/lib/tracking-pref'

const OPEN_EVENT = 'car:open-cookie-preferences'

export function CookieNotice({ locale }: { locale: string }) {
  const en = locale === 'en'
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
    const sync = (event: StorageEvent) => {
      if (event.key === 'car_tracking_pref') window.location.reload()
    }
    window.addEventListener(OPEN_EVENT, show)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(OPEN_EVENT, show)
      window.removeEventListener('storage', sync)
    }
  }, [])

  if (!open) return null

  const choose = (value: 'accepted' | 'disabled') => {
    const before = getTrackingPref()
    if (!setTrackingPref(value)) {
      if (value === 'disabled') {
        clearTrackingData()
        setError(true)
        return
      }
      setOpen(false)
      return
    }
    setPref(value)
    setOpen(false)
    if (value === 'disabled') {
      clearTrackingData()
      window.location.reload()
    } else if (before === 'disabled') {
      window.location.reload()
    }
  }

  const href = en ? '/en/privacy#cookies' : '/es/privacidad#cookies'
  return (
    <section
      aria-label={en ? 'Cookie notice' : 'Aviso de cookies'}
      className="fixed inset-x-3 bottom-24 z-[60] max-h-[60vh] overflow-y-auto border border-hairline-strong bg-ground p-4 text-ink shadow-lg md:inset-x-auto md:bottom-4 md:left-4 md:max-w-md"
    >
      <p className="text-sm leading-relaxed">
        {en
          ? 'This site uses cookies, pixels and web beacons from Google, Meta and TikTok, which collect browsing data to measure visits and for advertising. They load automatically unless you disable tracking. You can also block or delete them in your browser settings. '
          : 'Este sitio usa cookies, píxeles y balizas web de Google, Meta y TikTok, que recaban datos de navegación para medir visitas y para publicidad. Se cargan automáticamente si no desactivas el rastreo. También puedes bloquearlos o eliminarlos desde la configuración de tu navegador. '}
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
            ? 'Your browser did not allow us to save this choice. Block cookies in your browser settings. '
            : 'Tu navegador no permitió guardar esta elección. Bloquea las cookies desde su configuración. '}
          <button type="button" className="underline" onClick={() => setOpen(false)}>
            {en ? 'Close' : 'Cerrar'}
          </button>
        </p>
      ) : null}
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choose('disabled')}
          className="min-h-11 border border-hairline-strong px-4 text-sm text-ink hover:bg-ground-tint"
        >
          {en ? 'Disable tracking' : 'Desactivar rastreo'}
        </button>
        <button
          type="button"
          onClick={() => choose('accepted')}
          className="min-h-11 border border-hairline-strong px-4 text-sm text-ink hover:bg-ground-tint"
        >
          {en ? 'Accept' : 'Aceptar'}
        </button>
      </div>
    </section>
  )
}

export function CookiePreferencesButton({ locale }: { locale: string }) {
  return (
    <button
      type="button"
      className="underline underline-offset-2 hover:text-ink"
      onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}
    >
      {locale === 'en' ? 'Cookie preferences' : 'Preferencias de cookies'}
    </button>
  )
}
