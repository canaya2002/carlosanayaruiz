import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Glosario",
    "title": "Términos técnicos para dirección",
    "subtitle": "API, RAG, ERP, CFDI y más, en español de México.",
    "alt": "Términos técnicos para dirección — Carlos Anaya Ruiz",
    "facts": [
      "10 términos",
      "Ejemplos de empresa",
      "Lectura breve"
    ]
  },
  "en": {
    "eyebrow": "Glossary",
    "title": "Technical terms for executives",
    "subtitle": "API, RAG, ERP, CFDI, and more, in plain language.",
    "alt": "Technical terms for executives — Carlos Anaya Ruiz",
    "facts": [
      "10 terms",
      "Business examples",
      "Short read"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
