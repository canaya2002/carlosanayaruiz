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
 * Ronda 5: cada foto muestra TECNOLOGÍA EN USO acorde a su sección (escáner,
 * tableta con inventario, tablero en monitor, código, flujo de tareas…). Las
 * claves no cambiaron, así que el código que las consume tampoco.
 *
 * Los recortes existen por una razón concreta, no por estética:
 * `caso-pagos` trae el logo del fabricante en el recibo, `caso-seguros` la
 * barra del navegador con marcas legibles, `ind-manufactura` el
 * de la empresa en la camiseta del operario, `cierre-escritorio` los de los
 * fabricantes de servidores rotulados en el cristal, y las verticales
 * (`caso-gastos`, `banda-teclado`) se pasan a horizontal.
 */
import sharp from 'sharp'
import { createHash } from 'node:crypto'
import { readdir, unlink } from 'node:fs/promises'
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
    es: 'Operario de almacén leyendo con un escáner de código de barras y una tableta con el inventario',
    en: 'Warehouse worker reading a barcode scanner with the inventory on a tablet',
  },
  'hero-equipo': {
    es: 'Equipo alrededor de una laptop con una gráfica de tendencias en pantalla',
    en: 'Team around a laptop with a trend chart on screen',
  },
  'story-portal': {
    es: 'Persona revisando pedidos y cifras de su negocio en una laptop, junto a cajas de envío',
    en: 'Person reviewing orders and figures for their business on a laptop, next to shipping boxes',
  },
  'story-flujo': {
    es: 'Manos escribiendo en una laptop frente a monitores con código y registros de procesos',
    en: 'Hands typing on a laptop in front of monitors showing code and process logs',
  },
  'story-tablero': {
    es: 'Persona señalando un tablero de cifras y gráficas en una pantalla grande',
    en: 'Person pointing at a dashboard of figures and charts on a large screen',
  },
  'story-seo': {
    es: 'Manos en una laptop con un panel de analítica web: barras, pastel y tendencias',
    en: 'Hands on a laptop with a web analytics panel: bars, pie and trends',
  },
  'show-portal': {
    es: 'Dos personas consultan en una laptop un panel con clientes y regiones en un mapa',
    en: 'Two people check a laptop panel with customers and regions on a map',
  },
  'show-tablero': {
    es: 'Persona revisando gráficas y tablas en dos monitores',
    en: 'Person reviewing charts and tables on two monitors',
  },
  'show-flujo': {
    es: 'Tablero de tareas en una pantalla con columnas por hacer, en proceso, en revisión y hecho',
    en: 'Task board on a screen with to-do, processing, review and done columns',
  },
  'show-seo': {
    es: 'Mano sosteniendo un teléfono con un mapa de negocios cercanos en pantalla',
    en: 'Hand holding a phone with a map of nearby businesses on screen',
  },
  'caso-pagos': {
    // el recibo impreso arriba lleva el logo del fabricante de la terminal
    crop: [0, 0.32, 1, 0.68],
    es: 'Manos cobrando en una terminal de punto de venta con tableta',
    en: 'Hands taking a payment on a tablet point-of-sale terminal',
  },
  'caso-erp': {
    es: 'Operario consultando el inventario en una tableta con el escáner en la otra mano',
    en: 'Worker checking inventory on a tablet with a scanner in the other hand',
  },
  'caso-rh': {
    es: 'Entrevista por videollamada en una laptop, con la solicitud impresa en la mano',
    en: 'Video-call interview on a laptop, with the printed application in hand',
  },
  'caso-facturas': {
    es: 'Dos personas cotejando cifras en dos laptops con una calculadora y reportes',
    en: 'Two people checking figures on two laptops with a calculator and reports',
  },
  'caso-envios': {
    crop: [0, 0.1, 1, 0.8],
    es: 'Teléfono leyendo el código de barras de un paquete de envío',
    en: 'Phone reading the barcode on a shipping parcel',
  },
  'caso-seguros': {
    // arriba quedan la barra del navegador y los marcadores, con marcas legibles
    crop: [0, 0.135, 1, 0.865],
    es: 'Dos personas llenando una solicitud en línea en una laptop',
    en: 'Two people filling in an online application on a laptop',
  },
  'caso-whatsapp': {
    es: 'Manos escribiendo un mensaje en un teléfono',
    en: 'Hands typing a message on a phone',
  },
  'caso-firma': {
    es: 'Mano firmando con un lápiz digital sobre una tableta',
    en: 'Hand signing with a digital pen on a tablet',
  },
  'caso-educacion': {
    es: 'Persona tomando notas junto a una laptop con un curso en pantalla',
    en: 'Person taking notes next to a laptop showing a course',
  },
  'caso-gastos': {
    // vertical → horizontal: el teléfono escaneando el documento manda
    crop: [0, 0.3, 1, 0.45],
    es: 'Teléfono escaneando un comprobante impreso para registrarlo',
    en: 'Phone scanning a printed slip to log it',
  },
  'perfil-escritorio': {
    es: 'Monitor con código abierto en un editor, en una oficina',
    en: 'Monitor with code open in an editor, in an office',
  },
  'banda-teclado': {
    // vertical → horizontal: las manos y el teclado mandan; la pantalla, con
    // código, queda de lado en el canto izquierdo y no es el centro.
    crop: [0, 0.3, 1, 0.42],
    es: 'Manos escribiendo de noche en una laptop con código en la pantalla',
    en: 'Hands typing at night on a laptop with code on screen',
  },
  'cierre-escritorio': {
    // el cristal del canto derecho lleva rotulados logos de fabricantes
    crop: [0, 0, 0.86, 1],
    es: 'Persona con una laptop en un centro de datos, frente a los racks de servidores',
    en: 'Person with a laptop in a data center, in front of server racks',
  },
  'practica-equipo': {
    es: 'Equipo frente a una pantalla grande con un tablero de indicadores',
    en: 'Team in front of a large screen showing a KPI dashboard',
  },
  'ind-distribuidores': {
    es: 'Operario de un centro de distribución con escáner de código de barras y tableta',
    en: 'Distribution center worker with a barcode scanner and a tablet',
  },
  'ind-construccion': {
    es: 'Residente de obra con casco revisando una tableta junto a un compañero con radio',
    en: 'Site engineer in a hard hat checking a tablet next to a colleague with a radio',
  },
  'ind-manufactura': {
    // la camiseta del operario lleva el logo de su empresa
    crop: [0, 0.02, 1, 0.58],
    es: 'Operario tocando la pantalla de control de una línea en planta',
    en: 'Operator touching the control screen of a plant line',
  },
  'ind-logistica': {
    es: 'Repartidor revisando la ruta en una tableta junto a la camioneta cargada',
    en: 'Courier checking the route on a tablet next to the loaded van',
  },
  'ind-servicios': {
    es: 'Profesionista trabajando una hoja de cálculo en una laptop junto a sus expedientes',
    en: 'Professional working on a spreadsheet on a laptop next to case files',
  },
  'ind-salud': {
    es: 'Médica revisando una radiografía en una tableta en su consultorio',
    en: 'Doctor reviewing an X-ray on a tablet in her office',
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
  // El nombre lleva el hash del contenido: /_next/image y los CDN cachean por
  // URL, así que una foto sustituida con el mismo nombre seguiría sirviéndose
  // vieja. Nombre nuevo = caché nueva.
  const hash = createHash('sha1').update(file).digest('hex').slice(0, 8)
  const name = `${key}-${hash}.jpg`
  for (const f of await readdir(OUT)) {
    if (f.endsWith('.jpg') && f !== name && (f === `${key}.jpg` || /^[a-z0-9-]+-[0-9a-f]{8}\.jpg$/.test(f) && f.slice(0, -13) === key)) await unlink(`${OUT}/${f}`)
  }
  await writeFile(`${OUT}/${name}`, file)
  const tiny = await sharp(file).resize(16).webp({ quality: 40 }).toBuffer()
  rows.push({
    key,
    src: `/photos/${name}`,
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
