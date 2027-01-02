import type { BatchReport } from './types'
import { fileStatus } from './audit'

/** CRC-32 for ZIP stored entries. */
function crc32(data: Uint8Array): number {
  let crc = 0xffffffff
  for (let i = 0; i < data.length; i += 1) {
    crc ^= data[i]!
    for (let j = 0; j < 8; j += 1) {
      const bit = crc & 1
      crc = (crc >>> 1) ^ (bit ? 0xedb88320 : 0)
    }
  }
  return (crc ^ 0xffffffff) >>> 0
}

function u16(n: number): Uint8Array {
  const b = new Uint8Array(2)
  b[0] = n & 0xff
  b[1] = (n >>> 8) & 0xff
  return b
}

function u32(n: number): Uint8Array {
  const b = new Uint8Array(4)
  b[0] = n & 0xff
  b[1] = (n >>> 8) & 0xff
  b[2] = (n >>> 16) & 0xff
  b[3] = (n >>> 24) & 0xff
  return b
}

function concat(parts: Uint8Array[]): Uint8Array {
  const size = parts.reduce((sum, part) => sum + part.length, 0)
  const out = new Uint8Array(size)
  let offset = 0
  for (const part of parts) {
    out.set(part, offset)
    offset += part.length
  }
  return out
}

function encode(text: string): Uint8Array {
  return new TextEncoder().encode(text)
}

function zipStore(files: { name: string; data: Uint8Array }[]): Uint8Array {
  const locals: Uint8Array[] = []
  const centrals: Uint8Array[] = []
  let offset = 0

  for (const file of files) {
    const name = encode(file.name)
    const crc = crc32(file.data)
    const local = concat([
      u32(0x04034b50),
      u16(20),
      u16(0),
      u16(0),
      u16(0),
      u16(0),
      u32(crc),
      u32(file.data.length),
      u32(file.data.length),
      u16(name.length),
      u16(0),
      name,
      file.data,
    ])
    const central = concat([
      u32(0x02014b50),
      u16(20),
      u16(20),
      u16(0),
      u16(0),
      u16(0),
      u16(0),
      u32(crc),
      u32(file.data.length),
      u32(file.data.length),
      u16(name.length),
      u16(0),
      u16(0),
      u16(0),
      u16(0),
      u32(0),
      u32(offset),
      name,
    ])
    locals.push(local)
    centrals.push(central)
    offset += local.length
  }

  const centralDir = concat(centrals)
  const end = concat([
    u32(0x06054b50),
    u16(0),
    u16(0),
    u16(files.length),
    u16(files.length),
    u32(centralDir.length),
    u32(offset),
    u16(0),
  ])
  return concat([...locals, centralDir, end])
}

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function colLetter(index: number): string {
  let n = index + 1
  let out = ''
  while (n > 0) {
    const rem = (n - 1) % 26
    out = String.fromCharCode(65 + rem) + out
    n = Math.floor((n - 1) / 26)
  }
  return out
}

function sheetXml(rows: (string | number | null)[][]): string {
  const body = rows
    .map((row, r) => {
      const cells = row
        .map((value, c) => {
          const ref = `${colLetter(c)}${r + 1}`
          if (typeof value === 'number' && Number.isFinite(value)) {
            return `<c r="${ref}"><v>${value}</v></c>`
          }
          const text = value == null ? '' : String(value)
          return `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${xmlEscape(text)}</t></is></c>`
        })
        .join('')
      return `<row r="${r + 1}">${cells}</row>`
    })
    .join('')
  return (
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">` +
    `<sheetData>${body}</sheetData></worksheet>`
  )
}

