import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Distribuidores · México",
    "title": "Software para distribuidores",
    "subtitle": "La primera versión, sin costo. Precios publicados.",
    "alt": "Software para distribuidores en México — Carlos Anaya Ruiz",
    "facts": [
      "México",
      "Primera versión sin costo",
      "Proyecto demo"
    ]
  },
  "en": {
    "eyebrow": "Distributors · Mexico",
    "title": "Software for distributors",
    "subtitle": "The first version is free. Prices are published.",
    "alt": "Software for distributors in Mexico — Carlos Anaya Ruiz",
    "facts": [
      "Mexico",
      "First version free",
      "Demo project"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
