import { siNextdotjs, siReact, siTypescript, siPython, siSupabase, siVercel, siPostgresql, siN8n } from 'simple-icons'

/**
 * Cinta del stack con los logotipos de Simple Icons (CC0, empaquetados: ningún
 * enlace externo). Componente de servidor: los trazados van en el HTML y no
 * viaja un byte de JS. Decorativa (`aria-hidden`); al pasar el puntero, cada
 * marca toma su color.
 */
const STACK: { name: string; path?: string; hex?: string }[] = [
  { name: 'Next.js', path: siNextdotjs.path, hex: '111111' },
  { name: 'React', path: siReact.path, hex: '087EA4' },
  { name: 'TypeScript', path: siTypescript.path, hex: siTypescript.hex },
  { name: 'Python', path: siPython.path, hex: siPython.hex },
  { name: 'Supabase', path: siSupabase.path, hex: '249361' },
  { name: 'Vercel', path: siVercel.path, hex: '111111' },
  { name: 'PostgreSQL', path: siPostgresql.path, hex: siPostgresql.hex },
  { name: 'n8n', path: siN8n.path, hex: 'EA4B71' },
  { name: 'OpenAI' },
]

export function StackMarquee() {
  const row = (suffix: string) =>
    STACK.map((item) => (
      <li key={`${item.name}${suffix}`} style={item.hex ? { ['--brand-hex' as string]: `#${item.hex}` } : undefined}>
        {item.path ? (
          <svg viewBox="0 0 24 24" width="22" height="22" focusable="false">
            <path d={item.path} />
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
