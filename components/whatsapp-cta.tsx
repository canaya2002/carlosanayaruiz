'use client'

import { useLocale } from 'next-intl'
import { WHATSAPP_URL } from '@/lib/constants'

/**
 * WhatsApp del negocio (+52 55 6920 1203, lib/constants). Número fijo del
 * código: no pasa por NEXT_PUBLIC_WHATSAPP para que una variable mal puesta
 * no pueda publicar otro número.
 */
const MESSAGE = {
  es: 'Hola Carlos, vengo de tu sitio y quiero una primera versión sin costo de…',
  en: 'Hi Carlos, I came from your site and I would like a free first version of…',
} as const

export function whatsappHref(locale: string): string {
  const msg = locale === 'en' ? MESSAGE.en : MESSAGE.es
  return `${WHATSAPP_URL}?text=${encodeURIComponent(msg)}`
}

/** Glifo de WhatsApp en trazo, del mismo peso que el resto del sitio. */
function WhatsAppGlyph() {
  return (
    <svg
      className="wa-glyph"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3.5 20.5l1.2-4.1A8.5 8.5 0 1 1 8 19.4z" />
      <path d="M9.2 7.8c-.3-.6-.6-.6-.9-.6h-.7c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.8c.2.3 2.6 4 6.3 5.4 3.1 1.2 3.7 1 4.4.9.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.2-.4-.3-.8-.5l-2.6-1.2c-.3-.1-.6-.2-.8.2l-1.1 1.4c-.2.2-.4.3-.7.1-.3-.1-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2.1-.4 0-.6z" />
    </svg>
  )
}

export function WhatsAppCta({
  placement,
  variant = 'secondary',
  className = '',
  label,
}: {
  /** Dónde está el enlace: hero, route-finish, pre-footer, sticky, channels. */
  placement: string
  variant?: 'secondary' | 'ink' | 'sticky' | 'text'
  className?: string
  label?: string
}) {
  const locale = useLocale()
  const en = locale === 'en'
  const text = label ?? (en ? 'WhatsApp' : 'WhatsApp')
  const cls =
    variant === 'secondary'
      ? 'btn-secondary wa-cta'
      : variant === 'ink'
        ? 'btn-secondary wa-cta wa-cta-ink'
        : variant === 'sticky'
          ? 'wa-sticky'
          : 'wa-text link-stylus'

  return (
    <a
      className={`${cls} ${className}`.trim()}
      href={whatsappHref(locale)}
      target="_blank"
      rel="noopener noreferrer"
      data-wa-placement={placement}
      aria-label={
        variant === 'sticky'
          ? en
            ? 'Message Carlos on WhatsApp (opens in a new tab)'
            : 'Escribir a Carlos por WhatsApp (abre en otra pestaña)'
          : en
            ? 'WhatsApp (opens in a new tab)'
            : 'WhatsApp (abre en otra pestaña)'
      }
    >
      <WhatsAppGlyph />
      {variant === 'sticky' ? <span className="sr-only">{text}</span> : <span>{text}</span>}
    </a>
  )
}
