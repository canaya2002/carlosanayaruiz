import { Link } from '@/i18n/navigation'
import { Photo } from '@/components/visuals/photo'
import type { PhotoKey } from '@/data/photos'
import {
  CASE_PROJECTS,
  COMPANY_COUNT,
  FEATURED_CASES,
  type FeaturedCase,
} from '@/data/cases'

/**
 * Una foto de AMBIENTE por giro (Pexels, ver public/photos/CREDITS.md). No
 * es el cliente ni su oficina: los nombres no se publican, y el pie lo dice.
 */
const CASE_PHOTO: Record<string, PhotoKey> = {
  fintech: 'caso-pagos',
  erp: 'caso-erp',
  hr: 'caso-rh',
  cfdi: 'caso-facturas',
  shipping: 'caso-envios',
  insurance: 'caso-seguros',
  whatsapp: 'caso-whatsapp',
  legaltech: 'caso-firma',
  education: 'caso-educacion',
  expenses: 'caso-gastos',
}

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
  const caption = en ? 'Illustrative photo' : 'Foto ilustrativa'
  return (
    <article className="case-card">
      <figure className="ed-case-photo">
        <span className="ed-photo-frame">
          <Photo
            k={CASE_PHOTO[item.id] ?? 'caso-erp'}
            en={en}
            sizes="(min-width: 1100px) 560px, (min-width: 700px) 46vw, 92vw"
          />
        </span>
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
