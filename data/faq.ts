import { forLocale, type FaqItem, type Localized, type Locale } from './types'

/**
 * Site-level FAQ. Home renders these and emits them as FAQPage.
 * Every answer has to stay literally true: the structured data repeats it.
 */
const siteFaqData: Localized<FaqItem[]> = {
  es: [
    {
      question: '¿La primera versión es realmente sin costo?',
      answer:
        'Sí. Construyo la primera versión sin costo y sin compromiso. Qué entra en esa primera versión lo cerramos en la llamada, por escrito, antes de empezar. Si después seguimos, el resto es un alcance cerrado con precio fijo. No publico tarifas: dependen de lo que haya que construir.',
    },
    {
      question: '¿Para quién es esto?',
      answer:
        'Para pymes en México que necesitan software a la medida, un portal de clientes o de empleados, una herramienta interna, o automatizar un proceso. Trabajo remoto desde Ciudad de México. No es una agencia: hablas conmigo.',
    },
    {
      question: '¿Trabajas solo o con un equipo?',
      answer:
        'Solo. Trabajas directamente conmigo, de la llamada a la entrega. La contraparte es que tengo capacidad limitada y no puedo tomar cinco proyectos grandes a la vez.',
    },
    {
      question: '¿Qué pasa después de la primera versión?',
      answer:
        'Si te sirve, seguimos con alcance cerrado: entregables, fechas y precio fijo por escrito, para que el costo no dependa de cuántas horas tarde. Si no seguimos, no hay costo y no hay compromiso. Para acompañamiento continuo uso un retainer mensual con horas acordadas.',
    },
    {
      question: '¿Puedes garantizar la primera posición en Google?',
      answer:
        'No. Google no promete indexación ni posiciones a nadie. Lo que sí puedo mostrar es trabajo ya hecho: en Law Offices of Manuel Solis, «abogado de inmigración» pasó de la página 4 a la página 1 y el tráfico orgánico subió 51 %. Eso es un resultado de ese sitio, no una promesa para el tuyo.',
    },
    {
      question: '¿En qué idiomas y horarios trabajas?',
      answer:
        'Español nativo e inglés profesional (TOEFL iBT 92). Horario de Ciudad de México, GMT-6. Respondo consultas nuevas en menos de 24 horas. La forma de empezar es una llamada: el calendario está en cada página.',
    },
  ],
  en: [
    {
      question: 'Is the first version really free?',
      answer:
        'Yes. I build the first version at no cost and with no commitment. What that first version includes is agreed on the call, in writing, before I start. If we continue, the rest is a closed scope with a fixed price. I do not publish rates: they depend on what has to be built.',
    },
    {
      question: 'Who is this for?',
      answer:
        'Small and mid-size businesses in Mexico that need custom software, a client or employee portal, an internal tool, or a process automated. I work remotely from Mexico City. This is not an agency: you talk to me.',
    },
    {
      question: 'Do you work alone or with a team?',
      answer:
        'Alone. You work with me directly, from the call through delivery. The trade-off is that my capacity is limited and I cannot take five large projects at once.',
    },
    {
      question: 'What happens after the first version?',
      answer:
        'If it is useful, we continue on a closed scope: deliverables, dates, and a fixed price in writing, so the cost does not depend on how many hours I take. If we do not continue, there is no cost and no commitment. For ongoing work I use a monthly retainer with an agreed number of hours.',
    },
    {
      question: 'Can you guarantee the number one spot on Google?',
      answer:
        'No. Google promises neither indexation nor rankings. What I can show is work already done: at Law Offices of Manuel Solis, “immigration lawyer” moved from page 4 to page 1 and organic traffic rose 51%. That is a result on that site, not a promise for yours.',
    },
    {
      question: 'Which languages and hours do you work?',
      answer:
        'Native Spanish and professional English (TOEFL iBT 92). Mexico City hours, GMT-6. I reply to new enquiries within 24 hours. The way to start is a call: the calendar is on every page.',
    },
  ],
}

export function getSiteFaq(locale: Locale): FaqItem[] {
  return forLocale(siteFaqData, locale)
}
