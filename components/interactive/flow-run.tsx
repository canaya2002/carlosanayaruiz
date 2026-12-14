'use client'

import { useEffect, useRef, useState } from 'react'
import { useAutoPlay } from './use-auto'
import { DemoFrame } from './frame'
import { reducedMotion } from './use-seen'

/**
 * Un flujo de automatización que se puede disparar: «Ejecutar» manda un
 * evento de ejemplo y se ve recorrer los nodos, uno por uno, con su bitácora.
 * Con «dato que no cuadra» activado, el flujo se DETIENE en la validación y
 * espera una aprobación humana — que es como se construyen de verdad: la
 * excepción la decide una persona, no el flujo.
 *
 * Nada sale a la red. Los datos son de ejemplo y el marco lo dice.
 */

export type FlowPreset = 'invoice' | 'sync' | 'python'

type L = { es: string; en: string }
interface Node {
  t: L
  s: L
  out: L
  /** El nodo donde se detiene con un dato que no cuadra. */
  check?: L
}
interface Preset {
  title: L
  event: L
  nodes: Node[]
}

const PRESETS: Record<FlowPreset, Preset> = {
  invoice: {
    title: { es: 'Flujo · factura de proveedor', en: 'Flow · supplier invoice' },
    event: { es: 'Llega un correo con una factura en PDF', en: 'An email arrives with a PDF invoice' },
    nodes: [
      { t: { es: 'Correo', en: 'Email' }, s: { es: 'Bandeja de compras', en: 'Purchasing inbox' }, out: { es: 'PDF adjunto recibido', en: 'PDF attachment received' } },
      { t: { es: 'Extracción', en: 'Extraction' }, s: { es: 'Lee el PDF', en: 'Reads the PDF' }, out: { es: 'Proveedor, 3 conceptos, total $18,420', en: 'Supplier, 3 line items, total $18,420' } },
      {
        t: { es: 'Validación', en: 'Validation' },
        s: { es: 'Contra la orden de compra', en: 'Against the purchase order' },
        out: { es: 'Cuadra con OC-2207', en: 'Matches PO-2207' },
        check: { es: 'El total no coincide con OC-2207 (diferencia $1,120)', en: 'Total does not match PO-2207 ($1,120 difference)' },
      },
      { t: { es: 'ERP', en: 'ERP' }, s: { es: 'Registra la cuenta por pagar', en: 'Books the payable' }, out: { es: 'Póliza creada', en: 'Entry created' } },
      { t: { es: 'Aviso', en: 'Notice' }, s: { es: 'A quien aprueba pagos', en: 'To whoever approves payments' }, out: { es: 'Mensaje enviado', en: 'Message sent' } },
    ],
  },
  sync: {
    title: { es: 'Sincronización · pedido nuevo', en: 'Sync · new order' },
    event: { es: 'Entra un pedido en la tienda en línea', en: 'An order comes in on the online store' },
    nodes: [
      { t: { es: 'Tienda', en: 'Store' }, s: { es: 'Pedido web', en: 'Web order' }, out: { es: 'Pedido #4821 recibido', en: 'Order #4821 received' } },
      { t: { es: 'API', en: 'API' }, s: { es: 'Normaliza los datos', en: 'Normalises the data' }, out: { es: 'Cliente y 4 partidas', en: 'Customer and 4 lines' } },
      {
        t: { es: 'Inventario', en: 'Inventory' },
        s: { es: 'Reserva existencias', en: 'Reserves stock' },
        out: { es: '4 de 4 apartadas', en: '4 of 4 reserved' },
        check: { es: 'Falta 1 pieza del SKU 1042: ¿surtir parcial?', en: 'SKU 1042 is 1 unit short: ship partial?' },
      },
      { t: { es: 'ERP', en: 'ERP' }, s: { es: 'Crea la remisión', en: 'Creates the delivery note' }, out: { es: 'Remisión R-1187', en: 'Delivery note R-1187' } },
      { t: { es: 'Facturación', en: 'Invoicing' }, s: { es: 'Emite la factura', en: 'Issues the invoice' }, out: { es: 'Factura emitida', en: 'Invoice issued' } },
    ],
  },
  python: {
    title: { es: 'Script Python · reporte semanal', en: 'Python script · weekly report' },
    event: { es: 'Llega el archivo semanal de ventas', en: 'The weekly sales file arrives' },
    nodes: [
      { t: { es: 'Archivo', en: 'File' }, s: { es: 'CSV en una carpeta', en: 'CSV in a folder' }, out: { es: '12,480 filas leídas', en: '12,480 rows read' } },
      { t: { es: 'Limpieza', en: 'Cleaning' }, s: { es: 'pandas', en: 'pandas' }, out: { es: '36 duplicados quitados', en: '36 duplicates removed' } },
      {
        t: { es: 'Validación', en: 'Validation' },
        s: { es: 'Reglas del negocio', en: 'Business rules' },
        out: { es: 'Sin errores', en: 'No errors' },
        check: { es: '14 filas sin sucursal: ¿excluirlas del reporte?', en: '14 rows with no branch: exclude them?' },
      },
      { t: { es: 'API', en: 'API' }, s: { es: 'Sube al sistema', en: 'Uploads to the system' }, out: { es: 'Carga confirmada', en: 'Upload confirmed' } },
      { t: { es: 'Reporte', en: 'Report' }, s: { es: 'Excel y correo', en: 'Excel and email' }, out: { es: 'Enviado a dirección', en: 'Sent to management' } },
    ],
  },
}

type NodeState = 'idle' | 'run' | 'done' | 'hold'
const STEP_MS = 900

