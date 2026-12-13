import { Link } from '@/i18n/navigation'
import { CaseArt } from '@/components/visuals/case-art'
import {
  CASE_PROJECTS,
  COMPANY_COUNT,
  FEATURED_CASES,
  type FeaturedCase,
} from '@/data/cases'

export function CaseCard({
  item,
  en,
  heading = 'h3',
}: {
  item: FeaturedCase
  en: boolean
  heading?: 'h2' | 'h3'
}) {
  const Title = heading
  const sector = en ? item.sector.en : item.sector.es
  const caption = en ? 'Illustrative example' : 'Ejemplo ilustrativo'
  return (
    <article className="case-card">
      <figure>
        <CaseArt
          en={en}
          kind={item.art}
          label={
            en
              ? `Illustrative image of a ${sector} screen, with no company logo`
              : `Imagen ilustrativa de una pantalla de ${sector}, sin logo de empresa`
          }
        />
        <figcaption className="vis-cap">{caption}</figcaption>
      </figure>
      <p className="case-meta">
        <span>{en ? item.sector.en : item.sector.es}</span>
        <span>{en ? item.year.en : item.year.es}</span>
      </p>
      <Title>{en ? item.challenge.en : item.challenge.es}</Title>
      <p>{en ? item.built.en : item.built.es}</p>
      <p className="case-stack">{item.stack.join(' · ')}</p>
    </article>
  )
}

export function CasesPreview({ en }: { en: boolean }) {
  const preview = FEATURED_CASES.slice(0, 4)
  return (
    <section className="saas-section cases-preview" aria-labelledby="casos-title">
      <div className="section-head">
        <h2 id="casos-title">{en ? 'Cases by industry' : 'Casos por giro'}</h2>
        <p>
          {en
            ? 'Projects I did as an outside developer for company teams in Mexico and abroad. I do not publish their names.'
            : 'Proyectos que hice como desarrollador externo para equipos de empresas en México y el extranjero. Por confidencialidad no publico sus nombres.'}
        </p>
        <p className="proof-line">
          <strong>
            {CASE_PROJECTS.length} {en ? 'projects' : 'proyectos'}
          </strong>
          <span aria-hidden="true"> · </span>
          <strong>
            {COMPANY_COUNT} {en ? 'companies' : 'empresas'}
          </strong>
        </p>
      </div>
      <div className="case-grid">
        {preview.map((item) => (
          <CaseCard key={item.id} item={item} en={en} />
        ))}
      </div>
      <p className="section-more">
        <Link href="/casos">
          {en ? 'See all cases' : 'Ver todos los casos'}
          <span aria-hidden="true"> →</span>
        </Link>
      </p>
    </section>
  )
}
