import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Calculadora gratuita",
    "title": "¿Cuánto te cuesta operar en Excel manual?",
    "subtitle": "Horas y costo estimado al mes y al año.",
    "alt": "¿Cuánto te cuesta operar en Excel manual? — Carlos Anaya Ruiz",
    "facts": [
      "Sin registro",
      "En tu navegador",
      "MXN o USD"
    ]
  },
  "en": {
    "eyebrow": "Free calculator",
    "title": "What does manual Excel work cost you?",
    "subtitle": "Estimated hours and cost per month and per year.",
    "alt": "What does manual Excel work cost you? — Carlos Anaya Ruiz",
    "facts": [
      "No sign-up",
      "In your browser",
      "USD or MXN"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
