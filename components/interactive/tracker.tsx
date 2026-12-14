'use client'

import { useState } from 'react'
import { DemoFrame } from './frame'

/**
 * Un registro de estados: pedidos, envíos, partidas de obra, citas,
 * expedientes. Las mismas tres piezas en todos los giros —filtro por etapa,
 * una barra de avance por renglón y el botón que lo mueve a la siguiente
 * etapa—, y cada movimiento deja el aviso que recibiría el cliente. Es lo que
 * hace un portal: que nadie tenga que llamar para preguntar «¿cómo va?».
 *
 * Un solo componente con preajustes, no uno por giro. Datos de ejemplo.
 */

export type TrackerPreset = 'portal' | 'shipments' | 'site' | 'agenda' | 'matters' | 'partners'

type L = { es: string; en: string }
interface Row {
  id: string
  label: L
  sub: L
  stage: number
}
interface Preset {
  title: L
  stages: L[]
  notice: L
  rows: Row[]
}

const PRESETS: Record<TrackerPreset, Preset> = {
  portal: {
    title: { es: 'Portal de clientes · pedidos', en: 'Client portal · orders' },
    stages: [
      { es: 'Recibido', en: 'Received' },
      { es: 'En producción', en: 'In production' },
      { es: 'Enviado', en: 'Shipped' },
      { es: 'Entregado', en: 'Delivered' },
    ],
    notice: { es: 'Aviso al cliente', en: 'Client notified' },
    rows: [
      { id: '#4821', label: { es: 'Pedido #4821', en: 'Order #4821' }, sub: { es: '24 cajas · entrega jue', en: '24 cases · due Thu' }, stage: 2 },
      { id: '#4817', label: { es: 'Pedido #4817', en: 'Order #4817' }, sub: { es: '8 piezas · con factura', en: '8 units · invoiced' }, stage: 1 },
      { id: '#4809', label: { es: 'Pedido #4809', en: 'Order #4809' }, sub: { es: 'Falta un documento', en: 'Missing a document' }, stage: 0 },
      { id: '#4795', label: { es: 'Pedido #4795', en: 'Order #4795' }, sub: { es: 'Firmado de recibido', en: 'Signed on delivery' }, stage: 3 },
    ],
  },
  shipments: {
    title: { es: 'Seguimiento de envíos', en: 'Shipment tracking' },
    stages: [
      { es: 'Recolectado', en: 'Picked up' },
      { es: 'En tránsito', en: 'In transit' },
      { es: 'En reparto', en: 'Out for delivery' },
      { es: 'Entregado', en: 'Delivered' },
    ],
    notice: { es: 'Aviso al destinatario', en: 'Recipient notified' },
    rows: [
      { id: 'G-1180', label: { es: 'Guía G-1180', en: 'Waybill G-1180' }, sub: { es: 'CEDIS norte → Sucursal 4', en: 'North DC → Branch 4' }, stage: 1 },
      { id: 'G-1176', label: { es: 'Guía G-1176', en: 'Waybill G-1176' }, sub: { es: 'CEDIS centro → Cliente 112', en: 'Central DC → Customer 112' }, stage: 2 },
      { id: 'G-1171', label: { es: 'Guía G-1171', en: 'Waybill G-1171' }, sub: { es: 'Proveedor → CEDIS norte', en: 'Supplier → North DC' }, stage: 0 },
      { id: 'G-1165', label: { es: 'Guía G-1165', en: 'Waybill G-1165' }, sub: { es: 'Con evidencia de entrega', en: 'Proof of delivery attached' }, stage: 3 },
    ],
  },
  site: {
    title: { es: 'Avance de obra · por partida', en: 'Site progress · by work item' },
    stages: [
      { es: 'Programada', en: 'Scheduled' },
      { es: 'En curso', en: 'In progress' },
      { es: 'En revisión', en: 'Under review' },
      { es: 'Cerrada', en: 'Closed' },
    ],
    notice: { es: 'Reporte al residente', en: 'Report to site lead' },
    rows: [
      { id: 'P-01', label: { es: 'Cimentación', en: 'Foundations' }, sub: { es: 'Con fotos y bitácora', en: 'With photos and log' }, stage: 3 },
      { id: 'P-02', label: { es: 'Estructura nivel 2', en: 'Level 2 structure' }, sub: { es: 'Estimación 3 pendiente', en: 'Estimate 3 pending' }, stage: 2 },
      { id: 'P-03', label: { es: 'Instalación eléctrica', en: 'Electrical' }, sub: { es: 'Cuadrilla B', en: 'Crew B' }, stage: 1 },
      { id: 'P-04', label: { es: 'Acabados', en: 'Finishes' }, sub: { es: 'Inicia en 3 semanas', en: 'Starts in 3 weeks' }, stage: 0 },
    ],
  },
  agenda: {
    title: { es: 'Agenda del día · consultorio', en: "Today's schedule · clinic" },
    stages: [
      { es: 'Agendada', en: 'Booked' },
      { es: 'Confirmada', en: 'Confirmed' },
      { es: 'En sala', en: 'Checked in' },
      { es: 'Atendida', en: 'Seen' },
    ],
    notice: { es: 'Recordatorio al paciente', en: 'Patient reminder' },
    rows: [
      { id: '09:00', label: { es: '09:00 · Primera vez', en: '09:00 · New patient' }, sub: { es: 'Consultorio 1', en: 'Room 1' }, stage: 3 },
      { id: '10:30', label: { es: '10:30 · Seguimiento', en: '10:30 · Follow-up' }, sub: { es: 'Consultorio 2', en: 'Room 2' }, stage: 2 },
      { id: '12:00', label: { es: '12:00 · Estudio', en: '12:00 · Test' }, sub: { es: 'Requiere ayuno', en: 'Fasting required' }, stage: 1 },
      { id: '16:15', label: { es: '16:15 · Primera vez', en: '16:15 · New patient' }, sub: { es: 'Sin confirmar', en: 'Not confirmed' }, stage: 0 },
    ],
  },
  matters: {
    title: { es: 'Expedientes · despacho', en: 'Matters · firm' },
    stages: [
      { es: 'Recibido', en: 'Received' },
      { es: 'En revisión', en: 'In review' },
      { es: 'Con el cliente', en: 'With the client' },
      { es: 'Cerrado', en: 'Closed' },
    ],
    notice: { es: 'Aviso al cliente', en: 'Client notified' },
    rows: [
      { id: 'EXP-311', label: { es: 'Expediente 311', en: 'Matter 311' }, sub: { es: 'Faltan 2 documentos', en: '2 documents missing' }, stage: 0 },
      { id: 'EXP-306', label: { es: 'Expediente 306', en: 'Matter 306' }, sub: { es: 'Vence el viernes', en: 'Due Friday' }, stage: 1 },
      { id: 'EXP-298', label: { es: 'Expediente 298', en: 'Matter 298' }, sub: { es: 'Esperando firma', en: 'Awaiting signature' }, stage: 2 },
      { id: 'EXP-280', label: { es: 'Expediente 280', en: 'Matter 280' }, sub: { es: 'Archivado', en: 'Archived' }, stage: 3 },
    ],
  },
  partners: {
    title: { es: 'Proyectos de un aliado', en: "A partner's projects" },
    stages: [
      { es: 'Alcance', en: 'Scope' },
      { es: 'Primera versión', en: 'First version' },
      { es: 'Construcción', en: 'Build' },
      { es: 'Entregado', en: 'Delivered' },
    ],
    notice: { es: 'Aviso al aliado', en: 'Partner notified' },
    rows: [
      { id: 'A-1', label: { es: 'Portal · cliente de la agencia', en: "Portal · agency's client" }, sub: { es: 'Marca blanca', en: 'White-label' }, stage: 2 },
      { id: 'A-2', label: { es: 'Tablero · cliente del despacho', en: "Dashboard · firm's client" }, sub: { es: 'Referencia', en: 'Referral' }, stage: 1 },
      { id: 'A-3', label: { es: 'Puente con el ERP', en: 'ERP bridge' }, sub: { es: 'Marca blanca', en: 'White-label' }, stage: 0 },
    ],
  },
}

