'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { enviarMensaje, type EnvioEstado } from '@/app/[locale]/lead-action'
import { track } from '@/lib/measure'
import { fbqTrack } from '@/lib/meta'
import { Link } from '@/i18n/navigation'
import { ShortPrivacy } from '@/components/layout/short-privacy'
import { pushDataLayer } from '@/lib/datalayer'
import { attributionLabel, getAttribution } from '@/components/analytics/attribution'

/**
 * Five rows. Validation is inline and localized: the native bubble is
 * English even on /es, so the form uses noValidate and its own messages.
 * A failed Server Action request stays on this form and keeps the input.
 */

export interface LeadCopy {
  nombre: string
  email: string
  asunto: string
  asuntoHint: string
  sitio: string
  sitioHint: string
  mensaje: string
  mensajeHint: string
  submit: string
  enviando: string
  nota: string
  aviso: string
  ok: string
  invalido: string
  sinConfigurar: string
  error: string
}

/** Nadie llena este formulario en menos de esto. El servidor aplica el mismo piso. */
const MIN_FILL_MS = 2500

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function hints(locale: string) {
  const en = locale === 'en'
  return {
    nombre: en ? 'Name is required.' : 'El nombre es obligatorio.',
    emailRequired: en ? 'Email is required.' : 'El correo es obligatorio.',
    emailFormat: en
      ? 'Enter a valid email address.'
      : 'Escribe un correo con un formato válido.',
    mensaje: en ? 'A message is required.' : 'El mensaje es obligatorio.',
    sitio: en
      ? 'Enter a full URL, starting with https://.'
      : 'Escribe una URL completa, que empiece por https://.',
    network: en
      ? 'The connection failed. Your entries are still in the form.'
      : 'Falló la conexión. Tus datos siguen en el formulario.',
    retry: en ? 'Try again' : 'Reintentar',
  }
}

