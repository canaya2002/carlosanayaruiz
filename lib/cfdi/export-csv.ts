import type { BatchReport } from './types'
import { fileStatus } from './audit'

function cell(value: string | number | null | undefined): string {
  const text = value == null ? '' : String(value)
  if (/[",\n\r]/.test(text)) return `"${text.replace(/"/g, '""')}"`
  return text
}

const HEADERS = [
  'archivo',
  'estado',
  'version',
  'serie',
  'folio',
  'fecha',
  'tipo',
  'moneda',
  'tipoCambio',
  'formaPago',
  'metodoPago',
  'subtotal',
  'descuento',
  'trasladados',
  'retenidos',
  'iva',
  'isr',
  'ieps',
  'total',
  'emisorRfc',
  'emisorNombre',
  'emisorRegimen',
  'receptorRfc',
  'receptorNombre',
  'usoCfdi',
  'uuid',
  'fechaTimbrado',
  'avisos',
] as const

export function batchToCsv(report: BatchReport, locale: 'es' | 'en' = 'es'): string {
  const rows = [HEADERS.join(',')]
  for (const file of report.files) {
    const inv = file.invoice
    const avisos = file.issues.map((item) => item.message[locale]).join(' | ')
    rows.push(
      [
        file.fileName,
        fileStatus(file),
        inv?.version ?? '',
        inv?.serie ?? '',
        inv?.folio ?? '',
        inv?.fecha ?? '',
        inv?.tipoDeComprobante ?? '',
        inv?.moneda ?? '',
        inv?.tipoCambio ?? '',
        inv?.formaPago ?? '',
        inv?.metodoPago ?? '',
        inv?.subtotal ?? '',
        inv?.descuento ?? '',
        inv?.totalImpuestosTrasladados ?? '',
        inv?.totalImpuestosRetenidos ?? '',
        inv?.taxes.ivaTrasladado ?? '',
        inv?.taxes.isrRetenido ?? '',
        inv?.taxes.iepsTrasladado ?? '',
        inv?.total ?? '',
        inv?.emisorRfc ?? '',
        inv?.emisorNombre ?? '',
        inv?.emisorRegimen ?? '',
        inv?.receptorRfc ?? '',
        inv?.receptorNombre ?? '',
        inv?.receptorUsoCfdi ?? '',
        inv?.uuid ?? '',
        inv?.fechaTimbrado ?? '',
        avisos,
      ]
        .map(cell)
        .join(',')
    )
  }
  return `\uFEFF${rows.join('\r\n')}\r\n`
}

export function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
