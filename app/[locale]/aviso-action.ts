'use server'

import { sendLead, type LeadResult } from '@/lib/contact'

/**
 * Aviso de lanzamiento (libro, audiolibro o curso). Llega como correo a Carlos
 * por el mismo camino que el formulario de contacto. A propósito NO da de alta
 * en el boletín: quien pide un aviso no pidió dos correos por semana.
 */

const TOPICS = {
  book: 'Libro: aviso de lanzamiento',
  course: 'Cursos: aviso de la primera edición',
} as const

export type NoticeTopic = keyof typeof TOPICS

export async function pedirAviso(formData: FormData): Promise<LeadResult> {
  const topic: NoticeTopic =
    formData.get('tema') === 'course' ? 'course' : 'book'
  const locale = formData.get('locale') === 'en' ? 'en' : 'es'
  const detail = String(formData.get('detalle') ?? '').slice(0, 60)

  return sendLead(
    {
      nombre: 'Aviso de lanzamiento',
      email: String(formData.get('email') ?? ''),
      asunto: TOPICS[topic],
      mensaje: `Pide que le avise. ${TOPICS[topic]}.${detail ? ` Formato: ${detail}.` : ''}`,
      origen: String(formData.get('origen') ?? ''),
      locale,
    },
    String(formData.get('organizacion') ?? '')
  )
}
