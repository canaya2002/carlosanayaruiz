import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  es: {
    eyebrow: 'Casos · Remoto',
    title: 'Casos con nombre',
    subtitle: 'Tres casos con nombre y registro de proyectos por giro.',
    alt: 'Casos de la consultora Carlos Anaya Ruiz: tres casos con nombre y registro de proyectos por giro',
    facts: ['3 casos con nombre', '40 proyectos', '25 empresas'],
  },
  en: {
    eyebrow: 'Cases · Remote',
    title: 'Named cases',
    subtitle: 'Three named cases plus a project register by industry.',
    alt: 'Cases from the Carlos Anaya Ruiz consultancy: three named cases and a project register by industry',
    facts: ['3 named cases', '40 projects', '25 companies'],
  },
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
