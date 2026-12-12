import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Despachos · México",
    "title": "Software para despachos",
    "subtitle": "La primera versión, sin costo. Precios publicados.",
    "alt": "Software para despachos en México — Carlos Anaya Ruiz",
    "facts": [
      "México",
      "Primera versión sin costo",
      "Proyecto demo"
    ]
  },
  "en": {
    "eyebrow": "Firms · Mexico",
    "title": "Software for professional firms",
    "subtitle": "The first version is free. Prices are published.",
    "alt": "Software for professional firms in Mexico — Carlos Anaya Ruiz",
    "facts": [
      "Mexico",
      "First version free",
      "Demo project"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
