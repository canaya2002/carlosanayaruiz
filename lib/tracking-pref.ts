export const TRACKING_PREF = 'car_tracking_pref'
export type TrackingChoice = 'accepted' | 'continued' | 'disabled'
export type TrackingPref = TrackingChoice | null
export const TRACKING_CHANGE = 'car:tracking-change'

let fallback: TrackingPref = null

export function getTrackingPref(): TrackingPref {
  if (typeof window === 'undefined') return null
  if (fallback !== null) return fallback
  try {
    const v = window.localStorage.getItem(TRACKING_PREF)
    return v === 'accepted' || v === 'continued' || v === 'disabled' ? v : null
  } catch {
    return null
  }
}

export function trackingConsented(): boolean {
  const pref = getTrackingPref()
  return pref === 'accepted' || pref === 'continued'
}

/** Transferencias publicitarias: solo con aceptación expresa en el aviso. */
export function advertisingConsented(): boolean {
  return getTrackingPref() === 'accepted'
}

export function setTrackingPref(value: TrackingChoice): boolean {
  let saved = false
  try {
    window.localStorage.setItem(TRACKING_PREF, value)
    saved = window.localStorage.getItem(TRACKING_PREF) === value
  } catch {
    saved = false
  }
  fallback = saved ? null : value
  window.dispatchEvent(new Event(TRACKING_CHANGE))
  return saved
}

export function clearTrackingData(): void {
  const prefixes = ['_ga', '_gid', '_gat', '_gcl', '_fbp', '_fbc', '_ttp', '_tt_', 'ttcsid']
  try {
    const host = window.location.hostname
    const parts = host.split('.')
    const base = parts.length >= 2 ? parts.slice(-2).join('.') : host
    const domains = ['', host, '.' + host, base, '.' + base]
    for (const item of document.cookie.split(';')) {
      const name = item.split('=')[0].trim()
      if (!prefixes.some((p) => name === p || name.startsWith(p))) continue
      for (const domain of domains) {
        document.cookie =
          name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (domain ? '; domain=' + domain : '')
      }
    }
  } catch {
    /* El navegador no permite leer cookies. */
  }
  try {
    window.localStorage.removeItem('__va_attribution')
  } catch {
    /* Sin almacenamiento local. */
  }
  try {
    window.sessionStorage.removeItem('car_attr')
  } catch {
    /* Sin almacenamiento de sesión. */
  }
}