export function FlowRun({ preset = 'invoice', en, compact = false }: { preset?: FlowPreset; en: boolean; compact?: boolean }) {
  const p = PRESETS[preset]
  const lang = en ? 'en' : 'es'
  const [states, setStates] = useState<NodeState[]>(() => p.nodes.map(() => 'idle'))
  const [log, setLog] = useState<string[]>([])
  const [runs, setRuns] = useState(0)
  const [faulty] = useState(true)
  const [running, setRunning] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const t0 = useRef(0)
  const frameRef = useRef<HTMLDivElement>(null)
  const auto = useRef({ running: false, hold: -1, run: () => {}, approve: () => {}, runs: 0 })
  const approveTimer = useRef<number | undefined>(undefined)
  // r7: el flujo se ejecuta solo; si un dato no cuadra, la aprobación llega sola tras un momento.
  useAutoPlay(frameRef, () => {
    const A = auto.current
    if (A.hold >= 0) return
    if (A.running) return
    A.run()
  }, 2600)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const stamp = () => `${((performance.now() - t0.current) / 1000).toFixed(1)} s`
  const stepMs = () => (reducedMotion() ? 120 : STEP_MS)

  const step = (i: number, withFault: boolean) => {
    if (i >= p.nodes.length) {
      setRunning(false)
      setLog((l) => [...l, `${stamp()} · ${en ? 'Done' : 'Terminado'}`])
      return
    }
    setStates((s) => s.map((v, k) => (k === i ? 'run' : v)))
    timer.current = window.setTimeout(() => {
      const node = p.nodes[i]!
      if (withFault && node.check) {
        setStates((s) => s.map((v, k) => (k === i ? 'hold' : v)))
        setLog((l) => [...l, `${stamp()} · ${node.t[lang]}: ${node.check![lang]}`])
        return
      }
      setStates((s) => s.map((v, k) => (k === i ? 'done' : v)))
      setLog((l) => [...l, `${stamp()} · ${node.t[lang]}: ${node.out[lang]}`])
      step(i + 1, withFault)
    }, stepMs())
  }

  const run = () => {
    window.clearTimeout(timer.current)
    t0.current = performance.now()
    setRuns((r) => r + 1)
    setRunning(true)
    setStates(p.nodes.map(() => 'idle'))
    setLog([`0.0 s · ${p.event[lang]}`])
    timer.current = window.setTimeout(() => step(0, faulty), 60)
  }

  const holdAt = states.indexOf('hold')
  const approve = () => {
    if (holdAt < 0) return
    setStates((s) => s.map((v, k) => (k === holdAt ? 'done' : v)))
    setLog((l) => [...l, `${stamp()} · ${en ? 'Approved by a person' : 'Aprobado por una persona'}`])
    step(holdAt + 1, false)
  }

  useEffect(() => {
    auto.current = { running, hold: holdAt, run, approve, runs }
  })
  useEffect(() => {
    if (holdAt < 0) return
    approveTimer.current = window.setTimeout(() => auto.current.approve(), 2200)
    return () => window.clearTimeout(approveTimer.current)
  })
  const label: Record<NodeState, string> = {
    idle: en ? 'waiting' : 'en espera',
    run: en ? 'running' : 'en curso',
    done: en ? 'done' : 'listo',
    hold: en ? 'needs review' : 'requiere revisión',
  }
  const status =
    holdAt >= 0
      ? en
        ? 'Waiting for approval'
        : 'Esperando aprobación'
      : running
        ? en
          ? 'Running'
          : 'En curso'
        : runs > 0
          ? en
            ? 'Completed'
            : 'Completado'
          : en
            ? 'Ready'
            : 'Listo para ejecutar'

  return (
    <DemoFrame
      en={en}
      compact={compact}
      title={p.title[lang]}
      frameRef={frameRef}
      tools={
        <p className="r5-status" data-state={holdAt >= 0 ? 'hold' : running ? 'run' : runs ? 'done' : 'idle'}>
          <i aria-hidden="true" />
          {status}
          {runs > 0 ? <span className="r5-mono"> · #{1286 + runs}</span> : null}
        </p>
      }
    >
      <ol className="r5-flow" style={{ ['--n' as string]: p.nodes.length }}>
        {p.nodes.map((node, i) => (
          <li key={node.t.es} className="r5-node" data-state={states[i]}>
            <span className="r5-node-dot" aria-hidden="true">
              {states[i] === 'done' ? '✓' : states[i] === 'hold' ? '!' : i + 1}
            </span>
            <span className="r5-node-text">
              <strong>{node.t[lang]}</strong>
              <span>{node.s[lang]}</span>
            </span>
            <span className="r5-sr">{label[states[i]!]}</span>
            {i < p.nodes.length - 1 ? (
              <span className="r5-wire" data-on={states[i] === 'done' ? '' : undefined} aria-hidden="true">
                <i />
              </span>
            ) : null}
          </li>
        ))}
      </ol>

      {holdAt >= 0 ? (
        <div className="r5-hold" role="status">
          <p>
            <strong>{en ? 'Human approval' : 'Aprobación humana'}</strong>
            {p.nodes[holdAt]!.check![lang]}
          </p>
          <span className="r5-fine r7-ind">{en ? 'Approves on its own in a moment.' : 'Se aprueba sola en un momento.'}</span>
        </div>
      ) : null}


      {!compact || log.length > 0 ? (
        <ol className="r5-log" aria-live="polite" aria-label={en ? 'Run log' : 'Bitácora'}>
          {log.length === 0 ? (
            <li className="r5-log-empty">{en ? 'The run log appears here.' : 'La bitácora aparece aquí.'}</li>
          ) : (
            log.map((line, i) => <li key={`${i}-${line}`}>{line}</li>)
          )}
        </ol>
      ) : null}
    </DemoFrame>
  )
}
