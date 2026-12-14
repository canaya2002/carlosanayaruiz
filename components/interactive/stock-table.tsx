'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { useAutoPlay } from './use-auto'
import { DemoFrame } from './frame'

/**
 * Inventario de ejemplo: búsqueda, filtro de «por reordenar», un «escanear»
 * que baja existencias como lo haría la pistola del almacén, y la alerta de
 * reorden que aparece sola cuando un producto cruza su mínimo. «Generar orden
 * de compra» repone lo que esté abajo del mínimo.
 *
 * Todo vive en memoria: nada sale a la red y los productos son de ejemplo.
 */

export type StockPreset = 'warehouse' | 'distributor'

type L = { es: string; en: string }
interface Item {
  sku: string
  name: L
  stock: number
  min: number
  where: string
}

const PRESETS: Record<StockPreset, { title: L; items: Item[] }> = {
  warehouse: {
    title: { es: 'Portal interno · inventario', en: 'Internal portal · inventory' },
    items: [
      { sku: 'TOR-0816', name: { es: 'Tornillo hexagonal 5/16″', en: 'Hex bolt 5/16″' }, stock: 420, min: 150, where: 'A-03' },
      { sku: 'CBL-2210', name: { es: 'Cable THW calibre 12', en: 'THW cable 12 AWG' }, stock: 38, min: 40, where: 'B-11' },
      { sku: 'VLV-0750', name: { es: 'Válvula de bola 3/4″', en: 'Ball valve 3/4″' }, stock: 64, min: 30, where: 'A-07' },
      { sku: 'GNT-0009', name: { es: 'Guante de nitrilo (caja)', en: 'Nitrile gloves (box)' }, stock: 12, min: 10, where: 'C-02' },
      { sku: 'CNT-1100', name: { es: 'Contactor 3 polos 25 A', en: '3-pole contactor 25 A' }, stock: 7, min: 8, where: 'B-04' },
      { sku: 'TUB-0120', name: { es: 'Tubo PVC 1/2″ (tramo)', en: 'PVC pipe 1/2″ (length)' }, stock: 210, min: 80, where: 'D-01' },
    ],
  },
  distributor: {
    title: { es: 'Distribuidora · existencias por SKU', en: 'Distributor · stock by SKU' },
    items: [
      { sku: '1042', name: { es: 'Aceite 1 L (caja de 12)', en: 'Oil 1 L (case of 12)' }, stock: 86, min: 40, where: 'CEDIS' },
      { sku: '1187', name: { es: 'Detergente 5 kg', en: 'Detergent 5 kg' }, stock: 22, min: 25, where: 'CEDIS' },
      { sku: '2033', name: { es: 'Agua 600 ml (paquete)', en: 'Water 600 ml (pack)' }, stock: 340, min: 120, where: 'Ruta 2' },
      { sku: '2104', name: { es: 'Café molido 1 kg', en: 'Ground coffee 1 kg' }, stock: 15, min: 12, where: 'CEDIS' },
      { sku: '3310', name: { es: 'Servilleta (caja de 24)', en: 'Napkins (case of 24)' }, stock: 9, min: 10, where: 'Ruta 1' },
      { sku: '4002', name: { es: 'Azúcar 2 kg', en: 'Sugar 2 kg' }, stock: 58, min: 30, where: 'CEDIS' },
    ],
  },
}

const SCAN_ORDER = [3, 1, 4, 0, 2, 5]

