import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  es: {
    eyebrow: 'Casos · Remoto',
    title: 'Casos por giro',
    subtitle: 'Sin nombres de cliente. Portales, automatización e IA.',
    alt: 'Casos por giro de Carlos Anaya Ruiz, sin nombres de cliente',
    facts: ['40 proyectos', '25 empresas', 'Cualquier país'],
  },
  en: {
    eyebrow: 'Cases · Remote',
    title: 'Cases by industry',
    subtitle: 'No client names. Portals, automation, and AI.',
    alt: 'Cases by industry from Carlos Anaya Ruiz, with no client names',
    facts: ['40 projects', '25 companies', 'Any country'],
  },
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
