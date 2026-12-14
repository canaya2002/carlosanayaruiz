import { Visual, type VisualKind } from '@/components/visuals/scenes'
import { PHOTOS, type PhotoKey } from '@/data/photos'

/**
 * Ronda 8: el dueño rechazó las fotos de stock («se ven full IA», «baja
 * calidad»). Cada clave que antes pintaba una foto ahora pinta una interfaz
 * construida en código —tablero, inventario, portal, flujo, cotizador—,
 * nítida a cualquier resolución, con su propia animación de entrada y
 * reacción al pasar el cursor. La API no cambia (`k`, `sizes`, `fill`…),
 * así que todos los lugares que usaban <Photo> heredan la escena sin tocarlos.
 * Nada se descarga: cero bytes de imagen.
 */
const SCENE: Record<PhotoKey, VisualKind> = {
  'hero-laptop': 'kpi',
  'hero-almacen': 'orders',
  'hero-equipo': 'modules',
  'story-portal': 'portal',
  'story-flujo': 'pipeline',
  'story-tablero': 'kpi-ops',
  'story-seo': 'vitals',
  'show-portal': 'portal-orders',
  'show-tablero': 'kpi-ops',
  'show-flujo': 'pipeline-invoices',
  'show-seo': 'lighthouse',
  'caso-pagos': 'client-portal',
  'caso-erp': 'erp-map',
  'caso-rh': 'calendar',
  'caso-facturas': 'quote',
  'caso-envios': 'shipments',
  'caso-seguros': 'matters',
  'caso-whatsapp': 'inbox',
  'caso-firma': 'whitelabel',
  'caso-educacion': 'agenda',
  'caso-gastos': 'pipeline-invoices',
  'perfil-escritorio': 'python-run',
  'banda-teclado': 'systems',
  'cierre-escritorio': 'systems-cloud',
  'practica-equipo': 'industries',
  'ind-distribuidores': 'orders',
  'ind-construccion': 'site',
  'ind-manufactura': 'line',
  'ind-logistica': 'shipments',
  'ind-servicios': 'matters',
  'ind-salud': 'agenda',
} as Record<PhotoKey, VisualKind>

export function sceneFor(k: PhotoKey): VisualKind {
  return SCENE[k] ?? 'kpi'
}

export function Photo({
  k,
  en,
  className,
  fill = true,
  decorative = false,
}: {
  k: PhotoKey
  en: boolean
  sizes?: string
  className?: string
  fill?: boolean
  priority?: boolean
  decorative?: boolean
  quality?: 60 | 75
}) {
  const p = PHOTOS[k]
  const kind = sceneFor(k)
  void decorative
  return (
    <span
      className={['v8-scene', fill ? 'v8-scene-fill' : 'v8-scene-box', className].filter(Boolean).join(' ')}
      data-scene={kind}
      aria-hidden="true"
      style={fill ? undefined : { aspectRatio: `${p.width} / ${p.height}` }}
    >
      <span className="v8-scene-glow" aria-hidden="true" />
      <span className="v8-scene-ui">
        <Visual kind={kind} en={en} compact />
      </span>
    </span>
  )
}
