import { getDemoMock, type DemoMock } from '@/data/demos'

/**
 * Maqueta vectorial del demo. No es una captura: se dibuja en CSS y se
 * mantiene nítida a cualquier densidad. Las cifras son de ejemplo y la
 * página lo dice en el texto.
 */
export function DemoScreen({
  slug,
  title,
  locale,
}: {
  slug: string
  title: string
  locale: 'es' | 'en'
}) {
  const mock = getDemoMock(slug)
  const en = locale === 'en'
  return (
    <figure className={`demo-screen demo-${mock}`} aria-label={title}>
      <div className="demo-chrome">
        <span />
        <span />
        <span />
        <strong>{title}</strong>
      </div>
      <ScreenBody mock={mock} en={en} />
      <figcaption>
        {en
          ? 'Concept screen. The figures in the drawing are examples.'
          : 'Pantalla de concepto. Las cifras del dibujo son de ejemplo.'}
      </figcaption>
    </figure>
  )
}

function ScreenBody({ mock, en }: { mock: DemoMock; en: boolean }) {
  if (mock === 'board') {
    return (
      <div className="demo-body demo-cols">
        {(en ? ['New', 'In progress', 'Ready'] : ['Nuevo', 'En curso', 'Listo']).map(
          (col) => (
            <div key={col}>
              <p>{col}</p>
              <i />
              <i />
              <b />
            </div>
          )
        )}
      </div>
    )
  }
  if (mock === 'calendar') {
    return (
      <div className="demo-body">
        <div className="demo-week">
          {Array.from({ length: 7 }, (_, i) => (
            <span key={i} style={{ height: `${28 + ((i * 17) % 48)}%` }} />
          ))}
        </div>
        <ul>
          <li />
          <li />
          <li />
        </ul>
      </div>
    )
  }
  if (mock === 'tracker') {
    return (
      <ol className="demo-body demo-steps">
        {(en
          ? ['Received', 'Review', 'Missing piece', 'Ready']
          : ['Recibido', 'Revisión', 'Falta una pieza', 'Listo']
        ).map((step, i) => (
          <li key={step} data-on={i < 2 ? '1' : '0'}>
            <span>{String(i + 1).padStart(2, '0')}</span>
            {step}
          </li>
        ))}
      </ol>
    )
  }
  return (
    <div className="demo-body demo-rows">
      <div>
        <em />
        <em />
      </div>
      <ul>
        <li />
        <li />
        <li />
        <li />
      </ul>
    </div>
  )
}
