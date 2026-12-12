import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Construcción · México",
    "title": "Software para constructoras",
    "subtitle": "La primera versión, sin costo. Precios publicados.",
    "alt": "Software para constructoras en México — Carlos Anaya Ruiz",
    "facts": [
      "México",
      "Primera versión sin costo",
      "Proyecto demo"
    ]
  },
  "en": {
    "eyebrow": "Construction · Mexico",
    "title": "Software for builders",
    "subtitle": "The first version is free. Prices are published.",
    "alt": "Software for builders in Mexico — Carlos Anaya Ruiz",
    "facts": [
      "Mexico",
      "First version free",
      "Demo project"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
