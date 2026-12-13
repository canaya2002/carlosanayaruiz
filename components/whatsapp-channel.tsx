import { whatsappHref } from '@/lib/whatsapp'

/** Tercera fila de la banda de canales: el WhatsApp del negocio. */
export function WhatsAppChannel({ en }: { en: boolean }) {
  return (
    <a
      href={whatsappHref(en ? 'en' : 'es')}
      target="_blank"
      rel="noopener noreferrer"
      className="channel group"
      data-ch="c"
      data-wa-placement="channels"
    >
      <span className="channel-id">3</span>
      <span>
        <span className="text-d3">{en ? 'Message me on WhatsApp' : 'Escríbeme por WhatsApp'}</span>
        <span className="channel-note mt-1 block text-sm">
          {en
            ? 'A quick question. Tell me the process and I will reply with what the free first version would include.'
            : 'Una duda rápida. Cuéntame el proceso y te respondo qué entraría en tu primera versión sin costo.'}
        </span>
        <span className="channel-pen mt-3" aria-hidden="true" />
      </span>
      <span
        aria-hidden="true"
        className="transition-transform duration-150 group-hover:translate-x-1"
      >
        →
      </span>
    </a>
  )
}
