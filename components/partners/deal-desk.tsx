'use client'

import { useMemo, useState } from 'react'

const MODELS = [
  {
    es: 'Referencia',
    en: 'Referral',
    detailEs: 'Tú conservas al cliente. La referencia es el 10% del primer proyecto, y solo si hay venta.',
    detailEn: 'You keep the client. The referral is 10% of the first project, and only when there is a sale.',
  },
  {
    es: 'Marca blanca',
    en: 'White label',
    detailEs: 'El mismo trabajo bajo tu marca, con alcance por escrito. Se elige antes de empezar.',
    detailEn: 'The same work under your brand, scoped in writing. We pick it before anyone starts.',
  },
  {
    es: 'Entrega compartida',
    en: 'Shared delivery',
    detailEs: 'Tu equipo lleva la relación y el nuestro la parte técnica, con un solo alcance.',
    detailEn: 'Your team holds the relationship and ours does the technical work, under one scope.',
  },
  {
    es: 'Implantación',
    en: 'Implementation',
    detailEs: 'Cuando el cliente ya tiene Odoo, CONTPAQi o un ERP y falta el puente.',
    detailEn: 'When the client already has Odoo, CONTPAQi, or an ERP and the bridge is missing.',
  },
  {
    es: 'Acompañamiento',
    en: 'Ongoing support',
    detailEs: 'Cambios pequeños cuando ya hay algo en marcha. No es la forma de pagar la primera construcción.',
    detailEn: 'Small changes once something is already running. It is not how the first build is paid.',
  },
] as const

export function DealDesk({ en }: { en: boolean }) {
  const [amount, setAmount] = useState(100000)
  const [status, setStatus] = useState('')
  const commission = useMemo(() => Math.round(amount * 0.1), [amount])

  return (
    <section className="deal-desk" aria-labelledby="deal-title">
      <p className="stamp">{en ? 'Partner desk' : 'Mesa de aliados'}</p>
      <h2 id="deal-title">{en ? 'Five ways to share the work' : 'Cinco formas de compartir el trabajo'}</h2>
      <ol className="deal-models">
        {MODELS.map((model) => (
          <li key={model.es}>
            <h3>{en ? model.en : model.es}</h3>
            <p>{en ? model.detailEn : model.detailEs}</p>
          </li>
        ))}
      </ol>

      <form
        className="deal-sim"
        onSubmit={(event) => event.preventDefault()}
        aria-labelledby="sim-title"
      >
        <h3 id="sim-title">{en ? 'Referral simulator' : 'Simulador de referencia'}</h3>
        <label>
          {en ? 'First project, MXN before VAT' : 'Primer proyecto, MXN antes de IVA'}
          <input
            type="number"
            min={0}
            step={1000}
            value={amount}
            onChange={(event) => setAmount(Number(event.target.value) || 0)}
          />
        </label>
        <p className="margin-read" data-numeric="">
          {en ? 'Referral' : 'Referencia'}: {commission.toLocaleString(en ? 'en-US' : 'es-MX')} MXN
        </p>
        <p>{en ? '10% of the first project, only if it sells.' : '10% del primer proyecto, y solo si hay venta.'}</p>
      </form>

      <form
        className="deal-form"
        action={async (formData) => {
          const response = await fetch('/api/deal-registration', {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({
              nombre: String(formData.get('nombre') ?? ''),
              email: String(formData.get('email') ?? ''),
              empresa: String(formData.get('sitio') ?? ''),
              mensaje: String(formData.get('mensaje') ?? ''),
              locale: en ? 'en' : 'es',
              company_website: String(formData.get('company_website') ?? ''),
            }),
          })
          const payload = (await response.json().catch(() => null)) as { ok?: boolean; within90s?: boolean } | null
          setStatus(
            payload?.ok
              ? en
                ? 'Registered. Confirmation is under 90 seconds.'
                : 'Registrado. La confirmación llega en menos de 90 segundos.'
              : en
                ? 'Could not send.'
                : 'No se pudo enviar.'
          )
        }}
      >
        <h3>{en ? 'Register a deal' : 'Registrar una oportunidad'}</h3>
        <input type="hidden" name="locale" value={en ? 'en' : 'es'} />
        <input type="hidden" name="origen" value="aliados" />
        <input type="hidden" name="asunto" value={en ? 'Deal registration' : 'Registro de oportunidad'} />
        <input type="hidden" name="elapsed_ms" value="4000" />
        <input type="hidden" name="company_website" value="" />
        <label>
          {en ? 'Your name' : 'Tu nombre'}
          <input name="nombre" required minLength={2} maxLength={90} />
        </label>
        <label>
          {en ? 'Email' : 'Correo'}
          <input name="email" type="email" required />
        </label>
        <label>
          {en ? 'Client company' : 'Empresa del cliente'}
          <input name="sitio" maxLength={140} />
        </label>
        <label>
          {en ? 'What they need' : 'Qué necesitan'}
          <textarea name="mensaje" required minLength={12} maxLength={2000} />
        </label>
        <button type="submit" className="btn-primary">{en ? 'Send the registration' : 'Enviar el registro'}</button>
        <p aria-live="polite">{status}</p>
      </form>

      <p>
        <a className="link-stylus" href="/descargas/kit-ejecutivo-alianzas.pdf" download>
          {en ? 'Download the one-page kit' : 'Descargar el kit de una página'}
        </a>
      </p>
    </section>
  )
}
