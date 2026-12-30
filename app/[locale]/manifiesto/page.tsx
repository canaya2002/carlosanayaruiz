import type { Metadata } from 'next'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { routing } from '@/i18n/routing'
import { NavyPage } from '@/components/sections/navy-page'
import { QuoteOptions } from '@/components/sections/productized-offers'
import { generatePageMetadata } from '@/lib/seo'
import type { Locale } from '@/data/types'

interface Props {
  params: Promise<{ locale: string }>
}

const COPY = {
  es: {
    name: 'Manifiesto',
    title: 'Cómo construimos software que sí se usa',
    description:
      'Nuestros principios de ingeniería: entregas semanales verificables con Scrum y PMP, cuidado de datos y cotización transparente en tres opciones.',
    lead: 'Un sistema sirve cuando alguien lo abre el lunes y termina antes su trabajo. Estas son las reglas con las que diseñamos, entregamos y cotizamos.',
    principlesTitle: 'Ingeniería sobria',
    principles: [
      ['Empezamos por el trabajo real', 'Antes de dibujar pantallas revisamos el proceso con quien lo opera: los archivos que usa, las excepciones que resuelve de memoria y el momento en que se atora. De ahí sale el alcance.'],
      ['Elegimos la solución más simple que aguante', 'Si una consulta programada resuelve el problema, eso proponemos. La inteligencia artificial entra donde hay lenguaje, documentos o ambigüedad, y siempre con una persona a cargo de las decisiones delicadas.'],
      ['Respetamos lo que ya funciona', 'Tu ERP, tu contabilidad y tus hojas de cálculo tienen años de decisiones adentro. Los conectamos primero. Reemplazar un sistema es una decisión aparte, con su propio costo y su propio riesgo.'],
      ['Escribimos para quien viene después', 'Código legible, pruebas en las partes críticas y documentación breve. El repositorio queda a nombre del cliente, para que otro equipo pueda continuar el trabajo.'],
      ['Medimos el uso', 'Acordamos desde el inicio qué debe cambiar: horas de captura, errores, días de espera. Después de la entrega comparamos contra ese punto de partida.'],
    ],
    weekTitle: 'Una entrega verificable cada semana',
    weekLead: 'Scrum marca el ritmo de trabajo. Las prácticas PMP ordenan alcance, riesgos, presupuesto y cambios.',
    week: [
      ['Se acuerda', 'Elegimos contigo qué se entrega esa semana y cómo se va a comprobar.'],
      ['Se construye', 'El avance vive en un ambiente que puedes abrir, con datos de prueba o autorizados.'],
      ['Se revisa', 'Lo recorres con uno de nuestros Project Managers y lo comparas con el criterio escrito.'],
      ['Se decide', 'Aceptas, pides ajustes o cambias la prioridad. Todo cambio de alcance queda por escrito con su efecto en tiempo y costo.'],
    ],
    dataTitle: 'Seguridad y privacidad de datos',
    dataBody: [
      'Tomamos como referencia las buenas prácticas de ISO/IEC 27001 para ordenar accesos, riesgos e incidentes. Hoy es una alineación de trabajo; la consultora no cuenta con el certificado, y lo dejamos claro desde aquí.',
      'En cada proyecto acordamos quién puede ver qué, dónde se guardan los datos, cuánto tiempo se conservan y cómo se devuelven o eliminan al terminar. Pedimos el acceso mínimo necesario y trabajamos con datos ficticios cuando los reales no hacen falta.',
      'También declaramos los conflictos de interés, explicamos qué proveedores intervienen y avisamos cuando un encargo está fuera de nuestra experiencia.',
    ],
    close: { title: 'Pon a prueba estas reglas con un proceso tuyo', body: 'En 15 minutos, uno de nuestros Project Managers revisa contigo el problema y te dice qué opción conviene cotizar.' },
  },
  en: {
    name: 'Manifesto',
    title: 'How we build software people use',
    description:
      'Our engineering principles: verifiable weekly deliveries with Scrum and PMP practices, careful data handling, and clear quotes in three options.',
    lead: 'A system works when someone opens it on Monday and finishes their job sooner. These are the rules we design, deliver, and quote by.',
    principlesTitle: 'Sober engineering',
    principles: [
      ['We start with the real work', 'Before drawing screens, we review the process with the people who run it: the files they use, the exceptions they handle from memory, and the point where things get stuck. The scope comes from there.'],
      ['We choose the simplest solution that holds', 'If a scheduled query solves the problem, that is what we propose. Artificial intelligence comes in where there is language, documents, or ambiguity, always with a person responsible for sensitive decisions.'],
      ['We respect what already works', 'Your ERP, your accounting, and your spreadsheets hold years of decisions. We connect them first. Replacing a system is a separate decision, with its own cost and its own risk.'],
      ['We write for whoever comes next', 'Readable code, tests on the critical parts, and short documentation. The repository belongs to the client, so another team can continue the work.'],
      ['We measure use', 'We agree at the start on what should change: data-entry hours, errors, days of waiting. After delivery we compare against that starting point.'],
    ],
    weekTitle: 'One verifiable delivery every week',
    weekLead: 'Scrum sets the working rhythm. PMP practices keep scope, risk, budget, and change in order.',
    week: [
      ['Agree', 'We choose with you what ships that week and how it will be checked.'],
      ['Build', 'Progress lives in an environment you can open, with test or authorized data.'],
      ['Review', 'You walk through it with one of our Project Managers and compare it with the written criteria.'],
      ['Decide', 'You accept it, ask for adjustments, or change the priority. Every scope change is written down with its effect on time and cost.'],
    ],
    dataTitle: 'Data security and privacy',
    dataBody: [
      'We use ISO/IEC 27001 good practices as a reference for managing access, risk, and incidents. Today this is a working alignment; the consultancy does not hold the certificate, and we want that to be clear from the start.',
      'On each project we agree who can see what, where data is stored, how long it is kept, and how it is returned or deleted at the end. We ask for the minimum access needed and use fictitious data when real data is unnecessary.',
      'We also disclose conflicts of interest, explain which vendors are involved, and say when a job falls outside our experience.',
    ],
    close: { title: 'Test these rules on one of your processes', body: 'In 15 minutes, one of our Project Managers reviews the problem with you and tells you which option is worth quoting.' },
  },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const copy = COPY[locale]
  return generatePageMetadata({ locale, route: 'manifiesto', title: copy.title, description: copy.description })
}

