import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Manufactura · México",
    "title": "Software para manufactura",
    "subtitle": "La primera versión, sin costo. Precios publicados.",
    "alt": "Software para manufactura en México — Carlos Anaya Ruiz",
    "facts": [
      "México",
      "Primera versión sin costo",
      "Proyecto demo"
    ]
  },
  "en": {
    "eyebrow": "Manufacturing · Mexico",
    "title": "Software for manufacturing",
    "subtitle": "The first version is free. Prices are published.",
    "alt": "Software for manufacturing in Mexico — Carlos Anaya Ruiz",
    "facts": [
      "Mexico",
      "First version free",
      "Demo project"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