export function batchToXlsx(report: BatchReport, locale: 'es' | 'en' = 'es'): Uint8Array {
  const summaryHeader = [
    locale === 'en' ? 'File' : 'Archivo',
    locale === 'en' ? 'Status' : 'Estado',
    'Version',
    locale === 'en' ? 'Series' : 'Serie',
    'Folio',
    locale === 'en' ? 'Date' : 'Fecha',
    locale === 'en' ? 'Type' : 'Tipo',
    locale === 'en' ? 'Currency' : 'Moneda',
    locale === 'en' ? 'Exchange' : 'TipoCambio',
    locale === 'en' ? 'Payment form' : 'FormaPago',
    locale === 'en' ? 'Payment method' : 'MetodoPago',
    'Subtotal',
    locale === 'en' ? 'Discount' : 'Descuento',
    locale === 'en' ? 'Transferred taxes' : 'Trasladados',
    locale === 'en' ? 'Withheld taxes' : 'Retenidos',
    'IVA',
    'ISR',
    'IEPS',
    'Total',
    locale === 'en' ? 'Issuer RFC' : 'RFC emisor',
    locale === 'en' ? 'Issuer' : 'Emisor',
    locale === 'en' ? 'Issuer regime' : 'Regimen emisor',
    locale === 'en' ? 'Receiver RFC' : 'RFC receptor',
    locale === 'en' ? 'Receiver' : 'Receptor',
    'UsoCFDI',
    'UUID',
    locale === 'en' ? 'Stamp date' : 'FechaTimbrado',
    'PAC',
    locale === 'en' ? 'Notes' : 'Avisos',
  ]

  const summary: (string | number | null)[][] = [summaryHeader]
  for (const file of report.files) {
    const inv = file.invoice
    summary.push([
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
      inv?.pacRfc ?? '',
      file.issues.map((item) => item.message[locale]).join(' | '),
    ])
  }

  const linesHeader = [
    locale === 'en' ? 'File' : 'Archivo',
    'UUID',
    locale === 'en' ? 'Product key' : 'ClaveProdServ',
    locale === 'en' ? 'Qty' : 'Cantidad',
    locale === 'en' ? 'Unit key' : 'ClaveUnidad',
    locale === 'en' ? 'Description' : 'Descripcion',
    locale === 'en' ? 'Unit value' : 'ValorUnitario',
    locale === 'en' ? 'Amount' : 'Importe',
    locale === 'en' ? 'Discount' : 'Descuento',
  ]
  const lines: (string | number | null)[][] = [linesHeader]
  for (const file of report.files) {
    const inv = file.invoice
    if (!inv) continue
    for (const concepto of inv.conceptos) {
      lines.push([
        file.fileName,
        inv.uuid,
        concepto.claveProdServ,
        concepto.cantidad,
        concepto.claveUnidad,
        concepto.descripcion,
        concepto.valorUnitario,
        concepto.importe,
        concepto.descuento,
      ])
    }
  }

  const workbook =
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
    `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ` +
    `xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">` +
    `<sheets>` +
    `<sheet name="${locale === 'en' ? 'Summary' : 'Resumen'}" sheetId="1" r:id="rId1"/>` +
    `<sheet name="${locale === 'en' ? 'Line items' : 'Conceptos'}" sheetId="2" r:id="rId2"/>` +
    `</sheets></workbook>`

  const files = [
    {
      name: '[Content_Types].xml',
      data: encode(
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
          `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
          `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>` +
          `<Default Extension="xml" ContentType="application/xml"/>` +
          `<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` +
          `<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
          `<Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>` +
          `</Types>`
      ),
    },
    {
      name: '_rels/.rels',
      data: encode(
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
          `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
          `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>` +
          `</Relationships>`
      ),
    },
    {
      name: 'xl/workbook.xml',
      data: encode(workbook),
    },
    {
      name: 'xl/_rels/workbook.xml.rels',
      data: encode(
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>` +
          `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
          `<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>` +
          `<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>` +
          `</Relationships>`
      ),
    },
    { name: 'xl/worksheets/sheet1.xml', data: encode(sheetXml(summary)) },
    { name: 'xl/worksheets/sheet2.xml', data: encode(sheetXml(lines)) },
  ]

  return zipStore(files)
}
