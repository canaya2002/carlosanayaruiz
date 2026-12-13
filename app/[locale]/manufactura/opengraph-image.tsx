import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Manufactura · Remoto",
    "title": "Software para manufactura",
    "subtitle": "La primera versión, sin costo. Precios publicados.",
    "alt": "Software para manufactura — Carlos Anaya Ruiz",
    "facts": [
      "Cualquier país",
      "Primera versión sin costo",
      "Proyecto demo"
    ]
  },
  "en": {
    "eyebrow": "Manufacturing · Remote",
    "title": "Software for manufacturing",
    "subtitle": "The first version is free. Prices are published.",
    "alt": "Software for manufacturing — Carlos Anaya Ruiz",
    "facts": [
      "Any country",
      "First version free",
      "Demo project"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
