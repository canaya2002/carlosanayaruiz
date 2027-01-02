import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { auditBatch } from '../lib/cfdi/audit.ts'
import { batchToCsv, csvCell } from '../lib/cfdi/export-csv.ts'
import { batchToXlsx } from '../lib/cfdi/export-xlsx.ts'
import { parseCfdiXml } from '../lib/cfdi/parse.ts'
import { SAMPLE_CFDI_33, SAMPLE_CFDI_40 } from '../lib/cfdi/sample.ts'
import { parseXmlFallback } from '../lib/cfdi/xml.ts'

describe('CFDI XML parser', () => {
  it('reads a CFDI 4.0 sample with stamp, taxes and line items', () => {
    const parsed = parseCfdiXml(SAMPLE_CFDI_40, 'demo-40.xml')
    assert.equal(parsed.issues.length, 0)
    assert.ok(parsed.invoice)
    const inv = parsed.invoice!
    assert.equal(inv.version, '4.0')
    assert.equal(inv.serie, 'DEMO')
    assert.equal(inv.folio, '1001')
    assert.equal(inv.tipoDeComprobante, 'I')
    assert.equal(inv.moneda, 'MXN')
    assert.equal(inv.formaPago, '03')
    assert.equal(inv.metodoPago, 'PUE')
    assert.equal(inv.subtotal, 1000)
    assert.equal(inv.total, 1160)
    assert.equal(inv.totalImpuestosTrasladados, 160)
    assert.equal(inv.taxes.ivaTrasladado, 160)
    assert.equal(inv.emisorRfc, 'XAXX010101000')
    assert.equal(inv.receptorRfc, 'XEXX010101000')
    assert.equal(inv.receptorUsoCfdi, 'G03')
    assert.equal(inv.uuid, '00000000-0000-4000-8000-000000000001')
    assert.equal(inv.fechaTimbrado, '2026-01-15T10:31:00')
    assert.equal(inv.pacRfc, 'AAA010101AAA')
    assert.equal(inv.conceptos.length, 1)
    assert.equal(inv.conceptos[0]!.descripcion, 'Servicio de demostracion (datos ficticios)')
  })

  it('reads a CFDI 3.3 sample', () => {
    const parsed = parseCfdiXml(SAMPLE_CFDI_33, 'demo-33.xml')
    assert.ok(parsed.invoice)
    assert.equal(parsed.invoice!.version, '3.3')
    assert.equal(parsed.invoice!.folio, '33')
    assert.equal(parsed.invoice!.total, 580)
    assert.equal(parsed.invoice!.uuid, '00000000-0000-4000-8000-000000000033')
    assert.equal(parsed.invoice!.conceptos[0]!.cantidad, '2')
  })

  it('flags malformed XML without throwing', () => {
    const parsed = parseCfdiXml('<cfdi:Comprobante>', 'roto.xml')
    assert.equal(parsed.invoice, null)
    assert.equal(parsed.issues[0]!.code, 'malformed')
  })

  it('flags a well-formed file that is not a CFDI', () => {
    const parsed = parseCfdiXml('<root><a/></root>', 'otro.xml')
    assert.equal(parsed.invoice, null)
    assert.equal(parsed.issues[0]!.code, 'not-cfdi')
  })

  it('flags a CFDI without TimbreFiscalDigital', () => {
    const xml = SAMPLE_CFDI_40.replace(/<cfdi:Complemento>[\s\S]*<\/cfdi:Complemento>/, '')
    const parsed = parseCfdiXml(xml, 'sin-timbre.xml')
    assert.ok(parsed.invoice)
    assert.equal(parsed.invoice!.uuid, '')
    assert.ok(parsed.issues.some((item) => item.code === 'missing-uuid'))
  })

  it('parses attributes with entities', () => {
    const root = parseXmlFallback(
      '<cfdi:Comprobante Version="4.0"><cfdi:Emisor Nombre="A &amp; B"/></cfdi:Comprobante>'
    )
    assert.equal(root.local, 'Comprobante')
    assert.equal(root.children[0]!.attrs.Nombre, 'A & B')
  })
})

