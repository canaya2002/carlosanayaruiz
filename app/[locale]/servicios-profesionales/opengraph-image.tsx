import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Despachos · Remoto",
    "title": "Software para despachos",
    "subtitle": "La primera versión, sin costo. Precios publicados.",
    "alt": "Software para despachos — Carlos Anaya Ruiz",
    "facts": [
      "Cualquier país",
      "Primera versión sin costo",
      "Proyecto demo"
    ]
  },
  "en": {
    "eyebrow": "Firms · Remote",
    "title": "Software for professional firms",
    "subtitle": "The first version is free. Prices are published.",
    "alt": "Software for professional firms — Carlos Anaya Ruiz",
    "facts": [
      "Any country",
      "First version free",
      "Demo project"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
