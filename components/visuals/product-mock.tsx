export type MockVariant = 'portal' | 'board' | 'calendar' | 'tracker'

const COPY: Record<MockVariant, { es: string[]; en: string[] }> = {
  portal: {
    es: ['Próxima cita', 'Resultado', 'Mensaje'],
    en: ['Next visit', 'Result', 'Message'],
  },
  board: {
    es: ['Nuevo', 'En curso', 'Listo'],
    en: ['New', 'Active', 'Ready'],
  },
  calendar: {
    es: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'],
    en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
  },
  tracker: {
    es: ['Recibido', 'Revisión', 'Falta', 'Listo'],
    en: ['Received', 'Review', 'Missing', 'Ready'],
  },
}

export function ProductMock({
  variant,
  tone,
  locale,
  size = 'card',
  title,
}: {
  variant: MockVariant
  tone: string
  locale: 'es' | 'en'
  size?: 'card' | 'hero'
  title?: string
}) {
  const lines = COPY[variant][locale]
  return (
    <div
      className={size === 'hero' ? 'mock mock-hero' : 'mock'}
      style={{ ['--tone' as string]: tone }}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      aria-label={title}
    >
      <div className="mock-top">
        <span />
        <span />
        <span />
        {title ? <strong>{title}</strong> : <b />}
      </div>
      {variant === 'board' ? (
        <div className="mock-cols">
          {lines.map((line) => (
            <div key={line}>
              <p>{line}</p>
              <i />
              <i />
            </div>
          ))}
        </div>
      ) : null}
      {variant === 'calendar' ? (
        <div className="mock-cal">
          {lines.map((line, i) => (
            <span key={line} style={{ height: `${36 + ((i * 18) % 50)}%` }}>
              <em>{line}</em>
            </span>
          ))}
        </div>
      ) : null}
      {variant === 'tracker' ? (
        <ol className="mock-track">
          {lines.map((line, i) => (
            <li key={line} data-on={i < 2 ? '1' : '0'}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              {line}
            </li>
          ))}
        </ol>
      ) : null}
      {variant === 'portal' ? (
        <div className="mock-portal">
          <div />
          <ul>
            {lines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}

const TONES = ['#4f46e5', '#0f766e', '#c2410c', '#be123c', '#0369a1', '#7c3aed', '#047857', '#b45309']

export function toneFor(id: string): string {
  let n = 0
  for (const char of id) n += char.charCodeAt(0)
  return TONES[n % TONES.length]
}
