import { SOCIAL_LINKS } from '@/lib/constants'
import { AnimatedCount } from '@/components/motion/animated-count'

const NETWORKS = [
  {
    href: SOCIAL_LINKS.instagram,
    name: 'Instagram',
    handle: '@carlosanayadev',
    tag: { es: 'Video · Fotos', en: 'Video · Photos' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6" />
      </svg>
    ),
  },
  {
    href: SOCIAL_LINKS.linkedin,
    name: 'LinkedIn',
    handle: { es: 'Perfil personal', en: 'Personal profile' },
    tag: { es: 'Red profesional', en: 'Professional' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    href: SOCIAL_LINKS.linkedinCompany,
    name: 'LinkedIn',
    handle: { es: 'La consultora', en: 'The consultancy' },
    tag: { es: 'Empresa', en: 'Company' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    ),
  },
  {
    href: SOCIAL_LINKS.tiktok,
    name: 'TikTok',
    handle: '@carlosanayaruiz',
    tag: { es: 'Video corto', en: 'Short video' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48Z" />
      </svg>
    ),
  },
  {
    href: SOCIAL_LINKS.x,
    name: 'X',
    handle: '@CarlosAnayaRuiz',
    tag: { es: 'Publicaciones', en: 'Posts' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
      </svg>
    ),
  },
  {
    href: SOCIAL_LINKS.facebook,
    name: 'Facebook',
    handle: 'carlosanayasr',
    tag: { es: 'Comunidad', en: 'Community' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.04C6.5 2.04 2 6.53 2 12.06C2 17.06 5.66 21.21 10.44 21.96V14.96H7.9V12.06H10.44V9.85C10.44 7.34 11.93 5.96 14.22 5.96C15.31 5.96 16.45 6.15 16.45 6.15V8.62H15.19C13.95 8.62 13.56 9.39 13.56 10.18V12.06H16.34L15.89 14.96H13.56V21.96A10 10 0 0 0 22 12.06C22 6.53 17.5 2.04 12 2.04Z" />
      </svg>
    ),
  },
  {
    href: SOCIAL_LINKS.github,
    name: 'GitHub',
    handle: 'canaya2002',
    tag: { es: 'Código abierto', en: 'Open source' },
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
] as const

export function PublicBuild({ en }: { en: boolean }) {
  return (
    <section className="saas-section trust-band" aria-labelledby="publico-title">
      <div className="trust-stage trust-public">
        <p className="trust-kicker">
          {en ? 'Building in public' : 'Construimos en público'}
        </p>
        <p className="trust-count">
          <AnimatedCount target={25000} suffix="+" />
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
            const handle =
              typeof network.handle === 'string'
                ? network.handle
                : en
                  ? network.handle.en
                  : network.handle.es
            const tag = en ? network.tag.en : network.tag.es
            return (
              <li key={network.href}>
                <a
                  className="trust-net"
                  href={network.href}
                  target="_blank"
                  rel="me noopener noreferrer"
                >
                  <span className="trust-net-head">
                    <span className="trust-net-icon">{network.icon}</span>
                    <span className="trust-net-tag">{tag}</span>
                  </span>
                  <span className="trust-net-name">{network.name}</span>
                  <span className="trust-net-handle">{handle}</span>
                  <span className="trust-net-go" aria-hidden="true">
                    {en ? 'Follow' : 'Seguir'}{' '}
                    <span className="trust-net-go-arrow">↗</span>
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
