import Image from 'next/image'
import { SEO_IMAGES } from '@/lib/constants'
import { DIRECTORS } from '@/data/team'

/**
 * Carlos y los tres directores. El bloque usa el cristal oscuro y el glow
 * azul-morado que ya recorre la portada; no sustituye al retrato del héroe.
 */
export function TeamBand({ en }: { en: boolean }) {
  return (
    <section className="saas-section trust-band" id="equipo" aria-labelledby="equipo-title">
      <div className="trust-stage">
        <p className="trust-kicker">{en ? 'The team' : 'El equipo'}</p>
        <h2 id="equipo-title">
          {en ? 'Carlos leads every project. The directors keep it moving.' : 'Carlos lidera cada proyecto. Sus directores lo sostienen.'}
        </h2>
        <p className="trust-lead">
          {en
            ? 'Carlos personally leads every engagement, backed by engineering, growth, and operations. The work does not sit on a single calendar: each director owns a part of the delivery, so the project continues.'
            : 'Carlos dirige personalmente cada proyecto, respaldado por ingeniería, crecimiento y operación. El trabajo no depende de una sola agenda: cada director tiene una parte de la entrega, y el proyecto sigue.'}
        </p>
        <ul className="trust-people">
          <li className="trust-person" id="carlos-anaya-ruiz">
            <Image
              src="/carlos-anaya-ruiz-retrato-fondo-negro-1024.webp"
              alt={SEO_IMAGES.hdAlt[en ? 'en' : 'es']}
              width={SEO_IMAGES.hdBlackWidth}
              height={SEO_IMAGES.hdBlackHeight}
              sizes="(min-width: 900px) 240px, 46vw"
            />
            <div>
              <p className="trust-role">{en ? 'Founder' : 'Fundador'}</p>
              <h3>Carlos Anaya Ruiz</h3>
              <p>
                {en
                  ? 'Since May 2024. PMP and Scrum Master. He personally leads every project.'
                  : 'Desde mayo de 2024. PMP y Scrum Master. Lidera personalmente cada proyecto.'}
              </p>
            </div>
          </li>
          {DIRECTORS.map((person) => (
            <li className="trust-person" id={person.slug} key={person.slug}>
              <Image
                src={person.image}
                alt={person.name}
                width={person.width}
                height={person.height}
                sizes="(min-width: 900px) 240px, 46vw"
              />
              <div>
                <p className="trust-role">{person.jobTitle}</p>
                <h3>{person.name}</h3>
                <p>
                  {en ? person.since.en : person.since.es}
                  <span aria-hidden="true"> · </span>
                  {en ? person.place.en : person.place.es}
                </p>
                <p>{en ? person.focus.en : person.focus.es}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