describe('CFDI batch consistency', () => {
  it('accepts a balanced voucher', () => {
    const report = auditBatch([parseCfdiXml(SAMPLE_CFDI_40, 'a.xml')])
    assert.equal(report.valid, 1)
    assert.equal(report.warnings, 0)
    assert.equal(report.errors, 0)
    assert.equal(report.totalsByCurrency.MXN, 1160)
    assert.equal(report.pacMatches, 0)
  })

  it('detects PAC MAS0810247C0 from RfcProvCertif without leaving the browser', () => {
    const xml = SAMPLE_CFDI_40.replace('RfcProvCertif="AAA010101AAA"', 'RfcProvCertif="MAS0810247C0"')
    const parsed = parseCfdiXml(xml, 'pac.xml')
    assert.equal(parsed.invoice!.pacRfc, 'MAS0810247C0')
    const report = auditBatch([parsed])
    assert.equal(report.pacMatches, 1)
    assert.equal(report.valid, 1)
  })

  it('flags arithmetic that misses by more than 0.02', () => {
    const xml = SAMPLE_CFDI_40.replace('Total="1160.00"', 'Total="1160.05"')
    const report = auditBatch([parseCfdiXml(xml, 'descuadre.xml')])
    assert.equal(report.warnings, 1)
    assert.ok(report.files[0]!.issues.some((item) => item.code === 'arithmetic'))
  })

  it('allows a 0.02 rounding difference', () => {
    const xml = SAMPLE_CFDI_40.replace('Total="1160.00"', 'Total="1160.02"')
    const report = auditBatch([parseCfdiXml(xml, 'redondeo.xml')])
    assert.equal(report.files[0]!.issues.some((item) => item.code === 'arithmetic'), false)
  })

  it('detects duplicate UUIDs across the batch', () => {
    const report = auditBatch([
      parseCfdiXml(SAMPLE_CFDI_40, 'uno.xml'),
      parseCfdiXml(SAMPLE_CFDI_40, 'dos.xml'),
    ])
    assert.equal(report.duplicates, 2)
    assert.ok(report.files.every((file) => file.issues.some((item) => item.code === 'duplicate-uuid')))
  })

  it('flags mixed currencies and keeps totals separate', () => {
    const usd = SAMPLE_CFDI_33.replace('Moneda="MXN"', 'Moneda="USD"')
    const report = auditBatch([
      parseCfdiXml(SAMPLE_CFDI_40, 'mxn.xml'),
      parseCfdiXml(usd, 'usd.xml'),
    ])
    assert.equal(report.mixedCurrencies, true)
    assert.equal(report.totalsByCurrency.MXN, 1160)
    assert.equal(report.totalsByCurrency.USD, 580)
    assert.ok(report.files.every((file) => file.issues.some((item) => item.code === 'mixed-currency')))
  })
})

describe('CFDI exporters', () => {
  it('writes CSV with a UTF-8 BOM and escaped quotes', () => {
    const xml = SAMPLE_CFDI_40.replace(
      'Servicio de demostracion (datos ficticios)',
      'Servicio &quot;demo&quot;, con coma'
    )
    const csv = batchToCsv(auditBatch([parseCfdiXml(xml, 'demo.xml')]), 'es')
    assert.equal(csv.charCodeAt(0), 0xfeff)
    assert.match(csv, /XAXX010101000/)
    assert.match(csv, /00000000-0000-4000-8000-000000000001/)
  })

  it('neutralizes formula injection in text cells and keeps negative amounts numeric', () => {
    const xml = SAMPLE_CFDI_40.replace('Descuento="0.00"', 'Descuento="-10.00"')
      .replace('Total="1160.00"', 'Total="1170.00"')
      .replace('EMISOR DEMOSTRACION SA DE CV', '=HYPERLINK(&quot;http://example.invalid&quot;)')
      .replace('RECEPTOR DEMOSTRACION', '@SUM(1,1)')
      .replace(
        'Servicio de demostracion (datos ficticios)',
        '+cmd|\'/c calc\'!A0'
      )
    const csv = batchToCsv(auditBatch([parseCfdiXml(xml, '=evil.xml')]), 'es')
    assert.match(csv, /'=evil\.xml/)
    assert.match(csv, /"'=HYPERLINK\(""http:\/\/example\.invalid""\)"/)
    assert.match(csv, /'@SUM\(1,1\)/)
    assert.match(csv, /'\+cmd\|'\/c calc'!A0/)
    assert.match(csv, /,-10,/)
    assert.doesNotMatch(csv, /'-10/)
    assert.match(csv, /,1170,/)
    assert.equal(csvCell('\t=1+1'), "'\t=1+1")
    assert.equal(csvCell('\r=1+1'), '"\'\r=1+1"')
    assert.equal(csvCell(-25.5), '-25.5')
  })

  it('writes a ZIP xlsx with two sheets', () => {
    const bytes = batchToXlsx(auditBatch([parseCfdiXml(SAMPLE_CFDI_40, 'demo.xml')]), 'es')
    assert.equal(bytes[0], 0x50)
    assert.equal(bytes[1], 0x4b)
    const text = new TextDecoder().decode(bytes)
    assert.match(text, /xl\/worksheets\/sheet1.xml/)
    assert.match(text, /xl\/worksheets\/sheet2.xml/)
    assert.match(text, /Resumen/)
    assert.match(text, /Conceptos/)
    assert.match(text, /XAXX010101000/)
  })
})
