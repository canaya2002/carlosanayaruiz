'use client'

import { useMemo, useRef, useState } from 'react'
import { auditBatch, fileStatus, isWatchedPac, WATCHED_PAC_RFC } from '@/lib/cfdi/audit'
import { batchToCsv, downloadBlob } from '@/lib/cfdi/export-csv'
import { batchToXlsx } from '@/lib/cfdi/export-xlsx'
import { formatAmount } from '@/lib/cfdi/money'
import { parseCfdiXml } from '@/lib/cfdi/parse'
import { SAMPLE_FILES } from '@/lib/cfdi/sample'
import type { BatchReport, ParsedFile } from '@/lib/cfdi/types'

type SortKey = 'fileName' | 'fecha' | 'total' | 'uuid' | 'status'

function readFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result ?? ''))
    reader.onerror = () => reject(reader.error ?? new Error('read'))
    reader.readAsText(file)
  })
}

export function CfdiTool({ en }: { en: boolean }) {
  const locale = en ? 'en' : 'es'
  const inputRef = useRef<HTMLInputElement>(null)
  const [drag, setDrag] = useState(false)
  const [busy, setBusy] = useState(false)
  const [report, setReport] = useState<BatchReport | null>(null)
  const [query, setQuery] = useState('')
  const [sortKey, setSortKey] = useState<SortKey>('fileName')
  const [sortDir, setSortDir] = useState<1 | -1>(1)
  const [open, setOpen] = useState<string | null>(null)

  const copy = en
    ? {
        drop: 'Drop CFDI 4.0 or 3.3 XML files here',
        dropHint: 'or choose files. Nothing is uploaded.',
        choose: 'Choose XML files',
        sample: 'Load fictional sample',
        privacy:
          'Files stay in this browser. The XML is parsed locally with DOMParser. This page does not upload invoices.',
        disclaimer:
          'This tool checks XML structure and arithmetic consistency on your device. It does not validate live SAT status.',
        processed: 'Files',
        valid: 'Clean',
        warnings: 'Warnings',
        errors: 'Errors',
        duplicates: 'Duplicate UUIDs',
        pac: `PAC ${WATCHED_PAC_RFC}`,
        totals: 'Total by currency',
        search: 'Search UUID, RFC, folio or file',
        exportCsv: 'Export CSV',
        exportXlsx: 'Export Excel',
        empty: 'No files yet. Drop a batch or load the fictional sample.',
        statusOk: 'Clean',
        statusWarn: 'Warning',
        statusErr: 'Error',
        concepts: 'Line items',
        issuer: 'Issuer',
        receiver: 'Receiver',
      }
    : {
        drop: 'Suelta aquí XML de CFDI 4.0 o 3.3',
        dropHint: 'o elige archivos. No se sube nada.',
        choose: 'Elegir archivos XML',
        sample: 'Cargar muestra ficticia',
        privacy:
          'Los archivos se quedan en este navegador. El XML se lee en local con DOMParser. Esta página no sube facturas.',
        disclaimer:
          'Esta herramienta revisa estructura XML y consistencia aritmética en tu equipo. No valida el estado del CFDI ante el SAT.',
        processed: 'Archivos',
        valid: 'Limpios',
        warnings: 'Avisos',
        errors: 'Errores',
        duplicates: 'UUID duplicados',
        pac: `PAC ${WATCHED_PAC_RFC}`,
        totals: 'Total por moneda',
        search: 'Buscar UUID, RFC, folio o archivo',
        exportCsv: 'Exportar CSV',
        exportXlsx: 'Exportar Excel',
        empty: 'Todavía no hay archivos. Suelta un lote o carga la muestra ficticia.',
        statusOk: 'Limpio',
        statusWarn: 'Aviso',
        statusErr: 'Error',
        concepts: 'Conceptos',
        issuer: 'Emisor',
        receiver: 'Receptor',
      }

  async function ingest(files: { fileName: string; xml: string }[]) {
    setBusy(true)
    try {
      const parsed = files.map((file) => parseCfdiXml(file.xml, file.fileName))
      setReport(auditBatch(parsed))
    } finally {
      setBusy(false)
    }
  }

  async function onFiles(list: FileList | File[]) {
    const files = Array.from(list).filter((file) =>
      file.name.toLowerCase().endsWith('.xml')
    )
    if (files.length === 0) return
    const payload = await Promise.all(
      files.map(async (file) => ({ fileName: file.name, xml: await readFile(file) }))
    )
    await ingest(payload)
  }

  const rows = useMemo(() => {
    if (!report) return []
    const q = query.trim().toLowerCase()
    const filtered = report.files.filter((file) => {
      if (!q) return true
      const inv = file.invoice
      const blob = [
        file.fileName,
        inv?.uuid,
        inv?.emisorRfc,
        inv?.receptorRfc,
        inv?.folio,
        inv?.serie,
        inv?.emisorNombre,
        inv?.receptorNombre,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
      return blob.includes(q)
    })
    return filtered.slice().sort((a, b) => compare(a, b, sortKey) * sortDir)
  }, [report, query, sortKey, sortDir])

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir((d) => (d === 1 ? -1 : 1))
    else {
      setSortKey(key)
      setSortDir(1)
    }
  }

  function exportCsv() {
    if (!report) return
    const csv = batchToCsv(report, locale)
    downloadBlob(
      en ? 'cfdi-batch.csv' : 'lote-cfdi.csv',
      new Blob([csv], { type: 'text/csv;charset=utf-8' })
    )
  }

  function exportXlsx() {
    if (!report) return
    const bytes = batchToXlsx(report, locale)
    const copyBytes = new Uint8Array(bytes.byteLength)
    copyBytes.set(bytes)
    downloadBlob(
      en ? 'cfdi-batch.xlsx' : 'lote-cfdi.xlsx',
      new Blob([copyBytes], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      })
    )
  }

  return (
    <div className="cfdi-tool">
      <p className="cfdi-privacy">{copy.privacy}</p>
      <p className="cfdi-disclaimer">{copy.disclaimer}</p>

      <div
        className={`cfdi-drop${drag ? ' is-drag' : ''}`}
        onDragEnter={(event) => {
          event.preventDefault()
          setDrag(true)
        }}
        onDragOver={(event) => {
          event.preventDefault()
          setDrag(true)
        }}
        onDragLeave={() => setDrag(false)}
        onDrop={(event) => {
          event.preventDefault()
          setDrag(false)
          void onFiles(event.dataTransfer.files)
        }}
      >
        <p className="text-d3 text-ink">{copy.drop}</p>
        <p className="mt-2 text-ink-muted">{copy.dropHint}</p>
        <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
          <button
            type="button"
            className="pull-tab"
            onClick={() => inputRef.current?.click()}
          >
            {copy.choose}
          </button>
          <button
            type="button"
            className="pull-tab"
            onClick={() => void ingest([...SAMPLE_FILES])}
          >
            {copy.sample}
          </button>
        </div>
        <input
          ref={inputRef}
          className="sr-only"
          type="file"
          accept=".xml,application/xml,text/xml"
          multiple
          onChange={(event) => {
            if (event.target.files) void onFiles(event.target.files)
            event.target.value = ''
          }}
        />
      </div>

      {busy ? (
        <p className="stamp mt-8" role="status">
          {en ? 'Reading files…' : 'Leyendo archivos…'}
        </p>
      ) : null}

      {!report ? (
        <p className="mt-10 max-w-[52ch] text-ink-muted">{copy.empty}</p>
      ) : (
        <>
          <dl className="cfdi-kpis mt-12">
            <div>
              <dt className="stamp">{copy.processed}</dt>
              <dd data-numeric="" className="cfdi-kpi">
                {report.processed}
              </dd>
            </div>
            <div>
              <dt className="stamp">{copy.valid}</dt>
              <dd data-numeric="" className="cfdi-kpi">
                {report.valid}
              </dd>
            </div>
            <div>
              <dt className="stamp">{copy.warnings}</dt>
              <dd data-numeric="" className="cfdi-kpi">
                {report.warnings}
              </dd>
            </div>
            <div>
              <dt className="stamp">{copy.errors}</dt>
              <dd data-numeric="" className="cfdi-kpi">
                {report.errors}
              </dd>
            </div>
            <div>
              <dt className="stamp">{copy.duplicates}</dt>
              <dd data-numeric="" className="cfdi-kpi">
                {report.duplicates}
              </dd>
            </div>
            <div>
              <dt className="stamp">{copy.pac}</dt>
              <dd data-numeric="" className="cfdi-kpi">
                {report.pacMatches}
              </dd>
            </div>
            <div>
              <dt className="stamp">{copy.totals}</dt>
              <dd className="cfdi-kpi-totals">
                {Object.keys(report.totalsByCurrency).length === 0
                  ? '—'
                  : Object.entries(report.totalsByCurrency).map(([currency, total]) => (
                      <span key={currency} data-numeric="">
                        {formatAmount(total, locale)} {currency}
                      </span>
                    ))}
              </dd>
            </div>
          </dl>

          <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <label className="field-line min-w-0 flex-1">
              <span className="sr-only">{copy.search}</span>
              <input
                className="field-input"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.search}
              />
            </label>
            <div className="flex flex-wrap gap-x-8 gap-y-3">
              <button type="button" className="pull-tab" onClick={exportCsv}>
                {copy.exportCsv}
              </button>
              <button type="button" className="pull-tab" onClick={exportXlsx}>
                {copy.exportXlsx}
              </button>
            </div>
          </div>

          <div className="cfdi-table-wrap mt-8">
            <table className="cfdi-table">
              <thead>
                <tr>
                  <th>
                    <button type="button" onClick={() => toggleSort('fileName')}>
                      {en ? 'File' : 'Archivo'}
                    </button>
                  </th>
                  <th>
                    <button type="button" onClick={() => toggleSort('fecha')}>
                      {en ? 'Date' : 'Fecha'}
                    </button>
                  </th>
                  <th>UUID</th>
                  <th>{en ? 'Issuer' : 'Emisor'}</th>
                  <th>{en ? 'Currency' : 'Moneda'}</th>
                  <th>
                    <button type="button" onClick={() => toggleSort('total')}>
                      Total
                    </button>
                  </th>
                  <th>
                    <button type="button" onClick={() => toggleSort('status')}>
                      {en ? 'Status' : 'Estado'}
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((file) => {
                  const status = fileStatus(file)
                  const inv = file.invoice
                  const expanded = open === file.fileName
                  return (
                    <tr key={file.fileName} className={`is-${status}`}>
                      <td>
                        <button
                          type="button"
                          className="cfdi-file"
                          aria-expanded={expanded}
                          onClick={() =>
                            setOpen(expanded ? null : file.fileName)
                          }
                        >
                          {file.fileName}
                        </button>
                        {expanded ? (
                          <div className="cfdi-detail">
                            {inv ? (
                              <>
                                <p>
                                  {copy.issuer}: {inv.emisorRfc} · {inv.emisorNombre} ·{' '}
                                  {inv.emisorRegimen}
                                </p>
                                <p>
                                  {copy.receiver}: {inv.receptorRfc} · {inv.receptorNombre} ·{' '}
                                  {inv.receptorUsoCfdi}
                                </p>
                                <p>
                                  {inv.serie}-{inv.folio} · {inv.tipoDeComprobante} ·{' '}
                                  {inv.formaPago}/{inv.metodoPago} · {inv.fechaTimbrado || '—'}
                                </p>
                                <p>
                                  PAC {inv.pacRfc || '—'}
                                  {isWatchedPac(inv.pacRfc)
                                    ? en
                                      ? ` · matches ${WATCHED_PAC_RFC}`
                                      : ` · coincide con ${WATCHED_PAC_RFC}`
                                    : ''}
                                </p>
                                <p>
                                  Subtotal {formatAmount(inv.subtotal, locale)} −{' '}
                                  {formatAmount(inv.descuento ?? 0, locale)} + IVA/tras.{' '}
                                  {formatAmount(inv.totalImpuestosTrasladados ?? 0, locale)} − ret.{' '}
                                  {formatAmount(inv.totalImpuestosRetenidos ?? 0, locale)} ={' '}
                                  {formatAmount(inv.total, locale)}
                                </p>
                                <p>
                                  IVA {formatAmount(inv.taxes.ivaTrasladado, locale)} · ISR{' '}
                                  {formatAmount(inv.taxes.isrRetenido, locale)} · IEPS{' '}
                                  {formatAmount(inv.taxes.iepsTrasladado, locale)}
                                </p>
                                <p className="stamp mt-3">{copy.concepts}</p>
                                <ul>
                                  {inv.conceptos.map((concepto, index) => (
                                    <li key={`${file.fileName}-${index}`}>
                                      {concepto.cantidad} × {concepto.descripcion} ·{' '}
                                      {formatAmount(concepto.importe, locale)}
                                    </li>
                                  ))}
                                </ul>
                              </>
                            ) : null}
                            {file.issues.map((issue) => (
                              <p key={issue.code + issue.message.es} className="cfdi-issue">
                                {issue.message[locale]}
                              </p>
                            ))}
                          </div>
                        ) : null}
                      </td>
                      <td data-numeric="">{inv?.fecha?.slice(0, 10) || '—'}</td>
                      <td className="cfdi-uuid">{inv?.uuid || '—'}</td>
                      <td>{inv?.emisorRfc || '—'}</td>
                      <td>{inv?.moneda || '—'}</td>
                      <td data-numeric="">{formatAmount(inv?.total ?? null, locale)}</td>
                      <td>
                        {status === 'ok'
                          ? copy.statusOk
                          : status === 'warning'
                            ? copy.statusWarn
                            : copy.statusErr}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  )
}

function compare(a: ParsedFile, b: ParsedFile, key: SortKey): number {
  if (key === 'total') return (a.invoice?.total ?? -Infinity) - (b.invoice?.total ?? -Infinity)
  if (key === 'fecha') return (a.invoice?.fecha ?? '').localeCompare(b.invoice?.fecha ?? '')
  if (key === 'uuid') return (a.invoice?.uuid ?? '').localeCompare(b.invoice?.uuid ?? '')
  if (key === 'status') return fileStatus(a).localeCompare(fileStatus(b))
  return a.fileName.localeCompare(b.fileName)
}
