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
  ],
}

export function getSiteFaq(locale: Locale): FaqItem[] {
  return forLocale(siteFaqData, locale)
}
