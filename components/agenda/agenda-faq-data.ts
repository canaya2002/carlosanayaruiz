import type { FaqEntry } from '@/lib/schema'

/** Single source of truth for agenda page FAQs — used by both the visible
 *  accordion and generateFAQSchema in app/[locale]/agenda/page.tsx. */
export function getAgendaFaqs(en: boolean): FaqEntry[] {
  return [
    {
      question: en
        ? 'Is the first version really free?'
        : '¿De verdad la primera versión no tiene costo?',
      answer: en
        ? 'Yes. We build the first working version in 5 business days before anyone pays. A fixed price is only proposed if the version works and you want to continue.'
        : 'Sí. Construimos la primera versión funcional en 5 días hábiles sin que nadie pague. El precio cerrado se propone solo si la versión sirve y quieres continuar.',
    },
    {
      question: en
        ? 'Do I speak with a salesperson or with a Senior Project Manager?'
        : '¿Hablo con un vendedor o con un Project Manager?',
      answer: en
        ? 'The diagnostic call is led by one of our Senior Project Managers. Scope, process, and next steps stay with our Project Management team.'
        : 'La llamada de diagnóstico la atiende uno de nuestros Project Managers. El alcance, el proceso y los siguientes pasos quedan a cargo de nuestro equipo de Project Managers.',
    },
    {
      question: en ? 'Who owns the code?' : '¿Quién es dueño del código?',
      answer: en
        ? '100% the client. All code, design and documentation is transferred to the client upon project completion. No licenses, no hidden dependencies.'
        : '100% el cliente. Todo el código, diseño y documentación se transfiere al cliente al cierre del proyecto. Sin licencias, sin dependencias ocultas.',
    },
    {
      question: en
        ? 'Do you work with SMEs and enterprises?'
        : '¿Trabajan con PyMEs y corporativos?',
      answer: en
        ? 'Yes. We apply the same technical and management standard to companies of any size. Scope and price adjust to the context, not the client size.'
        : 'Sí. Aplicamos el mismo estándar técnico y de gestión a empresas de cualquier tamaño. El alcance y el precio se ajustan al contexto, no al tamaño del cliente.',
    },
    {
      question: en
        ? 'How do you invoice in Mexico?'
        : '¿Cómo facturan en México?',
      answer: en
        ? 'As a registered sole proprietorship (Persona Física con Actividad Empresarial), with an SAT-stamped CFDI invoice. Valid for tax deduction in Mexico.'
        : 'Como Persona Física con Actividad Empresarial, con CFDI timbrado por el SAT. Factura válida para deducción en México.',
    },
  ]
}
