import type { Metadata } from 'next'
import Image from 'next/image'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { Link } from '@/i18n/navigation'
import { LaunchNotice } from '@/components/editorial/launch-notice'
import { DevShowcase } from '@/components/sections/dev-showcase'
import { LearningPath } from '@/components/editorial/learning-path'
import { BOOK, bookSlug } from '@/data/books'
import { getCourseModules, getTeachingCourse } from '@/data/teaching-courses'
import { ROUTES, SEO_IMAGES } from '@/lib/constants'
import { mailtoUrl, whatsappUrl } from '@/lib/channels'
import { generatePageMetadata } from '@/lib/seo'
import { generateCoursesPageGraph } from '@/lib/schema'
import type { Locale } from '@/data/types'

interface Props {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  return generatePageMetadata({
    locale: locale as Locale,
    route: 'cursos',
    title: en ? 'Python and automation courses (coming soon)' : 'Cursos de Python y automatización (próximamente)',
    description: en
      ? 'Practical training by Carlos Anaya Ruiz in Python, integrations and applied AI for automation in production. Coming soon: ask to be notified.'
      : 'Formación práctica de Carlos Anaya Ruiz en Python, integraciones e IA aplicada para automatizar en producción. Próximamente: pide que te avise.',
  })
}

export default async function CoursesPage({ params }: Props) {
  const { locale: raw } = await params
  if (!hasLocale(routing.locales, raw)) notFound()
  const locale = raw as Locale
  setRequestLocale(locale)
  const en = locale === 'en'
  const course = getTeachingCourse(locale)
  const message = en
    ? 'Hi Carlos, let me know when the first Python and automation course opens.'
    : 'Hola Carlos, avísame cuando abra el primer curso de Python y automatización.'

  const method: [string, string][] = en
    ? [
        ['Start from a real process', 'Each module begins with a task that happens in a business every week, with its messy data.'],
        ['Build something that runs', 'You finish each module with working code, not slides.'],
        ['Plan for failure', 'Validation, logs and alerts are part of the exercise, not an appendix.'],
      ]
    : [
        ['Partir de un proceso real', 'Cada módulo arranca con una tarea que ocurre cada semana en una empresa, con sus datos desordenados.'],
        ['Construir algo que corre', 'Cada módulo termina con código funcionando, no con diapositivas.'],
        ['Contar con que falla', 'Validación, bitácoras y alertas son parte del ejercicio, no un anexo.'],
      ]

  return (
    <div className="bk-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generateCoursesPageGraph(locale)) }}
      />

      <section className="bk-section bk-night" aria-labelledby="cursos-title">
        <div className="bk-wrap">
          <p className="bk-kicker">{en ? 'Courses · Coming soon' : 'Cursos · Próximamente'}</p>
          <h1 id="cursos-title" className="bk-h1">
            {en ? 'Python and automation ' : 'Python y automatización '}
            <em>{en ? 'in production' : 'en producción'}</em>
          </h1>
          <p className="bk-lead">{course.description}</p>
          <div style={{ marginTop: '2.5rem' }}>
            <LaunchNotice
              topic="course"
              en={en}
              origin={`/${locale}${ROUTES.cursos[locale]}`}
              whatsapp={whatsappUrl(message)}
              mailto={mailtoUrl(en ? 'Course notice' : 'Aviso de cursos', message)}
              privacyHref={`/${locale}${ROUTES.privacidad[locale]}`}
            />
          </div>
        </div>
      </section>

      <section className="bk-section" aria-labelledby="ruta">
        <div className="bk-wrap">
          <p className="bk-kicker">{en ? 'Learning path' : 'Ruta de aprendizaje'}</p>
          <h2 id="ruta" className="bk-h2">{en ? 'Module by module' : 'Módulo a módulo'}</h2>
          <p className="bk-lead">
            {en
              ? 'The planned syllabus. It can change before the first edition opens.'
              : 'El temario previsto. Puede ajustarse antes de abrir la primera edición.'}
          </p>
          <LearningPath modules={getCourseModules(locale)} en={en} />
        </div>
      </section>

      <section className="bk-section bk-paper" aria-labelledby="metodo">
        <div className="bk-wrap bk-split">
          <div>
            <p className="bk-kicker">{en ? 'Method' : 'Metodología'}</p>
            <h2 id="metodo" className="bk-h2">{en ? 'Practice based on real projects' : 'Práctica basada en proyectos reales'}</h2>
            <ul className="bk-rows">
              {method.map(([title, desc]) => (
                <li key={title}>
                  <div className="bk-row">
                    <span>
                      <strong>{title}</strong>
                      <span>{desc}</span>
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <figure className="bk-portrait">
            <Image
              src={SEO_IMAGES.studioProfile}
              alt={SEO_IMAGES.studioAlt[locale]}
              width={SEO_IMAGES.studioProfileWidth}
              height={SEO_IMAGES.studioProfileHeight}
              sizes="(min-width: 900px) 22rem, 90vw"
            />
          </figure>
        </div>
      </section>

      <section className="bk-section" aria-labelledby="codigo">
        <div className="bk-wrap">
          <h2 id="codigo" className="bk-h2">{en ? 'Code and practice, now' : 'Código y práctica, desde hoy'}</h2>
          <p className="bk-lead">
            {en
              ? 'While the course opens, you can read public code. If you already have a process to automate at work, start with the diagnostic.'
              : 'Mientras abre el curso puedes leer código público. Si ya tienes un proceso por automatizar en tu empresa, empieza por el diagnóstico.'}
          </p>
          <div style={{ marginTop: '2rem' }}>
            <DevShowcase en={en} from="cursos" hide="curso" />
          </div>
        </div>
      </section>

      <section className="bk-section" aria-labelledby="libro">
        <div className="bk-wrap">
          <p className="bk-kicker">{en ? 'Meanwhile' : 'Mientras tanto'}</p>
          <h2 id="libro" className="bk-h2">{BOOK.title[locale]}</h2>
          <p className="bk-lead">
            {en
              ? 'The book covers this ground. Spanish edition available January 15, 2027.'
              : 'El libro recorre este mismo terreno. Disponible el 15 de enero de 2027.'}
          </p>
          <p className="bk-links">
            <Link className="bk-btn" href={{ pathname: '/libros/[slug]', params: { slug: bookSlug(locale) } }}>
              {en ? 'See the book' : 'Ver el libro'}
            </Link>
          </p>
        </div>
      </section>
    </div>
  )
}
