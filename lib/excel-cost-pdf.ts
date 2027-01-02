/**
 * PDF de una página con el resultado de la calculadora.
 * Sin librería: el archivo se arma en el navegador y no viaja a ningún servidor.
 */

export interface ExcelCostPdfInput {
  en: boolean
  people: number
  hours: number
  currency: 'MXN' | 'USD'
  costPerHour: number
  fx: number
  costYear: number
  costMonth: number
  hoursYear: number
  workWeeks: number
}

function pdfEscape(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

function winAnsi(text: string): string {
  const map: Record<string, string> = {
    á: '\xE1',
    é: '\xE9',
    í: '\xED',
    ó: '\xF3',
    ú: '\xFA',
    ñ: '\xF1',
    Á: '\xC1',
    É: '\xC9',
    Í: '\xCD',
    Ó: '\xD3',
    Ú: '\xDA',
    Ñ: '\xD1',
    ü: '\xFC',
    Ü: '\xDC',
    '¿': '\xBF',
    '¡': '\xA1',
  }
  return [...text].map((char) => map[char] ?? (char.charCodeAt(0) < 128 ? char : '?')).join('')
}

function line(text: string, x: number, y: number, size = 12): string {
  return `BT /F1 ${size} Tf ${x} ${y} Td (${pdfEscape(winAnsi(text))}) Tj ET`
}

export function excelCostPdf(input: ExcelCostPdfInput): Uint8Array {
  const title = input.en ? 'Excel cost estimate' : 'Estimacion de costo en Excel'
  const rows = input.en
    ? [
        `People: ${input.people}`,
        `Hours per person per week: ${input.hours}`,
        `Cost per hour: ${input.costPerHour} ${input.currency}`,
        `Exchange rate: ${input.fx.toFixed(2)} MXN per USD`,
        `Hours per year: ${Math.round(input.hoursYear)}`,
        `Work weeks of 40 hours: ${Math.round(input.workWeeks)}`,
        `Cost per month: ${Math.round(input.costMonth)} ${input.currency}`,
        `Cost per year: ${Math.round(input.costYear)} ${input.currency}`,
      ]
    : [
        `Personas: ${input.people}`,
        `Horas por persona a la semana: ${input.hours}`,
        `Costo por hora: ${input.costPerHour} ${input.currency}`,
        `Tipo de cambio: ${input.fx.toFixed(2)} MXN por USD`,
        `Horas al año: ${Math.round(input.hoursYear)}`,
        `Semanas de 40 horas: ${Math.round(input.workWeeks)}`,
        `Costo al mes: ${Math.round(input.costMonth)} ${input.currency}`,
        `Costo al año: ${Math.round(input.costYear)} ${input.currency}`,
      ]

  const content = [
    line(title, 56, 740, 18),
    line('Carlos Anaya Ruiz', 56, 716, 11),
    ...rows.map((row, index) => line(row, 56, 680 - index * 22, 12)),
    line(
      input.en
        ? 'Calculated in the browser. Figures are not sent anywhere.'
        : 'Calculado en el navegador. Las cifras no se envian a ningun lado.',
      56,
      480,
      10
    ),
  ].join('\n')

  const objects = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  ]

  let body = '%PDF-1.4\n'
  const offsets = [0]
  objects.forEach((object, index) => {
    offsets.push(body.length)
    body += `${index + 1} 0 obj\n${object}\nendobj\n`
  })
  const xref = body.length
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
  for (let i = 1; i <= objects.length; i += 1) {
    body += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
  }
  body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`
  const bytes = new Uint8Array(body.length)
  for (let i = 0; i < body.length; i += 1) bytes[i] = body.charCodeAt(i) & 0xff
  return bytes
}