export function LeadForm({
  copy,
  locale,
  origen,
  asuntos,
}: {
  copy: LeadCopy
  locale: string
  origen: string
  asuntos: readonly string[]
}) {
  const [estado, setEstado] = useState<EnvioEstado>(null)
  const [enviando, setEnviando] = useState(false)
  const [network, setNetwork] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const base = useId()
  const mountedAt = useRef<number | null>(null)
  useEffect(() => {
    mountedAt.current = performance.now()
  }, [])
  const v = hints(locale)

  const mensaje = estado
    ? {
        ok: copy.ok,
        'datos-invalidos': copy.invalido,
        'sin-configurar': copy.sinConfigurar,
        rechazado: copy.ok,
        error: copy.error,
      }[estado]
    : null

  const listo = estado === 'ok' || estado === 'rechazado'
  const paso = listo

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const attr = attributionLabel()
    if (attr) data.set('origen', `${origen} · ${attr}`)
    const a = getAttribution()
    if (a.utm_source) data.set('utm_source', a.utm_source)
    if (a.utm_medium) data.set('utm_medium', a.utm_medium)
    if (a.utm_campaign) data.set('utm_campaign', a.utm_campaign)
    if (a.landing) data.set('landing_page', a.landing)
    const next: Record<string, string> = {}
    const nombre = String(data.get('nombre') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const cuerpo = String(data.get('mensaje') ?? '').trim()
    const sitio = String(data.get('sitio') ?? '').trim()
    if (!nombre) next.nombre = v.nombre
    if (!email) next.email = v.emailRequired
    else if (!EMAIL.test(email)) next.email = v.emailFormat
    if (!cuerpo) next.mensaje = v.mensaje
    if (sitio) {
      try {
        const url = new URL(sitio)
        if (url.protocol !== 'http:' && url.protocol !== 'https:') next.sitio = v.sitio
      } catch {
        next.sitio = v.sitio
      }
    }
    setErrors(next)
    if (Object.keys(next).length > 0) {
      setNetwork(false)
      return
    }
    /* Antibot: cebo lleno o envío más rápido que una persona. Se responde como
       si hubiera salido (un error haría que el bot reintente) y no se manda
       nada: ni al servidor, ni a GA4, ni a Meta. */
    const elapsed = mountedAt.current === null ? 0 : Math.round(performance.now() - mountedAt.current)
    if (String(data.get('company_website') ?? '') !== '' || elapsed < MIN_FILL_MS) {
      setNetwork(false)
      setEstado('rechazado')
      return
    }
    data.set('elapsed_ms', String(elapsed))
    setEnviando(true)
    setNetwork(false)
    try {
      const result = await enviarMensaje(null, data)
      if (result === 'ok') {
        track('contact_form_submit_verified', { form_name: 'contact' })
        track('generate_lead', { form_name: 'contact' })
      }
      if (result === 'ok') fbqTrack('Lead', { content_name: 'contact_form' })
      setEstado(result)
      if (result === 'ok') {
        pushDataLayer({
          event: 'generate_lead',
          page: window.location.pathname,
          form: origen,
        })
      }
    } catch {
      setNetwork(true)
      setEstado(null)
    } finally {
      setEnviando(false)
    }
  }

  function field(name: 'nombre' | 'email' | 'sitio' | 'mensaje') {
    const id = `${base}-${name}`
    const err = errors[name]
    return { id, errId: `${id}-error`, err }
  }

  const nombre = field('nombre')
  const email = field('email')
  const sitio = field('sitio')
  const cuerpo = field('mensaje')

  return (
    <form noValidate onSubmit={onSubmit} className="lead-card max-w-[40rem]">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="origen" value={origen} />

      <label className="field-row" htmlFor={nombre.id}>
        <span className="field-label">{copy.nombre}</span>
        <input
          id={nombre.id}
          type="text"
          name="nombre"
          maxLength={90}
          autoComplete="name"
          className="field-input"
          disabled={listo}
          aria-invalid={nombre.err ? true : undefined}
          aria-describedby={nombre.err ? nombre.errId : undefined}
        />
        {nombre.err ? (
          <p id={nombre.errId} className="field-note" data-state="fail" role="alert">
            {nombre.err}
          </p>
        ) : null}
      </label>

      <label className="field-row" htmlFor={email.id}>
        <span className="field-label">{copy.email}</span>
        <input
          id={email.id}
          type="email"
          name="email"
          maxLength={254}
          autoComplete="email"
          inputMode="email"
          className="field-input"
          disabled={listo}
          aria-invalid={email.err ? true : undefined}
          aria-describedby={email.err ? email.errId : undefined}
        />
        {email.err ? (
          <p id={email.errId} className="field-note" data-state="fail" role="alert">
            {email.err}
          </p>
        ) : null}
      </label>

      <label className="field-row">
        <span className="field-label">
          {copy.asunto}
          <span className="field-hint">{copy.asuntoHint}</span>
        </span>
        <select name="asunto" className="field-input" disabled={listo}>
          {asuntos.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>
      </label>

      <label className="field-row" htmlFor={sitio.id}>
        <span className="field-label">
          {copy.sitio}
          <span className="field-hint">{copy.sitioHint}</span>
        </span>
        <input
          id={sitio.id}
          type="url"
          name="sitio"
          maxLength={300}
          inputMode="url"
          placeholder="https://"
          className="field-input"
          disabled={listo}
          aria-invalid={sitio.err ? true : undefined}
          aria-describedby={sitio.err ? sitio.errId : undefined}
        />
        {sitio.err ? (
          <p id={sitio.errId} className="field-note" data-state="fail" role="alert">
            {sitio.err}
          </p>
        ) : null}
      </label>

      <label className="field-row" htmlFor={cuerpo.id}>
        <span className="field-label">
          {copy.mensaje}
          <span className="field-hint">{copy.mensajeHint}</span>
        </span>
        <textarea
          id={cuerpo.id}
          name="mensaje"
          rows={5}
          maxLength={4000}
          className="field-input field-area"
          disabled={listo}
          aria-invalid={cuerpo.err ? true : undefined}
          aria-describedby={cuerpo.err ? cuerpo.errId : undefined}
        />
        {cuerpo.err ? (
          <p id={cuerpo.errId} className="field-note" data-state="fail" role="alert">
            {cuerpo.err}
          </p>
        ) : null}
      </label>

      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${base}-company-website`}>Company website</label>
        <input
          id={`${base}-company-website`}
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <ShortPrivacy locale={locale} kind="contact" className="mt-9 text-sm leading-relaxed text-ink-muted" />

      <div className="mt-5 flex flex-wrap items-baseline gap-x-8 gap-y-4">
        {!listo ? (
          <button type="submit" className="field-send" disabled={enviando}>
            {enviando ? copy.enviando : network ? `${v.retry} →` : `${copy.submit} →`}
          </button>
        ) : null}

        <p
          className="field-note max-w-[46ch]"
          data-state={network || (estado && !paso) ? 'fail' : estado ? 'pass' : undefined}
          role="status"
          aria-live="polite"
        >
          {network ? (
            v.network
          ) : mensaje ? (
            mensaje
          ) : (
            <Link className="link-stylus" href="/privacidad">
              {copy.aviso}
            </Link>
          )}
        </p>
      </div>
    </form>
  )
}
