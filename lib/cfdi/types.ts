export type CfdiVersion = '3.3' | '4.0' | string

export type IssueSeverity = 'error' | 'warning'

export type IssueCode =
  | 'malformed'
  | 'not-cfdi'
  | 'unsupported-version'
  | 'missing-uuid'
  | 'duplicate-uuid'
  | 'arithmetic'
  | 'mixed-currency'
  | 'missing-total'

export interface CfdiIssue {
  code: IssueCode
  severity: IssueSeverity
  message: { es: string; en: string }
}

export interface TaxLine {
  impuesto: string
  tipoFactor: string
  tasaOCuota: string
  base: number | null
  importe: number | null
  kind: 'traslado' | 'retencion'
}

export interface TaxBreakdown {
  ivaTrasladado: number
  isrRetenido: number
  iepsTrasladado: number
  ivaRetenido: number
  otherTrasladado: number
  otherRetenido: number
}

export interface CfdiConcepto {
  claveProdServ: string
  cantidad: string
  claveUnidad: string
  unidad: string
  descripcion: string
  valorUnitario: number | null
  importe: number | null
  descuento: number | null
  objetoImp: string
}

export interface CfdiInvoice {
  fileName: string
  version: CfdiVersion
  serie: string
  folio: string
  fecha: string
  tipoDeComprobante: string
  moneda: string
  tipoCambio: string
  formaPago: string
  metodoPago: string
  subtotal: number | null
  descuento: number | null
  totalImpuestosTrasladados: number | null
  totalImpuestosRetenidos: number | null
  total: number | null
  taxes: TaxBreakdown
  taxLines: TaxLine[]
  emisorRfc: string
  emisorNombre: string
  emisorRegimen: string
  receptorRfc: string
  receptorNombre: string
  receptorUsoCfdi: string
  uuid: string
  fechaTimbrado: string
  /** RFC del PAC en TimbreFiscalDigital/@RfcProvCertif. Vacío si no hay timbre. */
  pacRfc: string
  conceptos: CfdiConcepto[]
}

export interface ParsedFile {
  fileName: string
  invoice: CfdiInvoice | null
  issues: CfdiIssue[]
}

export interface BatchReport {
  files: ParsedFile[]
  processed: number
  valid: number
  warnings: number
  errors: number
  duplicates: number
  mixedCurrencies: boolean
  totalsByCurrency: Record<string, number>
  /** Comprobantes cuyo PAC es MAS0810247C0. */
  pacMatches: number
}

export interface XmlNode {
  name: string
  local: string
  attrs: Record<string, string>
  children: XmlNode[]
  text: string
}
