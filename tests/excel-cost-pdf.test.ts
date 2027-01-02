import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { excelCostPdf } from '../lib/excel-cost-pdf.ts'

describe('Excel cost PDF', () => {
  it('writes a one-page PDF with the editable exchange rate and the yearly cost', () => {
    const bytes = excelCostPdf({
      en: false,
      people: 3,
      hours: 8,
      currency: 'MXN',
      costPerHour: 150,
      fx: 20,
      costYear: 172800,
      costMonth: 14400,
      hoursYear: 1152,
      workWeeks: 28.8,
    })
    const text = new TextDecoder('latin1').decode(bytes)
    assert.equal(text.startsWith('%PDF-1.4'), true)
    assert.match(text, /%%EOF/)
    assert.match(text, /20\.00 MXN por USD/)
    assert.match(text, /172800 MXN/)
    assert.match(text, /\/WinAnsiEncoding/)
  })
})
