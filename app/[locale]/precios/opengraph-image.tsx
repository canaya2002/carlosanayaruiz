import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Precios · MXN",
    "title": "Precios desde $0",
    "subtitle": "Primera versión sin costo. Lo que sigue, publicado y por escrito.",
    "alt": "Precios para empresas en México, desde $0 — Carlos Anaya Ruiz",
    "facts": [
      "Desde $0",
      "Antes de IVA",
      "México"
    ]
  },
  "en": {
    "eyebrow": "Pricing · MXN",
    "title": "Prices from $0",
    "subtitle": "The first version is free. What follows is published, in writing.",
    "alt": "Pricing for businesses in Mexico, from $0 — Carlos Anaya Ruiz",
    "facts": [
      "From $0",
      "Before VAT",
      "Mexico"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