export function StockTable({ preset = 'warehouse', en, compact = false }: { preset?: StockPreset; en: boolean; compact?: boolean }) {
  const p = PRESETS[preset]
  const lang = en ? 'en' : 'es'
  const [stock, setStock] = useState(() => p.items.map((item) => item.stock))
  const [query, setQuery] = useState('')
  const [onlyLow] = useState(false)
  const [flash, setFlash] = useState<number | null>(null)
  const [note, setNote] = useState('')
  const [orders, setOrders] = useState(0)
  const scanIdx = useRef(0)
  const uid = useId()
  const frameRef = useRef<HTMLDivElement>(null)
  const stepRef = useRef(0)
  const latest = useRef({ scanNext: () => {}, reorder: () => {}, lowCount: 0 })
  // r7: el inventario se mueve solo: salidas escaneadas, alerta de reorden y orden de compra.
  useAutoPlay(frameRef, () => {
    const L = latest.current
    stepRef.current += 1
    if (stepRef.current % 9 === 0) {
      if (L.lowCount) L.reorder()
      else setStock(p.items.map((item) => item.stock))
      return
    }
    if (L.lowCount >= 3) {
      L.reorder()
      return
    }
    L.scanNext()
  }, 1900)

  const low = (i: number) => stock[i]! <= p.items[i]!.min
  const lowCount = p.items.filter((_, i) => low(i)).length

  const scan = (i: number) => {
    const item = p.items[i]!
    const before = stock[i]!
    if (before === 0) {
      setNote(en ? `${item.name.en}: out of stock.` : `${item.name.es}: sin existencias.`)
      return
    }
    const after = before - 1
    setStock((s) => s.map((v, k) => (k === i ? after : v)))
    setFlash(i)
    const crossed = before > item.min && after <= item.min
    setNote(
      crossed
        ? en
          ? `Scanned ${item.sku}. ${item.name.en} reached its reorder point (${item.min}).`
          : `Escaneado ${item.sku}. ${item.name.es} llegó a su punto de reorden (${item.min}).`
        : en
          ? `Scanned ${item.sku}: ${after} left.`
          : `Escaneado ${item.sku}: quedan ${after}.`
    )
  }

  const scanNext = () => {
    const i = SCAN_ORDER[scanIdx.current % SCAN_ORDER.length]!
    scanIdx.current += 1
    scan(i)
  }

  const reorder = () => {
    if (!lowCount) return
    const next = orders + 1
    setOrders(next)
    setStock((s) => s.map((v, k) => (v <= p.items[k]!.min ? p.items[k]!.min * 3 : v)))
    setNote(
      en
        ? `Purchase order PO-${String(next).padStart(4, '0')} created for ${lowCount} product${lowCount === 1 ? '' : 's'}.`
        : `Orden de compra OC-${String(next).padStart(4, '0')} generada para ${lowCount} producto${lowCount === 1 ? '' : 's'}.`
    )
    setFlash(null)
  }

  useEffect(() => {
    latest.current = { scanNext, reorder, lowCount }
  })

  const q = query.trim().toLowerCase()
  const rows = p.items
    .map((item, i) => ({ item, i }))
    .filter(({ item, i }) => (!onlyLow || low(i)) && (!q || `${item.sku} ${item.name[lang]}`.toLowerCase().includes(q)))
  const visible = compact ? rows.slice(0, 4) : rows

  return (
    <DemoFrame
      en={en}
      compact={compact}
      title={p.title[lang]}
      frameRef={frameRef}
    >
      <div className="r5-stock-bar">
        <label className="r5-search" htmlFor={`${uid}-q`}>
          <span className="r5-sr">{en ? 'Search product or SKU' : 'Buscar producto o SKU'}</span>
          <input
            id={`${uid}-q`}
            type="search"
            value={query}
            placeholder={en ? 'Search product or SKU' : 'Buscar producto o SKU'}
            onChange={(event) => setQuery(event.target.value)}
            autoComplete="off"
          />
        </label>
        <span className="r5-chip r7-ind" data-on={lowCount ? '' : undefined}>
          {en ? 'To reorder' : 'Por reordenar'} <span className="r5-mono">{lowCount}</span>
        </span>
      </div>

      <div className="r5-alert" data-on={lowCount ? '' : undefined}>
        <p>
          {lowCount
            ? en
              ? `${lowCount} product${lowCount === 1 ? '' : 's'} at or below the reorder point.`
              : `${lowCount} producto${lowCount === 1 ? '' : 's'} en o bajo el punto de reorden.`
            : en
              ? 'Everything is above its minimum.'
              : 'Todo está arriba de su mínimo.'}
        </p>
        {orders ? (
          <span className="r5-pill r7-ind" data-status="ok">
            {en ? (orders + ' purchase order' + (orders === 1 ? '' : 's')) : (orders + ' orden' + (orders === 1 ? '' : 'es') + ' de compra')}
          </span>
        ) : null}
      </div>

      <table className="r5-table">
        <caption className="r5-sr">{p.title[lang]}</caption>
        <thead>
          <tr>
            <th scope="col">{en ? 'Product' : 'Producto'}</th>
            <th scope="col" className="r5-num">
              {en ? 'Stock' : 'Existencias'}
            </th>
            <th scope="col">{en ? 'Status' : 'Estado'}</th>
          </tr>
        </thead>
        <tbody>
          {visible.map(({ item, i }) => {
            const s = stock[i]!
            const status = s === 0 ? 'out' : low(i) ? 'low' : 'ok'
            return (
              <tr key={item.sku} data-flash={flash === i ? '' : undefined} data-status={status}>
                <th scope="row">
                  <span className="r5-cell-name">{item.name[lang]}</span>
                  <span className="r5-mono r5-cell-sub">
                    {item.sku} · {item.where}
                  </span>
                </th>
                <td className="r5-num">
                  <span key={`${i}-${s}`} className="r5-mono r5-swap">
                    {s}
                  </span>
                  <span className="r5-meter" aria-hidden="true">
                    <i style={{ transform: `scaleX(${Math.min(1, s / (item.min * 3)).toFixed(3)})` }} />
                    <b style={{ left: `${(100 / 3).toFixed(1)}%` }} />
                  </span>
                </td>
                <td>
                  <span className="r5-pill" data-status={status}>
                    {status === 'out'
                      ? en
                        ? 'Out'
                        : 'Agotado'
                      : status === 'low'
                        ? en
                          ? 'Reorder'
                          : 'Reordenar'
                        : en
                          ? 'OK'
                          : 'En orden'}
                  </span>
                </td>

              </tr>
            )
          })}
          {visible.length === 0 ? (
            <tr>
              <td colSpan={3} className="r5-empty">
                {en ? 'No product matches.' : 'Ningún producto coincide.'}
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
      <p className="r5-reading" aria-live="polite">
        {note || (en ? 'Outgoing units are scanned automatically; below the minimum, a purchase order is created.' : 'Las salidas se escanean solas; bajo el mínimo, se genera la orden de compra.')}
      </p>
    </DemoFrame>
  )
}
