import { Link } from '@/i18n/navigation'
import { Demo, type DemoKind } from './demo'
import { Tabs } from './tabs'
import { Tilt } from './tilt'

type Href = '/dashboards' | '/automatizacion-ia' | '/desarrollo-web' | '/seo-tecnico'

const LAB: { id: string; kind: DemoKind; href: Href; es: [string, string, string]; en: [string, string, string] }[] = [
  {
    id: 'lab-tablero',
    kind: 'board:sales',
    href: '/dashboards',
    es: ['Tablero', 'Las cifras que sí se usan, con su meta.', 'Dashboards a la medida'],
    en: ['Dashboard', 'The numbers people actually use, against a goal.', 'Custom dashboards'],
  },
  {
    id: 'lab-flujo',
    kind: 'flow:invoice',
    href: '/automatizacion-ia',
    es: ['Automatización', 'Un evento que recorre tus sistemas, con aprobación humana.', 'Automatización e IA'],
    en: ['Automation', 'An event running through your systems, with human approval.', 'Automation and AI'],
  },
  {
    id: 'lab-inventario',
    kind: 'stock:warehouse',
    href: '/desarrollo-web',
    es: ['Portal interno', 'Inventario con búsqueda, escaneo y alerta de reorden.', 'Software a la medida'],
    en: ['Internal portal', 'Inventory with search, scanning, and reorder alerts.', 'Custom software'],
  },
  {
    id: 'lab-auditoria',
    kind: 'audit:seo',
    href: '/seo-tecnico',
    es: ['Auditoría', 'Qué revisa una auditoría técnica y qué se arregla primero.', 'SEO técnico'],
    en: ['Audit', 'What a technical audit checks, and what to fix first.', 'Technical SEO'],
  },
]

/**
 * El laboratorio de la portada: las cuatro demos en pestañas. Los cuatro
 * paneles van en el HTML servido; las pestañas solo muestran y ocultan.
 */
export function DemoLab({ en }: { en: boolean }) {
  const lang = en ? 'en' : 'es'
  return (
    <section id="laboratorio" className="r5-lab" aria-labelledby="laboratorio-title">
      <div className="r5-lab-inner">
        <header className="pv-head">
          <p className="pv-eyebrow">{en ? 'Try it' : 'Pruébalo'}</p>
          <h2 id="laboratorio-title" className="pv-h2">
            {en ? 'Four examples you can use.' : 'Cuatro ejemplos que se pueden usar.'}
          </h2>
          <p className="pv-lead">
            {en
              ? 'Illustrative data, real interaction: the kind of first version we build on your process.'
              : 'Datos de ejemplo, interacción real: el tipo de primera versión que construimos sobre tu proceso.'}
          </p>
        </header>
        <Tabs className="mt-10" label={en ? 'Examples' : 'Ejemplos'} tabs={LAB.map((item) => ({ id: item.id, label: item[lang][0] }))}>
          {LAB.map((item) => (
            <div key={item.id} className="r5-lab-panel">
              <div>
                <p className="text-lead text-ink">{item[lang][1]}</p>
                <p className="mt-6">
                  <Link className="link-stylus" href={item.href}>
                    {item[lang][2]} →
                  </Link>
                </p>
              </div>
              <Demo kind={item.kind} en={en} />
            </div>
          ))}
        </Tabs>
      </div>
      <Tilt />
    </section>
  )
}
