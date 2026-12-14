/**
 * Fotografía de ambiente: recorta, optimiza y genera `data/photos.ts`.
 *
 *   node scripts/photos-build.mjs
 *
 * Fuente: `assets/photos-originales/*.jpg` (descargas de Pexels a 2000 px,
 * fuera de git). Salida: `public/photos/<clave>.jpg` (≤ 1800 px, JPEG
 * progresivo q78 — es la FUENTE de next/image, que sirve AVIF/WebP al
 * navegador) y `data/photos.ts` con medidas reales y un `blurDataURL` de
 * 16 px. Créditos y licencias: `public/photos/CREDITS.md`.
 *
 * Los recortes existen por una razón concreta, no por estética:
 * `caso-seguros` y `show-portal` traen el logo de un fabricante en el
 * canto derecho, `caso-pagos` lo trae en el recibo, y las dos verticales se pasan a horizontal.
 */
import sharp from 'sharp'
import { writeFile, mkdir } from 'node:fs/promises'

const SRC = 'assets/photos-originales'
const OUT = 'public/photos'

// crop en fracciones de la imagen original: [x, y, w, h]
const PHOTOS = {
  'hero-laptop': {
    es: 'Manos sobre el teclado de una laptop con un tablero de barras en pantalla',
    en: 'Hands on a laptop keyboard with a bar-chart dashboard on screen',
  },
  'hero-almacen': {
    es: 'Vista cenital de un almacén con estantes, tarimas y dos personas revisando una tableta',
    en: 'Overhead view of a warehouse with shelves, pallets and two people checking a tablet',
  },
  'hero-equipo': {
    es: 'Equipo de oficina visto desde arriba, trabajando con laptops y reportes impresos',
    en: 'Office team seen from above, working with laptops and printed reports',
  },
  'story-portal': {
    es: 'Manos registrando un paquete en una tableta sobre una mesa de madera',
    en: 'Hands logging a parcel on a tablet on a wooden table',
  },
  'story-flujo': {
    es: 'Pasillo de un almacén en operación, con dos personas moviendo cajas',
    en: 'Aisle of a warehouse in operation, with two people moving boxes',
  },
  'story-tablero': {
    es: 'Sala de juntas con una pantalla que muestra gráficas de barras y de pastel',
    en: 'Meeting room with a screen showing bar and pie charts',
  },
  'story-seo': {
    es: 'Manos sosteniendo un teléfono frente a una laptop, con café al lado',
    en: 'Hands holding a phone in front of a laptop, with coffee nearby',
  },
  'show-portal': {
    crop: [0, 0, 0.84, 1],
    es: 'Persona consultando una tableta mientras sostiene paquetes de envío',
    en: 'Person checking a tablet while holding shipping parcels',
  },
  'show-tablero': {
    es: 'Reunión de trabajo alrededor de una laptop con una gráfica de pastel',
    en: 'Work meeting around a laptop showing a pie chart',
  },
  'show-flujo': {
    es: 'Línea de envasado automatizada en una planta',
    en: 'Automated canning line in a plant',
  },
  'show-seo': {
    crop: [0, 0.43, 1, 0.5],
    es: 'Manos usando un teléfono en penumbra',
    en: 'Hands using a phone in low light',
  },
  'caso-pagos': {
    // el recibo impreso arriba lleva el logo del fabricante de la terminal
    crop: [0, 0.32, 1, 0.68],
    es: 'Manos cobrando en una terminal de punto de venta con tableta',
    en: 'Hands taking a payment on a tablet point-of-sale terminal',
  },
  'caso-erp': {
    es: 'Dos personas recorren un almacén revisando inventario en una tableta',
    en: 'Two people walk a warehouse checking inventory on a tablet',
  },
  'caso-rh': {
    es: 'Entrega de un expediente en un portapapeles sobre un escritorio',
    en: 'A file on a clipboard being handed over across a desk',
  },
  'caso-facturas': {
    es: 'Manos con una calculadora sobre una factura impresa',
    en: 'Hands with a calculator over a printed invoice',
  },
  'caso-envios': {
    crop: [0, 0.2, 1, 0.444],
    es: 'Almacén en movimiento visto desde arriba, con cajas en estantes',
    en: 'Busy warehouse seen from above, with boxes on shelves',
  },
  'caso-seguros': {
    crop: [0, 0, 0.83, 1],
    es: 'Póliza impresa, portapapeles y laptop sobre un escritorio',
    en: 'Printed policy, clipboard and laptop on a desk',
  },
  'caso-whatsapp': {
    es: 'Manos escribiendo un mensaje en un teléfono',
    en: 'Hands typing a message on a phone',
  },
  'caso-firma': {
    es: 'Mano firmando un documento con pluma',
    en: 'Hand signing a document with a pen',
  },
  'caso-educacion': {
    es: 'Persona tomando notas junto a una laptop con un curso en pantalla',
    en: 'Person taking notes next to a laptop showing a course',
  },
  'caso-gastos': {
    es: 'Recibos y comprobantes sobre un escritorio blanco',
    en: 'Receipts and slips on a white desk',
  },
  'perfil-escritorio': {
    crop: [0, 0.18, 1, 0.75],
    es: 'Manos escribiendo en una laptop sobre una mesa de madera',
    en: 'Hands typing on a laptop on a wooden table',
  },
  'banda-teclado': {
    // vertical → horizontal: las manos y el teclado mandan; la pantalla, con
    // código, queda de lado en el canto izquierdo y no es el centro.
    crop: [0, 0.3, 1, 0.42],
    es: 'Manos escribiendo de noche en una laptop con código en la pantalla',
    en: 'Hands typing at night on a laptop with code on screen',
  },
  'cierre-escritorio': {
    es: 'Escritorio en penumbra con una laptop abierta y una lámpara',
    en: 'Dim desk with an open laptop and a lamp',
  },
  'practica-equipo': {
    es: 'Tres personas trabajando con laptops y reportes, vistas desde arriba',
    en: 'Three people working with laptops and reports, seen from above',
  },
  'ind-distribuidores': {
    crop: [0, 0.34, 1, 0.444],
    es: 'Pasillo de un centro de distribución con estantes llenos de cajas',
    en: 'Aisle of a distribution center with shelves full of boxes',
  },
  'ind-construccion': {
    es: 'Dos personas con casco revisan un plano en un terreno en obra',
    en: 'Two people in hard hats review a plan on a building site',
  },
  'ind-manufactura': {
    es: 'Interior de una planta de manufactura con bandas transportadoras',
    en: 'Inside a manufacturing plant with conveyor lines',
  },
  'ind-logistica': {
    es: 'Camioneta de reparto abierta con cajas listas para entregar',
    en: 'Open delivery van with boxes ready to deliver',
  },
  'ind-servicios': {
    es: 'Manos revisando documentos con una calculadora en un despacho',
    en: 'Hands reviewing documents with a calculator in an office',
  },
  'ind-salud': {
    es: 'Vista cenital de una consulta: notas a mano, laptop y café',
    en: 'Overhead view of a consultation: handwritten notes, laptop and coffee',
  },
}