export default async function ManifestoPage({ params }: Props) {
  const { locale: raw } = await params
  if (!hasLocale(routing.locales, raw)) notFound()
  setRequestLocale(raw)
  const locale: Locale = raw
  const copy = COPY[locale]

  return (
    <NavyPage
      locale={locale}
      route="manifiesto"
      name={copy.name}
      description={copy.description}
      title={copy.title}
      lead={copy.lead}
      aside={
        <ul className="nv-rows">
          {copy.principles.map(([title], i) => (
            <li key={title}>
              <a className="nv-h3" href={`#p${i + 1}`}>{title}</a>
            </li>
          ))}
        </ul>
      }
      close={copy.close}
    >
      <section className="nv-section" aria-labelledby="principles-title">
        <div className="nv-wrap">
          <h2 id="principles-title" className="nv-h2 nv-head">{copy.principlesTitle}</h2>
          <div>
            {copy.principles.map(([title, body], i) => (
              <article key={title} id={`p${i + 1}`} className="nv-term nv-prose">
                <h3 className="nv-h2">{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="nv-section nv-tint" aria-labelledby="week-title">
        <div className="nv-wrap nv-split">
          <div>
            <h2 id="week-title" className="nv-h2">{copy.weekTitle}</h2>
            <p className="nv-body">{copy.weekLead}</p>
          </div>
          <ol className="nv-rows">
            {copy.week.map(([title, body]) => (
              <li key={title}>
                <h3 className="nv-h3">{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="nv-section" aria-labelledby="data-title">
        <div className="nv-wrap nv-split">
          <h2 id="data-title" className="nv-h2">{copy.dataTitle}</h2>
          <div className="nv-prose">
            {copy.dataBody.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>
      </section>

      <QuoteOptions locale={locale} location="manifiesto-opciones" />
    </NavyPage>
  )
}