export function Tracker({ preset = 'portal', en, compact = false }: { preset?: TrackerPreset; en: boolean; compact?: boolean }) {
  const p = PRESETS[preset]
  const lang = en ? 'en' : 'es'
  const last = p.stages.length - 1
  const [stages, setStages] = useState(() => p.rows.map((row) => row.stage))
  const [filter, setFilter] = useState<number | null>(null)
  const [moved, setMoved] = useState<number | null>(null)
  const [log, setLog] = useState<string[]>([])

  const advance = (i: number) => {
    const next = Math.min(last, stages[i]! + 1)
    setStages((s) => s.map((v, k) => (k === i ? next : v)))
    setMoved(i)
    setLog((l) => [`${p.notice[lang]}: ${p.rows[i]!.label[lang]} → ${p.stages[next]![lang]}`, ...l].slice(0, compact ? 1 : 3))
  }
  const reset = () => {
    setStages(p.rows.map((row) => row.stage))
    setFilter(null)
    setMoved(null)
    setLog([])
  }

  const counts = p.stages.map((_, s) => stages.filter((v) => v === s).length)
  const rows = p.rows.map((row, i) => ({ row, i })).filter(({ i }) => filter === null || stages[i] === filter)

  return (
    <DemoFrame
      en={en}
      compact={compact}
      title={p.title[lang]}
      tools={
        <button type="button" className="r5-btn" onClick={reset}>
          {en ? 'Reset' : 'Reiniciar'}
        </button>
      }
    >
      <div className="r5-stages" role="group" aria-label={en ? 'Filter by stage' : 'Filtrar por etapa'}>
        <button type="button" className="r5-chip" aria-pressed={filter === null} onClick={() => setFilter(null)}>
          {en ? 'All' : 'Todos'} <span className="r5-mono">{p.rows.length}</span>
        </button>
        {p.stages.map((stage, s) => (
          <button
            key={stage.es}
            type="button"
            className="r5-chip"
            aria-pressed={filter === s}
            onClick={() => setFilter(filter === s ? null : s)}
          >
            {stage[lang]} <span className="r5-mono">{counts[s]}</span>
          </button>
        ))}
      </div>

      <ul className="r5-track">
        {rows.map(({ row, i }) => {
          const s = stages[i]!
          const pct = Math.round(((s + 1) / p.stages.length) * 100)
          return (
            <li key={row.id} data-moved={moved === i ? '' : undefined} data-final={s === last ? '' : undefined}>
              <div className="r5-track-head">
                <span className="r5-cell-name">{row.label[lang]}</span>
                <span className="r5-cell-sub">{row.sub[lang]}</span>
              </div>
              <div className="r5-steps" aria-hidden="true">
                {p.stages.map((stage, k) => (
                  <span key={stage.es} data-on={k <= s ? '' : undefined} data-now={k === s ? '' : undefined}>
                    <i />
                  </span>
                ))}
              </div>
              <p className="r5-track-now">
                <span key={`${i}-${s}`} className="r5-swap">
                  {p.stages[s]![lang]}
                </span>
                {preset === 'site' ? <span className="r5-mono"> · {pct}%</span> : null}
              </p>
              <button
                type="button"
                className="r5-icon-btn"
                onClick={() => advance(i)}
                disabled={s === last}
                aria-label={
                  s === last
                    ? `${row.label[lang]}: ${p.stages[last]![lang]}`
                    : `${en ? 'Move to' : 'Pasar a'} ${p.stages[s + 1]![lang]}: ${row.label[lang]}`
                }
              >
                {s === last ? '✓' : '→'}
              </button>
            </li>
          )
        })}
        {rows.length === 0 ? <li className="r5-empty">{en ? 'Nothing at this stage.' : 'Nada en esta etapa.'}</li> : null}
      </ul>

      <ol className="r5-log" aria-live="polite" aria-label={en ? 'Notices' : 'Avisos'}>
        {log.length === 0 ? (
          <li className="r5-log-empty">
            {en ? 'Press → on a row: the stage moves and the notice goes out.' : 'Pulsa → en un renglón: cambia la etapa y sale el aviso.'}
          </li>
        ) : (
          log.map((line, k) => <li key={`${log.length - k}`}>{line}</li>)
        )}
      </ol>
    </DemoFrame>
  )
}
