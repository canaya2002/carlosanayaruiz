const SCENES = {
  services: ['Portal', 'Medición', 'Flujo', 'Tablero'],
  build: ['Alcance', 'Primera versión', 'Alcance cerrado'],
  search: ['Rastreo', 'Schema', 'Velocidad'],
  flow: ['Entrada', 'Regla', 'Salida'],
  board: ['Pregunta', 'Serie', 'Lectura'],
  about: ['Multinacional', 'Naviera', 'SDE II', 'Consultora'],
  book: ['Borrador', 'Temas', 'Lectura libre'],
} as const

export function WorkScene({
  kind,
  locale = 'es',
}: {
  kind: keyof typeof SCENES
  locale?: 'es' | 'en'
}) {
  const labels =
    locale === 'en'
      ? {
          services: ['Portal', 'Measurement', 'Flow', 'Board'],
          build: ['Scope', 'First version', 'Closed scope'],
          search: ['Crawl', 'Schema', 'Speed'],
          flow: ['Input', 'Rule', 'Output'],
          board: ['Question', 'Series', 'Reading'],
          about: ['Multinational', 'Shipping line', 'SDE II', 'Consultancy'],
          book: ['Draft', 'Topics', 'Free to read'],
        }[kind]
      : SCENES[kind]
  return (
    <div className={`scene scene-${kind}`} aria-hidden="true">
      {labels.map((label, i) => (
        <div key={label} style={{ ['--i' as string]: i }}>
          <span>{String(i + 1).padStart(2, '0')}</span>
          <strong>{label}</strong>
          <i />
        </div>
      ))}
    </div>
  )
}
