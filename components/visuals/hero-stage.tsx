import Image from 'next/image'

type Kind = 'seo' | 'portal' | 'flow' | 'board' | 'services' | 'projects' | 'about' | 'contact' | 'resources'

const TITLES: Record<'seo' | 'portal' | 'flow' | 'board', { es: string; en: string }> = {
  seo: { es: 'Indexación', en: 'Indexing' },
  portal: { es: 'Portal', en: 'Portal' },
  flow: { es: 'Flujo', en: 'Flow' },
  board: { es: 'Tablero', en: 'Board' },
}

function Mini({
  title,
  bars,
}: {
  title: string
  bars: string[]
}) {
  return (
    <div className="mini-ui">
      <header>
        <i />
        <i />
        <i />
        <strong>{title}</strong>
        <em>Demo</em>
      </header>
      <div className="mini-bars" aria-hidden="true">
        {bars.map((height) => (
          <span key={height} style={{ height }} />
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

export function HeroStage({
  kind,
  en,
  covers,
}: {
  kind: Kind
  en: boolean
  covers?: string[]
}) {
  if (kind === 'services') {
    return (
      <div className="hero-stage stack-ui" aria-hidden="true">
        {(['seo', 'portal', 'flow', 'board'] as const).map((id) => (
          <Mini
            key={id}
            title={en ? TITLES[id].en : TITLES[id].es}
            bars={['46%', '70%', '58%', '88%']}
          />
        ))}
      </div>
    )
  }

  if (kind === 'projects') {
    return (
      <div className="hero-stage wall-ui" aria-hidden="true">
        <Mini title={en ? 'Portal' : 'Portal'} bars={['40%', '62%', '80%']} />
        <Mini title={en ? 'Board' : 'Tablero'} bars={['55%', '42%', '76%', '64%']} />
        <Mini title="SEO" bars={['38%', '70%', '52%', '90%']} />
      </div>
    )
  }

  if (kind === 'about') {
    return (
      <ul className="hero-stage about-chips">
        <li>PMP</li>
        <li>Scrum Master</li>
        <li>{en ? 'Mexico City' : 'Ciudad de México'}</li>
        <li>{en ? 'Replies within 24 h' : 'Responde en < 24 h'}</li>
      </ul>
    )
  }

  if (kind === 'contact') {
    return (
      <div className="hero-stage contact-ui" aria-hidden="true">
        <p>{en ? 'This week' : 'Esta semana'}</p>
        <div>
          {['L', 'M', 'X', 'J', 'V'].map((day) => (
            <span key={day}>{day}</span>
          ))}
        </div>
        <strong>{en ? 'Replies within 24 h' : 'Responde en < 24 h'}</strong>
        <em>{en ? 'Mexico City · UTC−6' : 'Ciudad de México · UTC−6'}</em>
      </div>
    )
  }

  if (kind === 'resources') {
    return (
      <div className="hero-stage resource-ui" aria-hidden="true">
        <p>{en ? 'On this page' : 'En esta página'}</p>
        <ul>
          <li>{en ? 'One book, still in draft' : 'Un libro, todavía en borrador'}</li>
          <li>{en ? 'Topics you can read now' : 'Temas que ya se pueden leer'}</li>
          <li>{en ? 'No invented publication date' : 'Sin fecha de salida inventada'}</li>
        </ul>
      </div>
    )
  }

  if (covers && covers.length > 0) {
    return (
      <div className="hero-stage cover-stack" aria-hidden="true">
        {covers.slice(0, 3).map((src) => (
          <Image key={src} src={src} alt="" width={1600} height={900} sizes="360px" />
        ))}
      </div>
    )
  }

  const single = kind === 'seo' || kind === 'portal' || kind === 'flow' || kind === 'board' ? kind : 'board'
  return (
    <div className="hero-stage" aria-hidden="true">
      <Mini title={en ? TITLES[single].en : TITLES[single].es} bars={['42%', '66%', '54%', '84%', '72%']} />
    </div>
  )
}
