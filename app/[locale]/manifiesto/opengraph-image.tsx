import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Manifiesto",
    "title": "Cómo construimos software que sí se usa",
    "subtitle": "Principios de trabajo, entregas semanales y cotización clara.",
    "alt": "Cómo construimos software que sí se usa — Carlos Anaya Ruiz",
    "facts": [
      "Entregas semanales",
      "Scrum · PMP",
      "Tres opciones"
    ]
  },
  "en": {
    "eyebrow": "Manifesto",
    "title": "How we build software people use",
    "subtitle": "Working principles, weekly deliveries, and clear quotes.",
    "alt": "How we build software people use — Carlos Anaya Ruiz",
    "facts": [
      "Weekly deliveries",
      "Scrum · PMP",
      "Three options"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
