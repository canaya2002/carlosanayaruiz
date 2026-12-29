import Image from 'next/image'
import { Link } from '@/i18n/navigation'
import { NAP, SOCIAL_LINKS } from '@/lib/constants'

const PROFILES = [
  ['GitHub', SOCIAL_LINKS.github],
  ['LinkedIn', SOCIAL_LINKS.linkedin],
  ['Medium', SOCIAL_LINKS.medium],
  ['Dev.to', SOCIAL_LINKS.devto],
  ['Hashnode', SOCIAL_LINKS.hashnode],
] as const

export function BookAuthor({ en }: { en: boolean }) {
  return (
    <section className="bk-night bk-author" aria-labelledby="autor">
      <div className="bk-wrap bk-author-grid">
        <figure className="bk-author-photo">
          <Image
            src="/images/author/carlos-anaya-editorial.webp"
            alt={en ? 'Portrait of Carlos Anaya Ruiz in a black turtleneck' : 'Retrato de Carlos Anaya Ruiz con cuello de tortuga negro'}
            width={900}
            height={900}
            sizes="(min-width: 900px) 34rem, 92vw"
          />
        </figure>
        <div className="bk-author-copy">
          <h2 id="autor" className="bk-display">{en ? 'About the author' : 'Sobre el autor'}</h2>
          <p className="bk-author-lead">
            {en
              ? `${NAP.name} is the founder of a software, automation and artificial intelligence consultancy in Mexico City.`
              : `${NAP.name} es fundador de una consultora de software, automatización e inteligencia artificial en la Ciudad de México.`}
          </p>
          <p>
            {en
              ? 'He is an engineering graduate of Tecnológico de Monterrey, specialized in cybersecurity, and a certified PMP and Scrum Master. He takes part in the direction of every project. In the book he follows the order of that work: choose the process, solve it with Python, add language models under control and keep it running.'
              : 'Es egresado de Ingeniería del Tecnológico de Monterrey, con especialidad en Ciberseguridad, y está certificado como PMP y Scrum Master. Participa en la dirección de cada proyecto. En el libro sigue el orden de ese trabajo: elegir el proceso, resolverlo con Python, sumar modelos de lenguaje con control y mantenerlo en operación.'}
          </p>
          <p>
            <Link className="bk-link" href="/sobre-mi">
              {en ? 'Meet the founder' : 'Conoce al fundador'}
            </Link>
          </p>
          <ul className="bk-profiles" aria-label={en ? 'Profiles' : 'Perfiles'}>
            {PROFILES.map(([name, href]) => (
              <li key={name}>
                <a href={href} target="_blank" rel="me noopener noreferrer">{name}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
