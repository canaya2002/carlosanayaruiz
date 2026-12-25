import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  "es": {
    "eyebrow": "Agenda",
    "title": "Agenda 15 minutos",
    "subtitle": "La primera versión sigue sin costo y sin compromiso.",
    "alt": "Agenda 15 minutos con un Project Manager",
    "facts": [
      "15 minutos",
      "Sin costo",
      "Cualquier país"
    ]
  },
  "en": {
    "eyebrow": "Booking",
    "title": "Book 15 minutes",
    "subtitle": "The first version stays free and without commitment.",
    "alt": "Book 15 minutes with a Senior Project Manager",
    "facts": [
      "15 minutes",
      "No cost",
      "Any country"
    ]
  }
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