await mkdir(OUT, { recursive: true })
const rows = []
for (const [key, meta] of Object.entries(PHOTOS)) {
  let img = sharp(`${SRC}/${key}.jpg`).rotate()
  const m = await img.metadata()
  if (meta.crop) {
    const [x, y, w, h] = meta.crop
    img = img.extract({
      left: Math.round(x * m.width),
      top: Math.round(y * m.height),
      width: Math.round(w * m.width),
      height: Math.round(h * m.height),
    })
  }
  const buf = await img.toBuffer()
  const out = sharp(buf).resize({ width: 1800, withoutEnlargement: true })
  const file = await out.jpeg({ quality: 78, progressive: true, mozjpeg: true }).toBuffer()
  const fm = await sharp(file).metadata()
  await writeFile(`${OUT}/${key}.jpg`, file)
  const tiny = await sharp(file).resize(16).webp({ quality: 40 }).toBuffer()
  rows.push({
    key,
    src: `/photos/${key}.jpg`,
    width: fm.width,
    height: fm.height,
    blur: `data:image/webp;base64,${tiny.toString('base64')}`,
    alt: { es: meta.es, en: meta.en },
  })
  console.log(key, fm.width, fm.height, Math.round(file.length / 1024) + ' KB')
}

const body = `// GENERADO por scripts/photos-build.mjs — no editar a mano.
// Fotografía de ambiente (Pexels, licencia libre para uso comercial).
// Créditos: public/photos/CREDITS.md. Son AMBIENTE, nunca «nuestros clientes».

export interface Photo {
  src: string
  width: number
  height: number
  blur: string
  alt: { es: string; en: string }
}

export const PHOTOS = {
${rows
  .map(
    (r) =>
      `  '${r.key}': {\n    src: '${r.src}',\n    width: ${r.width},\n    height: ${r.height},\n    blur: '${r.blur}',\n    alt: {\n      es: ${JSON.stringify(r.alt.es)},\n      en: ${JSON.stringify(r.alt.en)},\n    },\n  },`
  )
  .join('\n')}
} satisfies Record<string, Photo>

export type PhotoKey = keyof typeof PHOTOS
`
await writeFile('data/photos.ts', body.replace(/"/g, "'"))
