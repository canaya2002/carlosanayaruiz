'use client'

import { useId, useState } from 'react'
import { pedirAviso, type NoticeTopic } from '@/app/[locale]/aviso-action'

/**
 * Captura de aviso. Si el envío no está conectado o falla, NO dice «listo»:
 * ofrece WhatsApp y correo con el mensaje ya escrito.
 */
export function LaunchNotice({
  topic,
  en,
  origin,
  whatsapp,
  mailto,
  privacyHref,
  detail,
}: {
  topic: NoticeTopic
  en: boolean
  origin: string
  whatsapp: string
  mailto: string
  privacyHref: string
  detail?: string
}) {
  const id = useId()
  const [state, setState] = useState<'idle' | 'sending' | 'ok' | 'invalid' | 'fallback'>('idle')

  return (
    <div className="bk-notice">
      <form
        noValidate
        aria-busy={state === 'sending'}
        onSubmit={async (event) => {
          event.preventDefault()
          const data = new FormData(event.currentTarget)
          const email = String(data.get('email') ?? '').trim()
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
            setState('invalid')
            return
          }
          setState('sending')
          try {
            const result = await pedirAviso(data)
            setState(result === 'ok' || result === 'rechazado' ? 'ok' : 'fallback')
          } catch {
            setState('fallback')
          }
        }}
      >
        <input type="hidden" name="tema" value={topic} />
        <input type="hidden" name="locale" value={en ? 'en' : 'es'} />
        <input type="hidden" name="origen" value={origin} />
        <input type="hidden" name="detalle" value={detail ?? ''} />
        <label htmlFor={id} className="bk-label">
          {en ? 'Your email' : 'Tu correo'}
        </label>
        <div className="bk-notice-row">
          <input
            id={id}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            className="bk-input"
            disabled={state === 'ok'}
            aria-invalid={state === 'invalid' || undefined}
            aria-describedby={`${id}-status`}
          />
          <button type="submit" className="bk-btn" disabled={state === 'sending' || state === 'ok'}>
            {state === 'sending'
              ? en ? 'Sending' : 'Enviando'
              : en ? 'Notify me' : 'Avisarme'}
          </button>
        </div>
        <div className="trap" aria-hidden="true">
          <label htmlFor={`${id}-org`}>Organización</label>
          <input id={`${id}-org`} name="organizacion" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </form>

      <p id={`${id}-status`} className="bk-status" aria-live="polite">
        {state === 'invalid' &&
          (en ? 'Enter a valid email address.' : 'Escribe un correo con un formato válido.')}
        {state === 'ok' &&
          (en ? 'Received. I will write to you when it is available.' : 'Recibido. Te escribo cuando esté disponible.')}
        {state === 'fallback' && (
          <>
            {en
              ? 'Your request could not be sent from here. Send it by '
              : 'No se pudo enviar desde aquí. Pídelo por '}
            <a href={whatsapp}>WhatsApp</a>
            {en ? ' or by ' : ' o por '}
            <a href={mailto}>{en ? 'email' : 'correo'}</a>.
          </>
        )}
      </p>
      <p className="bk-fine">
        {en
          ? 'Used only for this notice. It does not subscribe you to the blog. '
          : 'Se usa solo para este aviso. No te suscribe al blog. '}
        <a href={privacyHref}>{en ? 'Privacy notice' : 'Aviso de privacidad'}</a>
      </p>
    </div>
  )
}
