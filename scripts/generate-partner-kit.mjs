#!/usr/bin/env node
/**
 * Kit de una página para /es/aliados y /en/partners.
 * El texto sale de la propia página de aliados. Se regenera en CI.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { PDFDocument, rgb } from 'pdf-lib'
import fontkit from '@pdf-lib/fontkit'

const blocks = [
  ['Tú conservas la relación', 'El cliente sigue siendo tuyo. No lo rodeo, y no pongo mi nombre en el trabajo salvo que lo pidas.'],
  ['Yo hago la parte técnica', 'El portal, el cotizador, el tablero, la automatización y el puente con Excel, CONTPAQi u Odoo.'],
  ['10% del primer proyecto, solo si hay venta', 'La referencia es el 10% del primer proyecto, y solo cuando se cierra una venta. Nada por una conversación que no cierra. Después de ese primer proyecto, la referencia termina.'],
  ['O marca blanca', 'El mismo trabajo bajo tu marca, con alcance por escrito, en lugar de la referencia. Se elige una de las dos antes de empezar.'],
  ['Entrega compartida', 'Tu equipo lleva la relación y el nuestro la parte técnica, con un solo alcance.'],
  ['Implantación', 'Cuando el cliente ya tiene Odoo, CONTPAQi o un ERP y falta el puente.'],
]

const pdf = await PDFDocument.create()
pdf.registerFontkit(fontkit)
const regular = await pdf.embedFont(readFileSync('scripts/fonts/Inter-Regular.ttf'), { subset: true })
const bold = await pdf.embedFont(readFileSync('scripts/fonts/Inter-Bold.ttf'), { subset: true })
const page = pdf.addPage([612, 792])
const ink = rgb(0.07, 0.08, 0.1)
const muted = rgb(0.28, 0.3, 0.34)

page.drawText('Kit ejecutivo de alianzas', { x: 48, y: 736, size: 22, font: bold, color: ink })
page.drawText('Tú conservas al cliente. Yo construyo.', { x: 48, y: 708, size: 12, font: regular, color: muted })
page.drawText('Carlos Anaya Ruiz  ·  carlosanayaruiz.com/es/aliados', { x: 48, y: 688, size: 10, font: regular, color: muted })

let y = 650
for (const [title, detail] of blocks) {
  page.drawText(title, { x: 48, y, size: 12, font: bold, color: ink })
  y -= 16
  const words = detail.split(' ')
  let line = ''
  for (const word of words) {
    const next = line ? `${line} ${word}` : word
    if (regular.widthOfTextAtSize(next, 10) > 516) {
      page.drawText(line, { x: 48, y, size: 10, font: regular, color: muted })
      y -= 13
      line = word
    } else {
      line = next
    }
  }
  if (line) {
    page.drawText(line, { x: 48, y, size: 10, font: regular, color: muted })
    y -= 22
  }
}

page.drawText('Registro de oportunidad: el formulario de /es/aliados. La confirmación llega en menos de 90 segundos.', {
  x: 48,
  y: 72,
  size: 9,
  font: regular,
  color: muted,
})
page.drawText('Contacto: carlos@carlosanayaweb.com', { x: 48, y: 56, size: 9, font: regular, color: ink })

mkdirSync('public/descargas', { recursive: true })
writeFileSync('public/descargas/kit-ejecutivo-alianzas.pdf', await pdf.save())
console.log('wrote public/descargas/kit-ejecutivo-alianzas.pdf')
