import type { PhotoKey } from '@/data/photos'
import type { DemoMock } from '@/data/demos'
import { Photo } from '@/components/visuals/photo'

/**
 * Lo visual compartido por la galería de /proyectos y la cabecera de cada
 * ficha: qué foto real le toca a un trabajo (por industria si el giro se
 * reconoce, si no por tipo de solución) y la mini-interfaz ilustrativa.
 * Sin directiva: lo usan componentes de servidor y de cliente.
 */
export type WorkType = 'portal' | 'tablero' | 'flujo' | 'web'

const TYPE_PHOTOS: Record<WorkType, PhotoKey[]> = {
  portal: ['story-portal', 'show-portal', 'caso-envios', 'hero-laptop'],
  tablero: ['story-tablero', 'show-tablero', 'caso-erp', 'hero-equipo'],
  flujo: ['story-flujo', 'show-flujo', 'caso-facturas', 'caso-whatsapp'],
  web: ['story-seo', 'show-seo', 'perfil-escritorio', 'caso-educacion'],
}

const INDUSTRY: [RegExp, PhotoKey][] = [
  [/cl[ií]nic|dental|salud|health|patient|pacient|est[eé]tic/i, 'ind-salud'],
  [/constru|obra|inmobil|real estate|building/i, 'ind-construccion'],
  [/log[ií]st|embarque|shipment|transport|env[ií]o/i, 'ind-logistica'],
  [/manufactur|planta|alimentos|food|agro/i, 'ind-manufactura'],
  [/distribu|ferreter|hardware|farmac|pharma|inventar/i, 'ind-distribuidores'],
  [/contab|account|despacho|law|legal|admisi|seguro|insur|aseguradora/i, 'ind-servicios'],
]

function hash(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

export function photoFor(id: string, type: WorkType, hint: string): PhotoKey {
  for (const [re, key] of INDUSTRY) if (re.test(hint)) return key
  const pool = TYPE_PHOTOS[type]
  return pool[hash(id) % pool.length]
}

/** Una ventana pequeña y nítida sobre la foto. Cifras y nombres de ejemplo. */
const WINDOW: Record<WorkType, [string, string]> = {
  portal: ['Portal', 'Portal'],
  tablero: ['Tablero', 'Dashboard'],
  flujo: ['Flujo', 'Workflow'],
  web: ['Sitio', 'Website'],
}

export function MiniUi({ type, en }: { type: WorkType; en: boolean }) {
  const label = WINDOW[type][en ? 1 : 0]
  return (
    <span className={`wg-ui wg-ui-${type}`} aria-hidden="true">
      <span className="wg-ui-bar">
        <i />
        <i />
        <i />
        <b>{label}</b>
      </span>
      {type === 'portal' ? (
        <span className="wg-ui-body">
          <span className="wg-ui-row is-on">
            <em>{en ? 'Next visit' : 'Próxima cita'}</em>
            <s>10:30</s>
          </span>
          <span className="wg-ui-row">
            <em>{en ? 'Documents' : 'Documentos'}</em>
            <s>3/4</s>
          </span>
          <span className="wg-ui-row">
            <em>{en ? 'Messages' : 'Mensajes'}</em>
            <s>2</s>
          </span>
        </span>
      ) : type === 'tablero' ? (
        <span className="wg-ui-body wg-ui-chart">
          {[38, 62, 48, 80, 66, 92].map((h, i) => (
            <span key={i} style={{ height: `${h}%` }} />
          ))}
        </span>
      ) : type === 'flujo' ? (
        <span className="wg-ui-body wg-ui-steps">
          {(en ? ['Received', 'Review', 'Approved'] : ['Recibido', 'Revisión', 'Aprobado']).map((s, i) => (
            <span key={s} className={i < 2 ? 'is-done' : ''}>
              <i />
              {s}
            </span>
          ))}
        </span>
      ) : (
        <span className="wg-ui-body wg-ui-web">
          <span className="wg-ui-score">
            <s>98</s>
            <em>{en ? 'Performance' : 'Rendimiento'}</em>
          </span>
          <span className="wg-ui-lines">
            <i />
            <i />
            <i />
          </span>
        </span>
      )}
    </span>
  )
}

export const DEMO_TYPE: Record<DemoMock, WorkType> = {
  portal: 'portal',
  calendar: 'portal',
  board: 'tablero',
  tracker: 'flujo',
}

/**
 * La cabecera visual de una ficha: la foto de ambiente a buen tamaño con la
 * mini-interfaz encima. Rotulada siempre: «Ejemplo ilustrativo» en un demo,
 * «Foto ilustrativa» en lo demás.
 */
export function WorkStage({
  id,
  type,
  hint,
  en,
  demo,
}: {
  id: string
  type: WorkType
  hint: string
  en: boolean
  demo: boolean
}) {
  return (
    <figure className="wg-stage">
      <span className="wg-media wg-media-stage">
        <Photo
          k={photoFor(id, type, hint)}
          en={en}
          decorative
          priority
          sizes="(min-width: 80rem) 54rem, (min-width: 40rem) calc(100vw - 6.5rem), calc(100vw - 2.5rem)"
        />
        <MiniUi type={type} en={en} />
        <span className="wg-photo-tag">
          {demo
            ? en
              ? 'Illustrative example'
              : 'Ejemplo ilustrativo'
            : en
              ? 'Illustrative photo'
              : 'Foto ilustrativa'}
        </span>
      </span>
    </figure>
  )
}
