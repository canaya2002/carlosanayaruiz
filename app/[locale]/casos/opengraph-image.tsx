import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  es: {
    eyebrow: 'Casos · Remoto',
    title: 'Casos con nombre',
    subtitle: 'Cinco casos con nombre y registro de proyectos por giro.',
    alt: 'Casos de la consultora Carlos Anaya Ruiz: cinco casos con nombre y registro de proyectos por giro',
    facts: ['5 casos con nombre', '40 proyectos', '25 empresas'],
  },
  en: {
    eyebrow: 'Cases · Remote',
    title: 'Named cases',
    subtitle: 'Five named cases plus a project register by industry.',
    alt: 'Cases from the Carlos Anaya Ruiz consultancy: five named cases and a project register by industry',
    facts: ['5 named cases', '40 projects', '25 companies'],
  },
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
