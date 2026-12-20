import { forLocale, type FaqItem, type Localized, type Locale } from './types'

/**
 * Site-level FAQ. Home renders these and emits them as FAQPage.
 * Every answer has to stay literally true: the structured data repeats it.
 */
const siteFaqData: Localized<FaqItem[]> = {
  es: [
    {
      question: '¿Cuál es el truco de la primera versión sin costo?',
      answer:
        'No hay truco. La construyo para que veas si te sirve antes de pagar. Qué entra lo dejamos por escrito en la llamada, antes de empezar.',
    },
    {
      question: '¿Cuánto tarda?',
      answer:
        'Depende de lo que entre en esa primera versión. El plazo se acuerda en la llamada, por escrito, antes de empezar. No hay un plazo único publicado.',
    },
    {
      question: '¿De quién es lo que construyes?',
      answer: 'Del cliente. El código y lo que se entrega son tuyos.',
    },
    {
      question: '¿Qué pasa si no seguimos?',
      answer: 'Nada. No hay costo y no hay compromiso.',
    },
    {
      question: '¿Cuánto cuesta después?',
      answer:
        'Si seguimos, el resto es un alcance cerrado y un precio fijo, por escrito, antes de empezar. Las tarifas son públicas y parten de un «desde»: la primera versión es sin costo, y el detalle está en la página de precios.',
    },
    {
      question: '¿Trabajas solo o son una empresa con equipo?',
      answer:
        'Somos una firma de ingeniería de software con equipo de desarrollo y dirección técnica compartida, no una operación unipersonal. Carlos Anaya Ruiz se involucra personalmente como CEO en cada proyecto, respaldado por un equipo completo que garantiza continuidad operativa y capacidad para proyectos críticos.',
    },
    {
      question: '¿Quién atiende mi proyecto día a día?',
      answer:
        'Cada cliente cuenta con un Ejecutivo de Cuenta humano dedicado para comunicación directa, avances claros y resolución ágil, además de línea directa con Carlos Anaya Ruiz como CEO. Sin chatbots, sin tickets sin dueño ni filtros burocráticos.',
    },
    {
      question: '¿Trabajan con pymes y grandes empresas?',
      answer:
        'Sí. Para nosotros no hay clientes chicos ni grandes: una empresa de 20 personas y una corporación reciben exactamente la misma ingeniería, arquitectura, documentación, control de calidad y entrega en producción.',
    },
  ],
  en: [
    {
      question: 'What is the catch with the free first version?',
      answer:
        'There is no catch. I build it so you can see if it is useful before you pay. What it includes is written down on the call, before I start.',
    },
    {
      question: 'How long does it take?',
      answer:
        'It depends on what that first version includes. The timeline is agreed on the call, in writing, before I start. There is no single published timeline.',
    },
    {
      question: 'Who owns what you build?',
      answer: 'The client. The code and the delivery are yours.',
    },
    {
      question: 'What if we do not continue?',
      answer: 'Nothing. There is no cost and no commitment.',
    },
    {
      question: 'What does it cost after that?',
      answer:
        'If we continue, the rest is a closed scope and a fixed price, in writing, before we start. Rates are public and start from a floor: the first version is free, and the detail is on the pricing page.',
    },
    {
      question: 'Do you work alone or are you a company with a team?',
      answer:
        'We are a software engineering firm backed by a development team and shared technical leadership, not a one-person operation. Carlos Anaya Ruiz is personally involved as Founder & CEO in every project, supported by a team that ensures operational continuity and capacity for mission-critical systems.',
    },
    {
      question: 'Who handles my project day to day?',
      answer:
        'Every client has a dedicated human Account Executive for direct communication, clear progress updates, and agile resolution — plus a direct line to Carlos Anaya Ruiz as CEO. No chatbots, no unowned support tickets, and no slow bureaucracy.',
    },
    {
      question: 'Do you work with both SMBs and large enterprises?',
      answer:
        'Yes. To us there are no small or big clients: a 20-person company and a large enterprise receive the exact same engineering, architecture, documentation, quality control, and production delivery.',
    },
  ],
}

export function getSiteFaq(locale: Locale): FaqItem[] {
  return forLocale(siteFaqData, locale)
}
