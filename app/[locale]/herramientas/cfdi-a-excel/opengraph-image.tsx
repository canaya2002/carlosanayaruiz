import { ogHandlers } from '@/lib/og-route'

const handlers = ogHandlers({
  es: {
    eyebrow: 'Herramienta',
    title: 'CFDI XML a Excel',
    subtitle: 'Lee el lote en tu navegador. Nada se sube.',
    alt: 'Lector de CFDI XML a Excel en el navegador',
    facts: ['CFDI 4.0 y 3.3', 'Sin registro', 'CSV y Excel'],
  },
  en: {
    eyebrow: 'Tool',
    title: 'CFDI XML to Excel',
    subtitle: 'Read the batch in your browser. Nothing is uploaded.',
    alt: 'Browser CFDI XML to Excel reader',
    facts: ['CFDI 4.0 and 3.3', 'No signup', 'CSV and Excel'],
  },
})

export const generateImageMetadata = handlers.generateImageMetadata
export default handlers.Image
