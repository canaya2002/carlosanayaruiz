import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Clínicas · México",
    "title": "Software para clínicas",
    "subtitle": "La primera versión, sin costo. Precios publicados.",
    "alt": "Software para clínicas en México — Carlos Anaya Ruiz",
    "facts": [
      "México",
      "Primera versión sin costo",
      "Proyecto demo"
    ]
  },
  "en": {
    "eyebrow": "Clinics · Mexico",
    "title": "Software for clinics",
    "subtitle": "The first version is free. Prices are published.",
    "alt": "Software for clinics in Mexico — Carlos Anaya Ruiz",
    "facts": [
      "Mexico",
      "First version free",
      "Demo project"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
