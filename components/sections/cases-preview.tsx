import { Link } from '@/i18n/navigation'
import { Photo } from '@/components/visuals/photo'
import type { PhotoKey } from '@/data/photos'
import {
  CASE_PROJECTS,
  COMPANY_COUNT,
  type FeaturedCase,
} from '@/data/cases'
import { RealCaseGrid } from '@/components/sections/real-cases'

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
  const caption = en ? 'Example interface' : 'Interfaz de ejemplo'
  return (
    <article className="case-card">
      <figure className="ed-case-photo">
        <span className="ed-photo-frame">
          <Photo
            k={CASE_PHOTO[item.id] ?? 'caso-erp'}
            en={en}
            sizes="(min-width: 1100px) 600px, 96vw"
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
  return (
    <section className="saas-section cases-preview" aria-labelledby="casos-title">
      <div className="section-head">
        <h2 id="casos-title">{en ? 'Named cases' : 'Casos con nombre'}</h2>
        <p>
          {en
            ? 'Five engagements published with the label the work actually has: product analysis, development and design, a design proposal, or an implementation. No invented impact figures, and no client reviews.'
            : 'Cinco trabajos publicados con la etiqueta que de verdad tienen: análisis de producto, desarrollo y diseño, propuesta, o implementación. Sin cifras de impacto inventadas y sin reseñas de clientes.'}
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
      <RealCaseGrid en={en} />
      <p className="section-more">
        <Link href="/casos">
          {en ? 'See all cases' : 'Ver todos los casos'}
          <span aria-hidden="true"> →</span>
        </Link>
      </p>
    </section>
  )
}
