import {
  attr,
  childrenNamed,
  findDescendant,
  firstChild,
  parseXml,
} from './xml'
import { parseAmount } from './money'
import type {
  CfdiConcepto,
  CfdiInvoice,
  CfdiIssue,
  ParsedFile,
  TaxBreakdown,
  TaxLine,
  XmlNode,
} from './types'

function emptyTaxes(): TaxBreakdown {
  return {
    ivaTrasladado: 0,
    isrRetenido: 0,
    iepsTrasladado: 0,
    ivaRetenido: 0,
    otherTrasladado: 0,
    otherRetenido: 0,
  }
}

function addTax(breakdown: TaxBreakdown, line: TaxLine) {
  const amount = line.importe ?? 0
  if (line.kind === 'traslado') {
    if (line.impuesto === '002') breakdown.ivaTrasladado += amount
    else if (line.impuesto === '003') breakdown.iepsTrasladado += amount
    else breakdown.otherTrasladado += amount
  } else {
    if (line.impuesto === '001') breakdown.isrRetenido += amount
    else if (line.impuesto === '002') breakdown.ivaRetenido += amount
    else breakdown.otherRetenido += amount
  }
}

function readTaxLines(impuestos: XmlNode | undefined): TaxLine[] {
  if (!impuestos) return []
  const lines: TaxLine[] = []
  const traslados = firstChild(impuestos, 'Traslados')
  const retenciones = firstChild(impuestos, 'Retenciones')
  if (traslados) {
    for (const node of childrenNamed(traslados, 'Traslado')) {
      lines.push({
        impuesto: attr(node, 'Impuesto'),
        tipoFactor: attr(node, 'TipoFactor'),
        tasaOCuota: attr(node, 'TasaOCuota'),
        base: parseAmount(attr(node, 'Base')),
        importe: parseAmount(attr(node, 'Importe')),
        kind: 'traslado',
      })
    }
  }
  if (retenciones) {
    for (const node of childrenNamed(retenciones, 'Retencion')) {
      lines.push({
        impuesto: attr(node, 'Impuesto'),
        tipoFactor: attr(node, 'TipoFactor'),
        tasaOCuota: attr(node, 'TasaOCuota'),
        base: parseAmount(attr(node, 'Base')),
        importe: parseAmount(attr(node, 'Importe')),
        kind: 'retencion',
      })
    }
  }
  return lines
}

function readConceptos(root: XmlNode): CfdiConcepto[] {
  const wrap = firstChild(root, 'Conceptos')
  if (!wrap) return []
  return childrenNamed(wrap, 'Concepto').map((node) => ({
    claveProdServ: attr(node, 'ClaveProdServ'),
    cantidad: attr(node, 'Cantidad'),
    claveUnidad: attr(node, 'ClaveUnidad'),
    unidad: attr(node, 'Unidad'),
    descripcion: attr(node, 'Descripcion'),
    valorUnitario: parseAmount(attr(node, 'ValorUnitario')),
    importe: parseAmount(attr(node, 'Importe')),
    descuento: parseAmount(attr(node, 'Descuento')),
    objetoImp: attr(node, 'ObjetoImp'),
  }))
}

function issue(
  code: CfdiIssue['code'],
  severity: CfdiIssue['severity'],
  es: string,
  en: string
): CfdiIssue {
  return { code, severity, message: { es, en } }
}

