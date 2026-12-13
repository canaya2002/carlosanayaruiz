import { WHATSAPP_URL } from '@/lib/constants'

/** Mensaje prellenado del WhatsApp del negocio (…1203). */
const MESSAGE = {
  es: 'Hola Carlos, vengo de tu sitio y quiero una primera versión sin costo de…',
  en: 'Hi Carlos, I came from your site and I would like a free first version of…',
} as const

export function whatsappHref(locale: string): string {
  const msg = locale === 'en' ? MESSAGE.en : MESSAGE.es
  return `${WHATSAPP_URL}?text=${encodeURIComponent(msg)}`
}
