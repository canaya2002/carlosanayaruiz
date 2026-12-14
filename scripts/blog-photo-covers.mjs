/**
 * Portadas del blog con fotografía real de Pexels (licencia libre, uso comercial).
 *
 * Reemplaza los renders 3D generados por IA. Una foto distinta por artículo,
 * tomada del grupo temático de su clúster, con UN SOLO tratamiento para las 105:
 * desaturado cálido (saturación 0.28 + virado sepia leve), 1600×900, WebP q72.
 * El tratamiento va horneado en el archivo para que el índice, el artículo,
 * la tarjeta OG, el feed y el correo muestren exactamente la misma imagen.
 *
 * Entrada: scripts/blog-photo-catalog.tsv (cluster, id de Pexels, autor, alt
 *          y, desde la ronda 5, una 5.ª columna que mete el id en el nombre)
 *          y los originales en assets/blog-photos/{id}.jpg (fuera de git).
 * Salida:  public/blog/{slug}-foto-carlos-anaya-ruiz.webp,
 *          data/blog-covers.json y data/blog-photo-credits.json.
 * Luego:   npm run blog:data
 */
import { readFileSync, writeFileSync, readdirSync, unlinkSync, existsSync } from 'node:fs'
import { createRequire } from 'node:module'
const sharp = createRequire(import.meta.url)('sharp')

const CLUSTER_KEY = {
  'IA aplicada a negocios': 'ia',
  'Automatización e IA agéntica': 'auto',
  'Ciberseguridad': 'sec',
  'Cloud, DevOps y costos': 'cloud',
  'Construir y monetizar SaaS': 'saas',
  'Desarrollo full-stack moderno': 'dev',
  'El stack del desarrollador independiente': 'indie',
  'Privacidad, cumplimiento y regulación': 'priv',
  'SEO, GEO y AEO': 'seo',
  'Tendencias y futuro': 'trend',
}
// Si un grupo se queda corto, toma de uno vecino antes que repetir una foto.
const FALLBACK = { saas: ['ia', 'indie', 'dev'], ia: ['saas'], sec: ['priv'], priv: ['sec'] }

const pools = {}
const meta = {}
for (const line of readFileSync('scripts/blog-photo-catalog.tsv', 'utf8').split('\n')) {
  if (!line.trim()) continue
  const [k, id, author, alt, rev] = line.split('\t')
  ;(pools[k] ??= []).push(id)
  meta[id] = { author, alt, rev: Boolean(rev) }
}

const src = readFileSync('data/blog.ts', 'utf8')
const posts = [...src.matchAll(/n: (\d+),\n\s+slug: "([^"]+)"[\s\S]*?cluster: "([^"]+)"/g)].map(
  (m) => ({ n: +m[1], slug: m[2], cluster: m[3] })
)
if (posts.length < 100) throw new Error(`solo ${posts.length} artículos leídos`)

const used = new Set()
const take = (k) => {
  for (const key of [k, ...(FALLBACK[k] ?? [])]) {
    const id = pools[key]?.find((i) => !used.has(i))
    if (id) return used.add(id), id
  }
  throw new Error(`sin fotos para ${k}`)
}

const covers = {}
const credits = {}
const keep = new Set()
for (const p of posts) {
  const k = CLUSTER_KEY[p.cluster]
  if (!k) throw new Error(`clúster desconocido: ${p.cluster}`)
  const id = take(k)
  // `/blog/*` se sirve `immutable`: una foto NUEVA tiene que llegar con un nombre
  // NUEVO o el visitante que ya la tiene en caché seguiría viendo la vieja. Las
  // líneas del catálogo con 5.ª columna (ronda 5 en adelante) llevan el id de
  // Pexels en el nombre, así que cambiar la foto cambia la URL sola. Las líneas
  // sin ella conservan el nombre histórico: si cambias su id, añade la columna.
  const file = meta[id].rev
    ? `${p.slug}-foto-${id}-carlos-anaya-ruiz.webp`
    : `${p.slug}-foto-carlos-anaya-ruiz.webp`
  keep.add(file)
  const out = `public/blog/${file}`
  if (!existsSync(out)) {
    const graded = await sharp(`assets/blog-photos/${id}.jpg`)
      .rotate()
      .resize(1600, 900, { fit: 'cover', position: 'attention' })
      .modulate({ saturation: 0.28, brightness: 0.97 })
      .recomb([
        [1.04, 0.02, 0.0],
        [0.01, 1.0, 0.0],
        [0.0, 0.02, 0.9],
      ])
      .linear(1.03, -3)
      .toBuffer()
    // Presupuesto: 160 kB por portada. Las fotos de pantalla con código son
    // ruido fino y piden menos calidad; las lisas se quedan en q72.
    let buf
    for (const quality of [72, 64, 56, 48]) {
      buf = await sharp(graded).webp({ quality, effort: 6 }).toBuffer()
      if (buf.length <= 160_000) break
    }
    // Último recurso para texturas muy finas: un desenfoque de medio píxel,
    // invisible a 1600 px y mucho más barato que bajar la calidad hasta el bloque.
    for (const sigma of [0.6, 0.9]) {
      if (buf.length <= 160_000) break
      buf = await sharp(graded).blur(sigma).webp({ quality: 60, effort: 6 }).toBuffer()
    }
    writeFileSync(out, buf)
  }
  covers[p.n] = { src: `/blog/${file}`, alt: meta[id].alt }
  credits[p.n] = { id, author: meta[id].author, url: `https://www.pexels.com/photo/${id}/` }
}

for (const f of readdirSync('public/blog')) if (f.endsWith('-carlos-anaya-ruiz.webp') && !keep.has(f)) unlinkSync(`public/blog/${f}`)
writeFileSync('data/blog-covers.json', JSON.stringify(covers, null, 2) + '\n')
writeFileSync('data/blog-photo-credits.json', JSON.stringify(credits, null, 2) + '\n')
console.log(`${posts.length} portadas, ${used.size} fotos únicas`)
