/**
 * La promesa en una línea de tiempo: cinco días hábiles, de la llamada a la
 * primera versión que se puede abrir. Componente de SERVIDOR: todo el texto
 * está en el HTML con opacidad 1. La línea se dibuja con `scaleX` ligado a
 * `view()` en CSS; sin soporte o con movimiento reducido queda dibujada.
 */
const DAYS = [
  {
    es: { t: 'Llamada', d: '15 minutos. Dejamos por escrito qué entra.' },
    en: { t: 'Call', d: '15 minutes. We write down what is included.' },
  },
  {
    es: { t: 'Tu proceso', d: 'Datos y pasos reales, no una plantilla.' },
    en: { t: 'Your process', d: 'Real data and steps, not a template.' },
  },
  {
    es: { t: 'Construcción', d: 'La construyo yo, con avances que puedes ver.' },
    en: { t: 'Build', d: 'I build it myself, with progress you can see.' },
  },
  {
    es: { t: 'Ajustes', d: 'La revisamos juntos y la afino.' },
    en: { t: 'Adjust', d: 'We review it together and I refine it.' },
  },
  {
    es: { t: 'Primera versión', d: 'Sin costo. Precio cerrado solo si te gusta.' },
    en: { t: 'First version', d: 'At no cost. Closed price only if you like it.' },
  },
]

export function FiveDays({ en }: { en: boolean }) {
  const lang = en ? 'en' : 'es'
  return (
    <div className="five-days">
      <p className="five-days-kicker">
        <strong>{en ? '5 business days' : '5 días hábiles'}</strong>
        <span>{en ? 'from the call to a version you can open' : 'de la llamada a una versión que se puede abrir'}</span>
      </p>
      <div className="five-days-track">
        <span className="five-days-rail" aria-hidden="true">
          <i />
        </span>
        <ol className="five-days-list">
          {DAYS.map((day, i) => (
            <li key={day[lang].t} style={{ ['--i' as string]: i }} data-last={i === DAYS.length - 1 ? '1' : undefined}>
              <span className="five-days-node" aria-hidden="true">
                {i + 1}
              </span>
              <p className="five-days-day">
                {en ? 'Day' : 'Día'} {i + 1}
              </p>
              <h3>{day[lang].t}</h3>
              <p>{day[lang].d}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
