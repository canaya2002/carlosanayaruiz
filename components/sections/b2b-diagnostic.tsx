'use client'

import '@/app/diagnostic.css'
import { useEffect, useRef, useState } from 'react'
import { AgendaCta } from '@/components/agenda-cta'
import { WhatsAppCta } from '@/components/whatsapp-cta'
import { useDiagnosticUtm } from '@/components/sections/diagnostic-link'
import { Link } from '@/i18n/navigation'
import type { StaticPathname } from '@/i18n/routing'

/**
 * Diagnóstico B2B: giro, sistema, cuello de botella y canal. Al final propone
 * una primera versión y deja listos WhatsApp y la agenda con las respuestas.
 *
 * No hay envío ni almacenamiento: las respuestas viven en el estado de React.
 * Los eventos son los del resto del sitio y salen una sola vez cada uno:
 * `click_whatsapp` lo manda ConversionClicks (por el enlace a wa.me) y
 * `click_agenda` lo manda AgendaCta.
 */

export type DiagnosticVertical = 'distribucion' | 'manufactura' | 'despacho' | 'otro'
type Tool = 'contpaqi' | 'aspel' | 'sap' | 'odoo' | 'excel' | 'otro'
type Pain = 'pedidos' | 'cotizacion' | 'documentos' | 'cobranza' | 'visibilidad'
type Channel = 'whatsapp' | 'agenda'

type Answers = { vertical?: DiagnosticVertical; tool?: Tool; pain?: Pain; channel?: Channel }
type StepKey = keyof Answers
type Lang = 'es' | 'en'
type Text = Record<Lang, string>
type Option = { id: string; label: Text }

const STEPS: { key: StepKey; title: Text; options: Option[] }[] = [
  {
    key: 'vertical',
    title: { es: '¿A qué se dedica tu empresa?', en: 'What does your company do?' },
    options: [
      { id: 'distribucion', label: { es: 'Distribución o mayoreo', en: 'Distribution or wholesale' } },
      { id: 'manufactura', label: { es: 'Manufactura', en: 'Manufacturing' } },
      { id: 'despacho', label: { es: 'Despacho contable o fiscal', en: 'Accounting or tax firm' } },
      { id: 'otro', label: { es: 'Otro giro', en: 'Something else' } },
    ],
  },
  {
    key: 'tool',
    title: { es: '¿Con qué sistema trabajan hoy?', en: 'Which system do you run today?' },
    options: [
      { id: 'contpaqi', label: { es: 'CONTPAQi', en: 'CONTPAQi' } },
      { id: 'aspel', label: { es: 'Aspel', en: 'Aspel' } },
      { id: 'sap', label: { es: 'SAP Business One', en: 'SAP Business One' } },
      { id: 'odoo', label: { es: 'Odoo', en: 'Odoo' } },
      { id: 'excel', label: { es: 'Excel y correo', en: 'Excel and email' } },
      { id: 'otro', label: { es: 'Otro sistema', en: 'Another system' } },
    ],
  },
  {
    key: 'pain',
    title: { es: '¿Dónde se les va más tiempo?', en: 'Where does most of the time go?' },
    options: [
      { id: 'pedidos', label: { es: 'Recapturar pedidos', en: 'Retyping orders' } },
      { id: 'cotizacion', label: { es: 'Armar cotizaciones', en: 'Building quotes' } },
      { id: 'documentos', label: { es: 'Perseguir documentos y facturas', en: 'Chasing documents and invoices' } },
      { id: 'cobranza', label: { es: 'Dar seguimiento a la cobranza', en: 'Following up on collections' } },
      { id: 'visibilidad', label: { es: 'Juntar cifras para decidir', en: 'Gathering figures to decide' } },
    ],
  },
  {
    key: 'channel',
    title: { es: '¿Cómo prefieres platicarlo?', en: 'How would you rather talk?' },
    options: [
      { id: 'whatsapp', label: { es: 'Por WhatsApp', en: 'On WhatsApp' } },
      { id: 'agenda', label: { es: 'Videollamada de 15 minutos', en: '15-minute video call' } },
    ],
  },
]

