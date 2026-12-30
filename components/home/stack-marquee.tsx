/**
 * Cinta del stack con los logotipos de Simple Icons (CC0, servidos desde el
 * propio dominio). Componente de servidor y decorativa (`aria-hidden`); al
 * pasar el puntero, cada marca toma su color.
 *
 * Los trazados viven en `public/stack-logos.svg` y aquí solo se referencian:
 * en línea pesaban ~48 KB del documento (dos copias en el HTML y otras dos en
 * los datos de React).
 */
const STACK: { name: string; logo?: string; hex?: string }[] = [
  { name: 'Next.js', logo: 'nextjs', hex: '111111' },
  { name: 'React', logo: 'react', hex: '087EA4' },
  { name: 'TypeScript', logo: 'typescript', hex: '3178C6' },
  { name: 'Python', logo: 'python', hex: '3776AB' },
  { name: 'Supabase', logo: 'supabase', hex: '249361' },
  { name: 'Vercel', logo: 'vercel', hex: '111111' },
  { name: 'PostgreSQL', logo: 'postgresql', hex: '4169E1' },
  { name: 'n8n', logo: 'n8n', hex: 'EA4B71' },
  { name: 'OpenAI' },
]

export function StackMarquee() {
  const row = (suffix: string) =>
    STACK.map((item) => (
      <li key={`${item.name}${suffix}`} style={item.hex ? { ['--brand-hex' as string]: `#${item.hex}` } : undefined}>
        {item.logo ? (
          <svg viewBox="0 0 24 24" width="22" height="22" focusable="false">
            <use href={`/stack-logos.svg#${item.logo}`} />
          </svg>
        ) : null}
        {item.name}
      </li>
    ))
  return (
    <div className="stack-marquee" aria-hidden="true">
      <ul>
        {row('')}
        {row('-2')}
      </ul>
    </div>
  )
}
