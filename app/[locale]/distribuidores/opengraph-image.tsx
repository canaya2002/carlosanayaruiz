import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Distribuidores · Remoto",
    "title": "Software para distribuidores",
    "subtitle": "La primera versión, sin costo. Precios publicados.",
    "alt": "Software para distribuidores — Carlos Anaya Ruiz",
    "facts": [
      "Cualquier país",
      "Primera versión sin costo",
      "Proyecto demo"
    ]
  },
  "en": {
    "eyebrow": "Distributors · Remote",
    "title": "Software for distributors",
    "subtitle": "The first version is free. Prices are published.",
    "alt": "Software for distributors — Carlos Anaya Ruiz",
    "facts": [
      "Any country",
      "First version free",
      "Demo project"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
