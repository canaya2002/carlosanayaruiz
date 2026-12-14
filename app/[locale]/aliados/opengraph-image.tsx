import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Aliados",
    "title": "Tú conservas al cliente",
    "subtitle": "Yo hago el portal, el tablero o la automatización.",
    "alt": "Aliados — Carlos Anaya Ruiz hace la parte técnica",
    "facts": [
      "Agencias",
      "Marca blanca",
      "Cualquier país"
    ]
  },
  "en": {
    "eyebrow": "Partners",
    "title": "You keep the client",
    "subtitle": "I build the portal, the dashboard, or the automation.",
    "alt": "Partners — Carlos Anaya Ruiz does the technical work",
    "facts": [
      "Agencies",
      "White-label",
      "Any country"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
