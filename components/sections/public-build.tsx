import { SOCIAL_LINKS } from '@/lib/constants'

/**
 * «Construimos en público». El número es la suma que pidió Carlos.
 * No hay canal de YouTube, así que no se dibuja.
 * El bloque reinterpreta la idea con el cristal oscuro y el glow de la portada.
 */
const NETWORKS = [
  {
    href: SOCIAL_LINKS.instagram,
    name: 'Instagram',
    handle: '@carlosanayadev',
  },
  {
    href: SOCIAL_LINKS.linkedin,
    name: 'LinkedIn',
    handle: { es: 'Perfil personal', en: 'Personal profile' },
  },
  {
    href: SOCIAL_LINKS.linkedinCompany,
    name: 'LinkedIn',
    handle: { es: 'La consultora', en: 'The consultancy' },
  },
  {
    href: SOCIAL_LINKS.tiktok,
    name: 'TikTok',
    handle: '@carlosanayaruiz',
  },
  {
    href: SOCIAL_LINKS.x,
    name: 'X',
    handle: '@CarlosAnayaRuiz',
  },
  {
    href: SOCIAL_LINKS.facebook,
    name: 'Facebook',
    handle: 'carlosanayasr',
  },
  {
    href: SOCIAL_LINKS.github,
    name: 'GitHub',
    handle: 'canaya2002',
  },
] as const

export function PublicBuild({ en }: { en: boolean }) {
  return (
    <section className="saas-section trust-band" aria-labelledby="publico-title">
      <div className="trust-stage trust-public">
        <p className="trust-kicker">{en ? 'Building in public' : 'Construimos en público'}</p>
        <p className="trust-count">
          <span>25,000+</span>
        </p>
        <h2 id="publico-title">
          {en
            ? 'Followers across the consultancy’s networks.'
            : 'Seguidores sumados en las redes de la consultora.'}
        </h2>
        <p className="trust-lead">
          {en
            ? 'Instagram, LinkedIn, TikTok, X, Facebook, and GitHub. The figure is the sum across those profiles.'
            : 'Instagram, LinkedIn, TikTok, X, Facebook y GitHub. La cifra es la suma de esos perfiles.'}
        </p>
        <ul className="trust-nets">
          {NETWORKS.map((network) => {
            const handle = typeof network.handle === 'string' ? network.handle : en ? network.handle.en : network.handle.es
            return (
              <li key={network.href}>
                <a className="trust-net" href={network.href} target="_blank" rel="me noopener noreferrer">
                  <span className="trust-net-name">{network.name}</span>
                  <span className="trust-net-handle">{handle}</span>
                  <span className="trust-net-go" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
