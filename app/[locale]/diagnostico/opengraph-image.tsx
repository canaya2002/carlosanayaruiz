import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Diagnóstico B2B · 4 preguntas",
    "title": "¿Qué conviene arreglar primero?",
    "subtitle": "Una propuesta de primera versión para tu operación.",
    "alt": "Diagnóstico B2B en cuatro preguntas — Carlos Anaya Ruiz",
    "facts": [
      "Cuatro preguntas",
      "Sin registro",
      "Primera versión sin costo"
    ]
  },
  "en": {
    "eyebrow": "B2B diagnostic · 4 questions",
    "title": "What should you fix first?",
    "subtitle": "A suggested first version for your operation.",
    "alt": "Four-question B2B diagnostic — Carlos Anaya Ruiz",
    "facts": [
      "Four questions",
      "No sign-up",
      "First version free"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
