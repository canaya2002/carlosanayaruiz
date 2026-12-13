import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Construcción · Remoto",
    "title": "Software para constructoras",
    "subtitle": "La primera versión, sin costo. Precios publicados.",
    "alt": "Software para constructoras — Carlos Anaya Ruiz",
    "facts": [
      "Cualquier país",
      "Primera versión sin costo",
      "Proyecto demo"
    ]
  },
  "en": {
    "eyebrow": "Construction · Remote",
    "title": "Software for builders",
    "subtitle": "The first version is free. Prices are published.",
    "alt": "Software for builders — Carlos Anaya Ruiz",
    "facts": [
      "Any country",
      "First version free",
      "Demo project"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
