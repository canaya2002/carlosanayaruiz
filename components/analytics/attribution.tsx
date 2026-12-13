'use client'

import { useEffect } from 'react'

const KEY = 'car_attr'
const PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'] as const

/**
 * Guarda de dónde llegó la visita (UTM y gclid) en sessionStorage, porque la
 * URL pierde la query en cuanto se navega a /contacto. Sin esto el aviso del
 * formulario no decía si el lead vino de un anuncio, de Apollo o de un video.
 * Primer toque de la sesión: una visita con UTM no se pisa con otra sin ellas.
 * Solo vive en la pestaña y solo lo lee el formulario al enviar.
 */
export function Attribution() {
  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search)
      const hit: Record<string, string> = {}
      for (const k of PARAMS) {
        const v = q.get(k)
        if (v) hit[k] = v.slice(0, 80)
      }
      hit.landing = window.location.pathname
      // Una visita con UTM reemplaza a una sin ellas; una sin UTM no reemplaza.
      const prev = sessionStorage.getItem(KEY)
      if (prev && !('utm_source' in hit) && !('gclid' in hit)) return
      sessionStorage.setItem(KEY, JSON.stringify(hit))
    } catch {
      /* sessionStorage bloqueado: el formulario sigue funcionando sin atribución. */
    }
  }, [])
  return null
}

/** Texto corto para el campo «origen» del formulario. */
export function attributionLabel(): string {
  try {
    const raw = sessionStorage.getItem(KEY)
    if (!raw) return ''
    const a = JSON.parse(raw) as Record<string, string>
    const parts = [
      a.landing ? `landing=${a.landing}` : '',
      ...PARAMS.filter((k) => a[k]).map((k) => `${k}=${a[k]}`),
    ].filter(Boolean)
    return parts.join(' ')
  } catch {
    return ''
  }
}
