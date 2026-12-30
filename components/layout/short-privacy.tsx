type Kind = 'contact' | 'newsletter' | 'launch' | 'agenda' | 'whatsapp'

const PURPOSES: Record<Kind, { es: string; en: string }> = {
  contact: {
    es: 'Usamos tu nombre, correo, los datos de tu consulta y, si el rastreo está activado, el origen de tu visita para responderte y preparar propuestas. El envío del formulario se registra para medición si la analítica está activada, y se envía a Meta y TikTok para publicidad únicamente si aceptaste expresamente esos píxeles. Tu correo no entra en ninguna lista.',
    en: 'We use your name, email, inquiry details and, if tracking is enabled, the source of your visit to reply to you and prepare proposals. Form submission is recorded for measurement if analytics is enabled, and is sent to Meta and TikTok for advertising only if you expressly accepted those pixels. Your email does not go on any list.',
  },
  newsletter: {
    es: 'Usamos tu correo, con tu consentimiento, únicamente para enviarte el boletín. Puedes darte de baja cuando quieras.',
    en: 'We use your email, with your consent, only to send you the newsletter. You can unsubscribe at any time.',
  },
  launch: {
    es: 'Usamos tu correo y los datos de origen de esta solicitud únicamente para avisarte del lanzamiento. Esto no te suscribe al boletín.',
    en: 'We use your email and the source details of this request only to notify you of the launch. This does not subscribe you to the newsletter.',
  },
  agenda: {
    es: 'Usamos los datos que captures en Cal.com para agendar tu llamada y darle seguimiento.',
    en: 'We use the data you enter in Cal.com to schedule and follow up on your call.',
  },
  whatsapp: {
    es: 'Si nos escribes por WhatsApp, usamos tu número telefónico, tu nombre de perfil y el contenido de la conversación para atenderte.',
    en: 'If you write to us on WhatsApp, we use your phone number, profile name and conversation content to assist you.',
  },
}

export function ShortPrivacy({
  locale,
  kind,
  className = 'text-sm leading-relaxed text-ink-muted',
}: {
  locale: string
  kind: Kind
  className?: string
}) {
  const en = locale === 'en'
  return (
    <p className={className + ' [overflow-wrap:anywhere]'} data-short-privacy={kind}>
      {en
        ? 'Carlos Anaya Ruiz, located in Mexico City, Mexico, is responsible for your personal data. '
        : 'Carlos Anaya Ruiz, con domicilio en Ciudad de México, México, es responsable de tus datos personales. '}
      {en ? PURPOSES[kind].en : PURPOSES[kind].es}{' '}
      {en
        ? 'We do not request sensitive personal data. To limit the use or disclosure of your data, write to '
        : 'No solicitamos datos personales sensibles. Para limitar el uso o la divulgación de tus datos, escribe a '}
      <a className="underline underline-offset-2" href="mailto:carlos@carlosanayaweb.com">
        carlos@carlosanayaweb.com
      </a>
      .{' '}
      {en ? 'Learn how to exercise your ARCO rights in the ' : 'Consulta cómo ejercer tus derechos ARCO en el '}
      <a className="underline underline-offset-2" href={en ? '/en/privacy' : '/es/privacidad'}>
        {en ? 'full privacy notice' : 'aviso de privacidad integral'}
      </a>
      .
    </p>
  )
}
