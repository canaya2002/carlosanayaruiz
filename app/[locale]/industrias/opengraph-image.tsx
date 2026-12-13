import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Industrias",
    "title": "Software para empresas",
    "subtitle": "Distribución, obra, planta, logística, despacho y clínica.",
    "alt": "Software para empresas — Carlos Anaya Ruiz",
    "facts": [
      "6 giros",
      "Primera versión sin costo",
      "Cualquier país"
    ]
  },
  "en": {
    "eyebrow": "Industries",
    "title": "Software for businesses",
    "subtitle": "Distribution, construction, plants, logistics, firms, and clinics.",
    "alt": "Software for businesses — Carlos Anaya Ruiz",
    "facts": [
      "6 industries",
      "First version free",
      "Any country"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
