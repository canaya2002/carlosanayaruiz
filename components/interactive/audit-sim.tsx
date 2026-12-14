'use client'

import { useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { useAutoPlay } from './use-auto'
import { DemoFrame } from './frame'
import { reducedMotion } from './use-seen'

/**
 * Auditoría SIMULADA. No consulta la URL —no hay una sola petición de red— y
 * lo dice en pantalla: el resultado sale de una semilla calculada a partir
 * del texto escrito, así que la misma URL da siempre la misma lectura. Sirve
 * para enseñar QUÉ se revisa y cómo se prioriza, no para medir un sitio.
 */

export type AuditPreset = 'seo' | 'gbp'

type L = { es: string; en: string }
type Verdict = 'pass' | 'warn' | 'fail'
interface Check {
  k: L
  weight: number
  note: Record<Verdict, L>
}

const PRESETS: Record<AuditPreset, { title: L; field: L; examples: string[]; checks: Check[] }> = {
  seo: {
    title: { es: 'Auditoría técnica · simulación', en: 'Technical audit · simulation' },
    field: { es: 'URL a revisar', en: 'URL to review' },
    examples: ['tienda-ejemplo.com', 'despacho-ejemplo.mx', 'clinica-ejemplo.com/servicios'],
    checks: [
      { k: { es: 'Indexación y robots', en: 'Indexing and robots' }, weight: 14, note: { pass: { es: 'Indexable, sin bloqueos', en: 'Indexable, no blocks' }, warn: { es: '3 URLs con noindex por plantilla', en: '3 URLs noindexed by template' }, fail: { es: 'robots.txt bloquea /productos', en: 'robots.txt blocks /products' } } },
      { k: { es: 'Canónicas', en: 'Canonicals' }, weight: 10, note: { pass: { es: 'Coinciden con la URL', en: 'Match the URL' }, warn: { es: 'Parámetros sin canónica', en: 'Parameters without canonical' }, fail: { es: 'Apuntan a la portada', en: 'Point to the home page' } } },
      { k: { es: 'Títulos y descripciones', en: 'Titles and descriptions' }, weight: 10, note: { pass: { es: 'Únicos y en rango', en: 'Unique and in range' }, warn: { es: '12 títulos duplicados', en: '12 duplicate titles' }, fail: { es: 'Sin descripción en 40% de páginas', en: 'No description on 40% of pages' } } },
      { k: { es: 'Un solo h1', en: 'One h1' }, weight: 6, note: { pass: { es: 'Correcto', en: 'Correct' }, warn: { es: 'Dos h1 en la plantilla de blog', en: 'Two h1 on the blog template' }, fail: { es: 'Sin h1 en la portada', en: 'No h1 on the home page' } } },
      { k: { es: 'Datos estructurados', en: 'Structured data' }, weight: 12, note: { pass: { es: 'Válidos, sin errores', en: 'Valid, no errors' }, warn: { es: 'Falta Organization', en: 'Organization missing' }, fail: { es: 'Product con errores', en: 'Product with errors' } } },
      { k: { es: 'Sitemap', en: 'Sitemap' }, weight: 8, note: { pass: { es: 'Al día y declarado', en: 'Up to date and declared' }, warn: { es: 'Incluye URLs que redirigen', en: 'Includes redirecting URLs' }, fail: { es: 'No existe', en: 'Missing' } } },
      { k: { es: 'LCP (carga)', en: 'LCP (loading)' }, weight: 16, note: { pass: { es: '1.9 s · bien', en: '1.9 s · good' }, warn: { es: '3.1 s · mejorable', en: '3.1 s · needs work' }, fail: { es: '5.4 s · lento', en: '5.4 s · poor' } } },
      { k: { es: 'CLS (estabilidad)', en: 'CLS (stability)' }, weight: 12, note: { pass: { es: '0.02 · bien', en: '0.02 · good' }, warn: { es: '0.14 · mejorable', en: '0.14 · needs work' }, fail: { es: '0.31 · se mueve', en: '0.31 · shifts' } } },
      { k: { es: 'INP (respuesta)', en: 'INP (responsiveness)' }, weight: 12, note: { pass: { es: '120 ms · bien', en: '120 ms · good' }, warn: { es: '310 ms · mejorable', en: '310 ms · needs work' }, fail: { es: '620 ms · lento', en: '620 ms · poor' } } },
    ],
  },
  gbp: {
    title: { es: 'Revisión de ficha · simulación', en: 'Profile review · simulation' },
    field: { es: 'Nombre del negocio', en: 'Business name' },
    examples: ['Taller Ejemplo', 'Consultorio Ejemplo', 'Ferretería Ejemplo'],
    checks: [
      { k: { es: 'Categoría principal', en: 'Primary category' }, weight: 16, note: { pass: { es: 'Específica y correcta', en: 'Specific and correct' }, warn: { es: 'Demasiado genérica', en: 'Too generic' }, fail: { es: 'No corresponde al giro', en: 'Does not match the business' } } },
      { k: { es: 'Nombre, dirección y teléfono', en: 'Name, address, and phone' }, weight: 14, note: { pass: { es: 'Iguales en sitio y ficha', en: 'Same on site and profile' }, warn: { es: 'Teléfono distinto en el sitio', en: 'Different phone on the site' }, fail: { es: 'Dos fichas duplicadas', en: 'Two duplicate profiles' } } },
      { k: { es: 'Horario', en: 'Hours' }, weight: 8, note: { pass: { es: 'Con días festivos', en: 'Includes holidays' }, warn: { es: 'Sin horario especial', en: 'No special hours' }, fail: { es: 'Sin horario', en: 'No hours' } } },
      { k: { es: 'Fotos', en: 'Photos' }, weight: 10, note: { pass: { es: 'Recientes y propias', en: 'Recent and your own' }, warn: { es: 'La última tiene 14 meses', en: 'Latest is 14 months old' }, fail: { es: 'Solo fotos de terceros', en: 'Only third-party photos' } } },
      { k: { es: 'Reseñas respondidas', en: 'Reviews answered' }, weight: 16, note: { pass: { es: '9 de cada 10', en: '9 out of 10' }, warn: { es: '4 de cada 10', en: '4 out of 10' }, fail: { es: 'Ninguna', en: 'None' } } },
      { k: { es: 'Servicios o productos', en: 'Services or products' }, weight: 12, note: { pass: { es: 'Completos', en: 'Complete' }, warn: { es: 'Sin descripción', en: 'No descriptions' }, fail: { es: 'Vacíos', en: 'Empty' } } },
      { k: { es: 'Descripción', en: 'Description' }, weight: 10, note: { pass: { es: 'Clara, sin relleno', en: 'Clear, no filler' }, warn: { es: 'Repite palabras clave', en: 'Keyword stuffing' }, fail: { es: 'Vacía', en: 'Empty' } } },
      { k: { es: 'Enlace al sitio', en: 'Website link' }, weight: 14, note: { pass: { es: 'Con UTM para medirlo', en: 'With UTM to measure it' }, warn: { es: 'Sin UTM', en: 'No UTM' }, fail: { es: 'Lleva a una página rota', en: 'Leads to a broken page' } } },
    ],
  },
}

/** FNV-1a: la misma entrada, la misma lectura. */
function seed(text: string) {
  let h = 2166136261
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}
function verdicts(text: string, n: number): Verdict[] {
  let h = seed(text.trim().toLowerCase() || 'x')
  return Array.from({ length: n }, () => {
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0
    const r = h % 10
    return r < 5 ? 'pass' : r < 8 ? 'warn' : 'fail'
  })
}
const POINTS: Record<Verdict, number> = { pass: 1, warn: 0.5, fail: 0 }

export function AuditSim({ preset = 'seo', en, compact = false }: { preset?: AuditPreset; en: boolean; compact?: boolean }) {
  const p = PRESETS[preset]
  const lang = en ? 'en' : 'es'
  const uid = useId()
  const [input, setInput] = useState(p.examples[0]!)
  const [target, setTarget] = useState<string | null>(null)
  const [done, setDone] = useState(0)
  const timer = useRef<number | undefined>(undefined)
  const frameRef = useRef<HTMLDivElement>(null)
  const exIdx = useRef(0)
  const startRef = useRef<(v: string) => void>(() => {})
  // r7: la revisión corre sola y va pasando por los ejemplos.
  useAutoPlay(frameRef, () => {
    const ex = p.examples[exIdx.current % p.examples.length]!
    exIdx.current += 1
    setInput(ex)
    startRef.current(ex)
  }, 5200)

  useEffect(() => () => window.clearInterval(timer.current), [])

  const checks = compact ? p.checks.slice(0, 5) : p.checks
  const result = target ? verdicts(target, checks.length) : []
  const total = checks.reduce((sum, c) => sum + c.weight, 0)
  const score = Math.round(
    (checks.slice(0, done).reduce((sum, c, i) => sum + c.weight * POINTS[result[i]!], 0) / total) * 100
  )
  const finished = target !== null && done >= checks.length

  const start = (value: string) => {
    const text = value.trim()
    if (!text) return
    window.clearInterval(timer.current)
    setTarget(text)
    if (reducedMotion()) {
      setDone(checks.length)
      return
    }
    setDone(0)
    let k = 0
    timer.current = window.setInterval(() => {
      k += 1
      setDone(k)
      if (k >= checks.length) window.clearInterval(timer.current)
    }, 260)
  }

  useEffect(() => {
    startRef.current = start
  })

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    start(input)
  }

  const mark: Record<Verdict, string> = { pass: '✓', warn: '!', fail: '×' }
  const word: Record<Verdict, string> = {
    pass: en ? 'passes' : 'bien',
    warn: en ? 'improve' : 'mejorable',
    fail: en ? 'fix first' : 'arreglar primero',
  }
  const fixFirst = finished ? checks.filter((_, i) => result[i] === 'fail').map((c) => c.k[lang]) : []

  return (
    <DemoFrame en={en} compact={compact} title={p.title[lang]} frameRef={frameRef}>
      <form className="r5-audit-form" onSubmit={onSubmit}>
        <label htmlFor={`${uid}-u`} className="r5-label">
          {p.field[lang]}
        </label>
        <div className="r5-audit-row">
          <input
            id={`${uid}-u`}
            type="text"
            inputMode={preset === 'seo' ? 'url' : 'text'}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
        </div>
        <div className="r5-examples" role="group" aria-label={en ? 'Examples' : 'Ejemplos'}>
          {p.examples.map((ex) => (
            <span
              key={ex}
              className="r5-chip r7-ind"
              data-on={target === ex ? '' : undefined}
              onClick={() => {
                setInput(ex)
                start(ex)
              }}
            >
              {ex}
            </span>
          ))}
        </div>
        <p className="r5-fine">
          {en
            ? 'Simulation: nothing is fetched. The same text always gives the same reading.'
            : 'Simulación: no se consulta nada. El mismo texto da siempre la misma lectura.'}
        </p>
      </form>

      <div className="r5-audit-out">
        <div className="r5-score" data-on={target ? '' : undefined}>
          <span className="r5-score-num r5-mono" aria-hidden="true">
            {target ? score : '—'}
          </span>
          <span className="r5-score-bar" aria-hidden="true">
            <i style={{ transform: `scaleX(${target ? score / 100 : 0})` }} />
          </span>
          <span className="r5-score-label">
            {target ? (finished ? (en ? 'Score' : 'Puntaje') : en ? 'Reviewing…' : 'Revisando…') : en ? 'No review yet' : 'Sin revisar'}
          </span>
        </div>
        <ul className="r5-checks">
          {checks.map((check, i) => {
            const v = i < done ? result[i]! : null
            return (
              <li key={check.k.es} data-v={v ?? 'idle'}>
                <span className="r5-check-mark" aria-hidden="true">
                  {v ? mark[v] : '·'}
                </span>
                <span className="r5-check-k">{check.k[lang]}</span>
                <span className="r5-check-note">{v ? check.note[v][lang] : en ? 'pending' : 'pendiente'}</span>
                {v ? <span className="r5-sr"> — {word[v]}</span> : null}
              </li>
            )
          })}
        </ul>
        <p className="r5-reading" aria-live="polite">
          {finished
            ? en
              ? `Score ${score}/100 for ${target}. ${fixFirst.length ? `Fix first: ${fixFirst.join(', ')}.` : 'Nothing critical.'}`
              : `Puntaje ${score}/100 para ${target}. ${fixFirst.length ? `Primero: ${fixFirst.join(', ')}.` : 'Nada crítico.'}`
            : ''}
        </p>
      </div>
    </DemoFrame>
  )
}
