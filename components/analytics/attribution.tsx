'use client'

import { useEffect } from 'react'
import { getTrackingPref, TRACKING_CHANGE, trackingConsented } from '@/lib/tracking-pref'

const KEY = 'car_attr'
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'] as const

export interface AttributionData {
  landing?: string
  utm_source?: string
  utm_medium?: string
  utm_campaign?: string
  utm_term?: string
  utm_content?: string
  gclid?: string
}

/**
 * Guarda de dónde llegó la visita (UTM, gclid y landing_page) en sessionStorage,
 * porque la URL pierde la query en cuanto se navega a /contacto o /agenda.
 * Primer toque de la sesión: una visita con UTM no se pisa con otra sin ellas.
 */
let pending: Record<string, string> | null = null

export function Attribution() {
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const hit: Record<string, string> = {}
    for (const k of PARAMS) {
      const v = q.get(k)
      if (v) hit[k] = v.slice(0, 80)
    }
    hit.landing = window.location.pathname
    if (getTrackingPref() !== 'disabled') {
      const keepsFirstTouch =
        pending &&
        ('utm_source' in pending || 'gclid' in pending) &&
        !('utm_source' in hit) &&
        !('gclid' in hit)
      if (!keepsFirstTouch) pending = hit
    }

    const save = () => {
      if (getTrackingPref() === 'disabled') {
        pending = null
        return
      }
      if (!trackingConsented() || !pending) return
      const current = pending
      pending = null
      try {
        const prev = sessionStorage.getItem(KEY)
        // Una visita con UTM reemplaza a una sin ellas; una sin UTM no reemplaza.
        if (prev && !('utm_source' in current) && !('gclid' in current)) return
        sessionStorage.setItem(KEY, JSON.stringify(current))
      } catch {
        /* sessionStorage bloqueado: el formulario sigue funcionando sin atribución. */
      }
    }
    save()
    window.addEventListener(TRACKING_CHANGE, save)
    return () => window.removeEventListener(TRACKING_CHANGE, save)
  }, [])
  return null
}

/** Lee los parámetros de atribución de la sesión o de la URL actual. */
export function getAttribution(): AttributionData {
  if (typeof window === 'undefined') return {}
  const out: AttributionData = {}
  try {
    if (pending && getTrackingPref() !== 'disabled') Object.assign(out, pending)
    const raw = getTrackingPref() === 'disabled' ? null : sessionStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, string>
      if (parsed.landing) out.landing = String(parsed.landing).slice(0, 160)
      for (const k of PARAMS) {
        if (parsed[k]) out[k] = String(parsed[k]).slice(0, 80)
      }
    }
    const q = new URLSearchParams(window.location.search)
    for (const k of PARAMS) {
      const v = q.get(k)
      if (v) out[k] = v.slice(0, 80)
    }
    if (!out.landing) out.landing = window.location.pathname.slice(0, 160)
  } catch {
    out.landing = window.location.pathname.slice(0, 160)
  }
  return out
}

/** Texto corto para el campo «origen» del formulario. */
export function attributionLabel(): string {
  const a = getAttribution()
  const parts = [
    a.landing ? `landing=${a.landing}` : '',
    ...PARAMS.filter((k) => a[k]).map((k) => `${k}=${a[k]}`),
  ].filter(Boolean)
  return parts.join(' ')
}