export function parseCfdiXml(xml: string, fileName: string): ParsedFile {
  let root: XmlNode
  try {
    root = parseXml(xml)
  } catch (error) {
    const detail = error instanceof Error ? error.message : 'XML mal formado'
    return {
      fileName,
      invoice: null,
      issues: [
        issue(
          'malformed',
          'error',
          `XML mal formado: ${detail}`,
          `Malformed XML: ${detail}`
        ),
      ],
    }
  }

  if (root.local !== 'Comprobante') {
    return {
      fileName,
      invoice: null,
      issues: [
        issue(
          'not-cfdi',
          'error',
          'El archivo no es un CFDI: la raíz no es cfdi:Comprobante.',
          'This file is not a CFDI: the root element is not cfdi:Comprobante.'
        ),
      ],
    }
  }

  const version = attr(root, 'Version', 'version')
  const xmlns = attr(root, 'xmlns:cfdi') || Object.values(root.attrs).find((v) => v.includes('/cfd/')) || ''
  const issues: CfdiIssue[] = []
  if (version && version !== '3.3' && version !== '4.0') {
    issues.push(
      issue(
        'unsupported-version',
        'warning',
        `Versión ${version}: se leen 3.3 y 4.0. Los campos se extraen igual, sin garantizar el esquema.`,
        `Version ${version}: 3.3 and 4.0 are supported. Fields are still extracted, without schema guarantees.`
      )
    )
  } else if (!version) {
    issues.push(
      issue(
        'unsupported-version',
        'warning',
        'El comprobante no declara Version.',
        'The voucher does not declare Version.'
      )
    )
  } else if (
    (version === '3.3' && xmlns && !xmlns.includes('/cfd/3')) ||
    (version === '4.0' && xmlns && !xmlns.includes('/cfd/4'))
  ) {
    issues.push(
      issue(
        'unsupported-version',
        'warning',
        `Version ${version} no coincide con el espacio de nombres declarado.`,
        `Version ${version} does not match the declared namespace.`
      )
    )
  }

  const emisor = firstChild(root, 'Emisor')
  const receptor = firstChild(root, 'Receptor')
  const impuestos = firstChild(root, 'Impuestos')
  const taxLines = readTaxLines(impuestos)
  const taxes = emptyTaxes()
  for (const line of taxLines) addTax(taxes, line)

  const stamp = findDescendant(root, 'TimbreFiscalDigital')
  const uuid = stamp ? attr(stamp, 'UUID', 'Uuid') : ''
  const fechaTimbrado = stamp ? attr(stamp, 'FechaTimbrado') : ''
  const pacRfc = stamp ? attr(stamp, 'RfcProvCertif').trim().toUpperCase() : ''

  const invoice: CfdiInvoice = {
    fileName,
    version: version || (xmlns.includes('/cfd/4') ? '4.0' : xmlns.includes('/cfd/3') ? '3.3' : ''),
    serie: attr(root, 'Serie'),
    folio: attr(root, 'Folio'),
    fecha: attr(root, 'Fecha'),
    tipoDeComprobante: attr(root, 'TipoDeComprobante'),
    moneda: attr(root, 'Moneda') || 'MXN',
    tipoCambio: attr(root, 'TipoCambio'),
    formaPago: attr(root, 'FormaPago'),
    metodoPago: attr(root, 'MetodoPago'),
    subtotal: parseAmount(attr(root, 'SubTotal', 'Subtotal')),
    descuento: parseAmount(attr(root, 'Descuento')),
    totalImpuestosTrasladados: parseAmount(impuestos ? attr(impuestos, 'TotalImpuestosTrasladados') : ''),
    totalImpuestosRetenidos: parseAmount(impuestos ? attr(impuestos, 'TotalImpuestosRetenidos') : ''),
    total: parseAmount(attr(root, 'Total')),
    taxes,
    taxLines,
    emisorRfc: emisor ? attr(emisor, 'Rfc') : '',
    emisorNombre: emisor ? attr(emisor, 'Nombre') : '',
    emisorRegimen: emisor ? attr(emisor, 'RegimenFiscal') : '',
    receptorRfc: receptor ? attr(receptor, 'Rfc') : '',
    receptorNombre: receptor ? attr(receptor, 'Nombre') : '',
    receptorUsoCfdi: receptor ? attr(receptor, 'UsoCFDI') : '',
    uuid,
    fechaTimbrado,
    pacRfc,
    conceptos: readConceptos(root),
  }

  if (!uuid) {
    issues.push(
      issue(
        'missing-uuid',
        'warning',
        'Sin UUID: el XML no trae TimbreFiscalDigital. Puede ser un CFDI sin timbrar.',
        'No UUID: the XML has no TimbreFiscalDigital. It may be an unstamped CFDI.'
      )
    )
  }

  if (invoice.total == null) {
    issues.push(
      issue(
        'missing-total',
        'error',
        'El comprobante no declara Total.',
        'The voucher does not declare Total.'
      )
    )
  }

  return { fileName, invoice, issues }
}