const PLAN: Record<Pain, { title: Text; detail: Text }> = {
  pedidos: {
    title: { es: 'Un portal donde el pedido se captura una vez', en: 'A portal where the order is typed once' },
    detail: {
      es: 'Tu cliente arma el pedido con sus precios y tu equipo lo recibe listo para surtir. La primera versión cubre un tipo de pedido, de principio a fin.',
      en: 'Your customer builds the order with their own prices and your team receives it ready to fill. The first version covers one type of order, end to end.',
    },
  },
  cotizacion: {
    title: { es: 'Un cotizador con tus reglas de precio', en: 'A quote tool with your pricing rules' },
    detail: {
      es: 'Las reglas que hoy conoce una sola persona quedan en una herramienta que todo el equipo puede usar. La primera versión cotiza una línea de producto o servicio.',
      en: 'The rules one person knows today move into a tool the whole team can use. The first version quotes one product or service line.',
    },
  },
  documentos: {
    title: { es: 'Un portal que pide y ordena los documentos', en: 'A portal that requests and sorts documents' },
    detail: {
      es: 'Cada cliente o proveedor ve qué le falta entregar y lo sube ahí mismo. La primera versión cubre un expediente con su lista de documentos y sus recordatorios.',
      en: 'Each client or supplier sees what is missing and uploads it there. The first version covers one file, with its checklist and reminders.',
    },
  },
  cobranza: {
    title: { es: 'Cobranza con avisos y saldos al día', en: 'Collections with notices and current balances' },
    detail: {
      es: 'Los saldos se leen de tu sistema y los recordatorios salen según el vencimiento, con aprobación de tu equipo. La primera versión cubre un grupo de clientes.',
      en: 'Balances are read from your system and reminders go out by due date, approved by your team. The first version covers one group of customers.',
    },
  },
  visibilidad: {
    title: { es: 'Un tablero con las cifras que sí usas', en: 'A dashboard with the figures you use' },
    detail: {
      es: 'Ventas, inventario u operación en una sola pantalla, con la misma definición para todos. La primera versión responde una pregunta que hoy contestas a mano.',
      en: 'Sales, inventory, or operations on one screen, with one definition for everyone. The first version answers one question you work out by hand today.',
    },
  },
}

const TOOL_NOTE: Record<Tool, Text> = {
  contpaqi: {
    es: 'Con CONTPAQi, lo primero es confirmar producto y versión: de eso depende si se conecta por SDK, por API o con archivos.',
    en: 'With CONTPAQi, the first thing to confirm is the product and version: that decides between SDK, API, or files.',
  },
  aspel: {
    es: 'Con Aspel, lo primero es confirmar versión y dónde vive la base de datos: de eso depende cómo se lee y cómo se escribe.',
    en: 'With Aspel, the first thing to confirm is the version and where the database lives: that decides how to read and write.',
  },
  sap: {
    es: 'Con SAP Business One, la vía usual es Service Layer o DI API. Se confirma con quien administra tu instalación.',
    en: 'With SAP Business One, the usual route is Service Layer or DI API. It is confirmed with whoever runs your installation.',
  },
  odoo: {
    es: 'Odoo expone sus datos por API. Se confirma tu versión y tu plan antes de escribir el alcance.',
    en: 'Odoo exposes its data through an API. Your version and plan are confirmed before the scope is written.',
  },
  excel: {
    es: 'Se puede empezar con tus archivos de Excel tal como están y ordenar los datos dentro de la primera versión.',
    en: 'You can start with your Excel files as they are and tidy the data inside the first version.',
  },
  otro: {
    es: 'Si tu sistema tiene API o permite exportar, se puede conectar. Si no, te lo decimos desde la primera llamada.',
    en: 'If your system has an API or an export, it can be connected. If it does not, you hear it on the first call.',
  },
}

const MORE: Record<DiagnosticVertical, { href: StaticPathname; label: Text }> = {
  distribucion: { href: '/distribuidores', label: { es: 'Software para distribuidoras', en: 'Software for distributors' } },
  manufactura: { href: '/manufactura', label: { es: 'Software para manufactura', en: 'Software for manufacturing' } },
  despacho: {
    href: '/despachos-contables',
    label: { es: 'Software para despachos contables', en: 'Software for accounting firms' },
  },
  otro: { href: '/industrias', label: { es: 'Software por giro', en: 'Software by industry' } },
}

const labelOf = (key: StepKey, id: string | undefined, lang: Lang) =>
  STEPS.find((s) => s.key === key)?.options.find((o) => o.id === id)?.label[lang] ?? ''

