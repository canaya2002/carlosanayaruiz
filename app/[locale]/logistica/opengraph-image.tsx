import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Logística · México",
    "title": "Software para logística",
    "subtitle": "La primera versión, sin costo. Precios publicados.",
    "alt": "Software para logística en México — Carlos Anaya Ruiz",
    "facts": [
      "México",
      "Primera versión sin costo",
      "Proyecto demo"
    ]
  },
  "en": {
    "eyebrow": "Logistics · Mexico",
    "title": "Software for logistics",
    "subtitle": "The first version is free. Prices are published.",
    "alt": "Software for logistics in Mexico — Carlos Anaya Ruiz",
    "facts": [
      "Mexico",
      "First version free",
      "Demo project"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
