export const CFDI_FAQS = {
  es: [
    {
      question: '¿Los XML se suben a un servidor?',
      answer:
        'No. El lector abre cada archivo en tu navegador con DOMParser. Nada del XML viaja a este sitio ni a un tercero. Puedes comprobarlo en la pestaña de red: no hay una petición con el contenido de la factura.',
    },
    {
      question: '¿Esto valida el CFDI ante el SAT?',
      answer:
        'No. Revisa estructura XML y consistencia aritmética en local: UUID duplicados, totales que no cierran, comprobantes sin timbrar y lotes con monedas mezcladas. No consulta el estado del comprobante en el SAT.',
    },
    {
      question: '¿Lee CFDI 4.0 y 3.3?',
      answer:
        'Sí. Extrae los campos del comprobante, emisor, receptor, impuestos, UUID del TimbreFiscalDigital y los conceptos de ambas versiones.',
    },
    {
      question: '¿Puedo exportar a Excel y a CSV?',
      answer:
        'Sí. El CSV sale en UTF-8 con BOM para que Excel respete acentos. El libro .xlsx trae una hoja de resumen y otra de conceptos. Todo se genera en el navegador.',
    },
    {
      question: '¿Puedo probarlo sin usar facturas reales?',
      answer:
        'Sí. El botón de muestra carga dos CFDI ficticios con RFC genéricos XAXX010101000 y XEXX010101000. No uses esos archivos como comprobantes fiscales.',
    },
  ],
  en: [
    {
      question: 'Are the XML files uploaded to a server?',
      answer:
        'No. The reader opens each file in your browser with DOMParser. Nothing from the XML is sent to this site or to a third party. You can confirm it in the network tab: there is no request carrying the invoice.',
    },
    {
      question: 'Does this validate the CFDI with the SAT?',
      answer:
        'No. It checks XML structure and arithmetic consistency locally: duplicate UUIDs, totals that do not close, unstamped vouchers, and mixed currencies. It does not query SAT status.',
    },
    {
      question: 'Does it read CFDI 4.0 and 3.3?',
      answer:
        'Yes. It extracts voucher, issuer, receiver, tax, TimbreFiscalDigital UUID, and line-item fields from both versions.',
    },
    {
      question: 'Can I export to Excel and CSV?',
      answer:
        'Yes. The CSV is UTF-8 with a BOM so Excel keeps accents. The .xlsx workbook has a summary sheet and a line-items sheet. Both are built in the browser.',
    },
    {
      question: 'Can I try it without real invoices?',
      answer:
        'Yes. The sample button loads two fictional CFDIs with the generic RFCs XAXX010101000 and XEXX010101000. Do not treat those files as tax vouchers.',
    },
  ],
} as const
