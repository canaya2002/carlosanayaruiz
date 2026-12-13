import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Logística · Remoto",
    "title": "Software para logística",
    "subtitle": "La primera versión, sin costo. Precios publicados.",
    "alt": "Software para logística — Carlos Anaya Ruiz",
    "facts": [
      "Cualquier país",
      "Primera versión sin costo",
      "Proyecto demo"
    ]
  },
  "en": {
    "eyebrow": "Logistics · Remote",
    "title": "Software for logistics",
    "subtitle": "The first version is free. Prices are published.",
    "alt": "Software for logistics — Carlos Anaya Ruiz",
    "facts": [
      "Any country",
      "First version free",
      "Demo project"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
