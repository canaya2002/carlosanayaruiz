import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Despachos contables y fiscales · México",
    "title": "Software para despachos contables",
    "subtitle": "La primera versión, sin costo. Precios publicados.",
    "alt": "Software para despachos contables y fiscales — Carlos Anaya Ruiz",
    "facts": [
      "Portal de documentos",
      "Revisión de CFDI",
      "Primera versión sin costo"
    ]
  },
  "en": {
    "eyebrow": "Accounting and tax firms · Mexico",
    "title": "Software for accounting firms",
    "subtitle": "The first version is free. Prices are published.",
    "alt": "Software for accounting and tax firms — Carlos Anaya Ruiz",
    "facts": [
      "Document portal",
      "CFDI review",
      "First version free"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
