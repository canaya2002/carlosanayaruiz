import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Industrias",
    "title": "Software para empresas en México",
    "subtitle": "Distribución, obra, planta, logística, despacho y clínica.",
    "alt": "Software para empresas en México — Carlos Anaya Ruiz",
    "facts": [
      "6 giros",
      "Primera versión sin costo",
      "México"
    ]
  },
  "en": {
    "eyebrow": "Industries",
    "title": "Software for businesses in Mexico",
    "subtitle": "Distribution, construction, plants, logistics, firms, and clinics.",
    "alt": "Software for businesses in Mexico — Carlos Anaya Ruiz",
    "facts": [
      "6 industries",
      "First version free",
      "Mexico"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
