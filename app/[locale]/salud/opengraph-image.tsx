import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Clínicas · Remoto",
    "title": "Software para clínicas",
    "subtitle": "La primera versión, sin costo. Precios publicados.",
    "alt": "Software para clínicas — Carlos Anaya Ruiz",
    "facts": [
      "Cualquier país",
      "Primera versión sin costo",
      "Proyecto demo"
    ]
  },
  "en": {
    "eyebrow": "Clinics · Remote",
    "title": "Software for clinics",
    "subtitle": "The first version is free. Prices are published.",
    "alt": "Software for clinics — Carlos Anaya Ruiz",
    "facts": [
      "Any country",
      "First version free",
      "Demo project"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
