import { nearlyEqual } from './money'
import type { BatchReport, CfdiIssue, ParsedFile } from './types'

/** PAC que esta herramienta detecta en local, leyendo RfcProvCertif. */
export const WATCHED_PAC_RFC = 'MAS0810247C0'

export function isWatchedPac(rfc: string | undefined): boolean {
  return (rfc ?? '').trim().toUpperCase() === WATCHED_PAC_RFC
}

function issue(
  code: CfdiIssue['code'],
  severity: CfdiIssue['severity'],
  es: string,
  en: string
): CfdiIssue {
  return { code, severity, message: { es, en } }
}

export function expectedTotal(file: ParsedFile): number | null {
  const inv = file.invoice
  if (!inv || inv.subtotal == null || inv.total == null) return null
  const descuento = inv.descuento ?? 0
  const traslados = inv.totalImpuestosTrasladados ?? 0
  const retenciones = inv.totalImpuestosRetenidos ?? 0
  return inv.subtotal - descuento + traslados - retenciones
}

export function auditInvoice(file: ParsedFile): ParsedFile {
  const inv = file.invoice
  if (!inv) return file
  const issues = [...file.issues]
  const expected = expectedTotal(file)
  if (expected != null && inv.total != null && !nearlyEqual(expected, inv.total)) {
    issues.push(
      issue(
        'arithmetic',
        'warning',
        `La aritmética no cierra: Subtotal − Descuento + Traslados − Retenciones = ${expected.toFixed(2)}, Total = ${inv.total.toFixed(2)}.`,
        `Arithmetic does not close: Subtotal − Discount + Transferred − Withheld = ${expected.toFixed(2)}, Total = ${inv.total.toFixed(2)}.`
      )
    )
  }
  return { ...file, issues }
}

export function auditBatch(files: ParsedFile[]): BatchReport {
  const audited = files.map(auditInvoice)
  const uuidMap = new Map<string, number[]>()

  audited.forEach((file, index) => {
    const uuid = file.invoice?.uuid.trim().toUpperCase()
    if (!uuid) return
    const list = uuidMap.get(uuid) ?? []
    list.push(index)
    uuidMap.set(uuid, list)
  })

  let duplicates = 0
  for (const [uuid, indexes] of uuidMap) {
    if (indexes.length < 2) continue
    duplicates += indexes.length
    for (const index of indexes) {
      audited[index] = {
        ...audited[index]!,
        issues: [
          ...audited[index]!.issues,
          issue(
            'duplicate-uuid',
            'warning',
            `UUID duplicado en el lote: ${uuid}.`,
            `Duplicate UUID in this batch: ${uuid}.`
          ),
        ],
      }
    }
  }

  const currencies = new Set(
    audited
      .map((file) => file.invoice?.moneda)
      .filter((value): value is string => Boolean(value))
  )
  const mixedCurrencies = currencies.size > 1
  if (mixedCurrencies) {
    for (let i = 0; i < audited.length; i += 1) {
      if (!audited[i]!.invoice) continue
      audited[i] = {
        ...audited[i]!,
        issues: [
          ...audited[i]!.issues,
          issue(
            'mixed-currency',
            'warning',
            'El lote mezcla monedas. Los totales se muestran por moneda; no se suman entre sí.',
            'This batch mixes currencies. Totals are shown per currency and are not added together.'
          ),
        ],
      }
    }
  }

  const totalsByCurrency: Record<string, number> = {}
  for (const file of audited) {
    const inv = file.invoice
    if (!inv || inv.total == null) continue
    totalsByCurrency[inv.moneda] = (totalsByCurrency[inv.moneda] ?? 0) + inv.total
  }

  const errors = audited.filter((file) => file.issues.some((item) => item.severity === 'error')).length
  const warnings = audited.filter(
    (file) =>
      !file.issues.some((item) => item.severity === 'error') &&
      file.issues.some((item) => item.severity === 'warning')
  ).length
  const valid = audited.filter((file) => file.invoice && file.issues.length === 0).length
  const pacMatches = audited.filter((file) => isWatchedPac(file.invoice?.pacRfc)).length

  return {
    files: audited,
    processed: audited.length,
    valid,
    warnings,
    errors,
    duplicates,
    mixedCurrencies,
    totalsByCurrency,
    pacMatches,
  }
}

export function fileStatus(file: ParsedFile): 'ok' | 'warning' | 'error' {
  if (file.issues.some((item) => item.severity === 'error') || !file.invoice) return 'error'
  if (file.issues.length > 0) return 'warning'
  return 'ok'
}
