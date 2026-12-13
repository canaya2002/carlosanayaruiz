import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Precios · MXN",
    "title": "Precios desde $0",
    "subtitle": "Primera versión sin costo. Lo que sigue, publicado y por escrito.",
    "alt": "Precios para empresas, desde $0 — Carlos Anaya Ruiz",
    "facts": [
      "Desde $0",
      "Antes de IVA",
      "Cualquier país"
    ]
  },
  "en": {
    "eyebrow": "Pricing · MXN",
    "title": "Prices from $0",
    "subtitle": "The first version is free. What follows is published, in writing.",
    "alt": "Pricing for businesses, from $0 — Carlos Anaya Ruiz",
    "facts": [
      "From $0",
      "Before VAT",
      "Any country"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