export function B2BDiagnostic({
  locale,
  vertical,
  placement,
  as: Heading = 'h3',
}: {
  locale: string
  /** Giro ya conocido por la página: el diagnóstico arranca en la segunda pregunta. */
  vertical?: DiagnosticVertical
  /** Ubicación que viaja en los eventos. Único por página. */
  placement: string
  /** Nivel del título: `h2` cuando el diagnóstico va directo bajo el H1. */
  as?: 'h2' | 'h3'
}) {
  const lang: Lang = locale === 'en' ? 'en' : 'es'
  const en = lang === 'en'
  const first = vertical ? 1 : 0
  const [answers, setAnswers] = useState<Answers>({ vertical })
  const [step, setStep] = useState(first)
  const heading = useRef<HTMLHeadingElement>(null)
  const moved = useRef(false)
  const done = step >= STEPS.length

  // El foco sigue al paso nuevo; nunca al montar, para no robar el scroll.
  useEffect(() => {
    if (!moved.current) return
    heading.current?.focus({ preventScroll: true })
  }, [step])

  const go = (next: number) => {
    moved.current = true
    setStep(next)
  }
  const choose = (key: StepKey, id: string) => {
    setAnswers((prev) => ({ ...prev, [key]: id }))
    go(step + 1)
  }

  const utm = useDiagnosticUtm(placement)

  if (done && answers.vertical && answers.tool && answers.pain) {
    const plan = PLAN[answers.pain]
    const more = MORE[answers.vertical]
    const rows: [string, string][] = [
      [en ? 'Business' : 'Giro', labelOf('vertical', answers.vertical, lang)],
      [en ? 'System' : 'Sistema', labelOf('tool', answers.tool, lang)],
      [en ? 'Bottleneck' : 'Cuello de botella', labelOf('pain', answers.pain, lang)],
    ]
    const message = [
      en ? 'Hi Carlos, I finished the diagnostic on your site.' : 'Hola Carlos, hice el diagnóstico de tu sitio.',
      ...rows.map(([k, v]) => `${k}: ${v}.`),
      en ? 'I would like to review the first version.' : 'Quiero revisar la primera versión.',
    ].join('\n')
    const prefersAgenda = answers.channel === 'agenda'
    const whatsapp = (
      <WhatsAppCta
        key="wa"
        placement={placement}
        variant={prefersAgenda ? 'secondary' : 'ink'}
        label={en ? 'Send it on WhatsApp' : 'Enviarlo por WhatsApp'}
        message={message}
      />
    )
    const agenda = (
      <AgendaCta
        key="agenda"
        className={prefersAgenda ? 'btn-primary' : 'btn-secondary'}
        location={placement}
        query={utm}
      >
        {en ? 'Book 15 minutes' : 'Agenda 15 minutos'}
        <span className="btn-arrow" aria-hidden="true">→</span>
      </AgendaCta>
    )
    return (
      <div className="dx">
        <p className="stamp">{en ? 'Suggested first version' : 'Primera versión sugerida'}</p>
        <Heading ref={heading} tabIndex={-1} className="dx-title">
          {plan.title[lang]}
        </Heading>
        <p className="dx-text">{plan.detail[lang]}</p>
        <p className="dx-text">{TOOL_NOTE[answers.tool][lang]}</p>
        <dl className="dx-summary">
          {rows.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="dx-actions">{prefersAgenda ? [agenda, whatsapp] : [whatsapp, agenda]}</div>
        <p className="dx-foot">
          <Link className="link-stylus" href={more.href}>
            {more.label[lang]} →
          </Link>
          <Link className="link-stylus" href="/precios">
            {en ? 'Published prices' : 'Precios publicados'} →
          </Link>
          <button type="button" className="dx-back" onClick={() => go(first)}>
            {en ? 'Start over' : 'Empezar de nuevo'}
          </button>
        </p>
      </div>
    )
  }

  const current = STEPS[Math.min(step, STEPS.length - 1)]!
  return (
    <div className="dx">
      <p className="stamp" aria-live="polite">
        {en ? `Question ${step + 1} of ${STEPS.length}` : `Pregunta ${step + 1} de ${STEPS.length}`}
      </p>
      <div className="dx-bar" aria-hidden="true">
        <i style={{ transform: `scaleX(${(step + 1) / STEPS.length})` }} />
      </div>
      <Heading ref={heading} tabIndex={-1} className="dx-title" id={`${placement}-q`}>
        {current.title[lang]}
      </Heading>
      <div className="dx-options" role="group" aria-labelledby={`${placement}-q`}>
        {current.options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="dx-option"
            aria-pressed={answers[current.key] === option.id}
            onClick={() => choose(current.key, option.id)}
          >
            {option.label[lang]}
            <span aria-hidden="true">→</span>
          </button>
        ))}
      </div>
      <p className="dx-foot">
        {step > 0 ? (
          <button type="button" className="dx-back" onClick={() => go(step - 1)}>
            ← {en ? 'Previous question' : 'Pregunta anterior'}
          </button>
        ) : null}
        <span>
          {en
            ? 'No sign-up. You decide whether to send the result.'
            : 'Sin registro. Tú decides si mandas el resultado.'}
        </span>
      </p>
    </div>
  )
}
