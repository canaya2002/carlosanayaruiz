import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Media Kit",
    "title": "Prensa y conferencias",
    "subtitle": "Semblanza, temas y fotografías de Carlos Anaya Ruiz.",
    "alt": "Prensa y conferencias — Carlos Anaya Ruiz",
    "facts": [
      "Prensa y podcasts",
      "Universidades y eventos",
      "Español e inglés"
    ]
  },
  "en": {
    "eyebrow": "Media kit",
    "title": "Press and speaking",
    "subtitle": "Bio, topics, and photos of Carlos Anaya Ruiz.",
    "alt": "Press and speaking — Carlos Anaya Ruiz",
    "facts": [
      "Press and podcasts",
      "Universities and events",
      "Spanish and English"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
