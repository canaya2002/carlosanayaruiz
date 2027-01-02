#!/usr/bin/env node
/**
 * Rutas que este PR toca. Siempre incluye /es y /en.
 * Un archivo de página añade su URL en los dos idiomas.
 * Un cambio global (layout, CSS, nav, pie) no multiplica Lighthouse a todo
 * el sitemap: el mínimo pedido es /es y /en, y las páginas cuyo archivo cambió.
 */
import { execSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const PATHS = {
  '/': { es: '/', en: '/' },
  '/servicios': { es: '/servicios', en: '/services' },
  '/seo-tecnico': { es: '/seo-tecnico', en: '/technical-seo' },
  '/desarrollo-web': { es: '/desarrollo-web', en: '/web-development' },
  '/automatizacion-ia': { es: '/automatizacion-ia', en: '/ai-automation' },
  '/dashboards': { es: '/dashboards', en: '/dashboards' },
  '/sobre-mi': { es: '/sobre-mi', en: '/about' },
  '/contacto': { es: '/contacto', en: '/contact' },
  '/agenda': { es: '/agenda', en: '/agenda' },
  '/enlaces': { es: '/enlaces', en: '/links' },
  '/libros': { es: '/libros', en: '/books' },
  '/cursos': { es: '/cursos', en: '/courses' },
  '/casos': { es: '/casos', en: '/cases' },
  '/proyectos': { es: '/proyectos', en: '/projects' },
  '/premios': { es: '/premios', en: '/awards' },
  '/certificaciones': { es: '/certificaciones', en: '/certifications' },
  '/cv': { es: '/cv', en: '/cv' },
  '/blog': { es: '/blog', en: '/blog' },
  '/precios': { es: '/precios', en: '/pricing' },
  '/aliados': { es: '/aliados', en: '/partners' },
  '/industrias': { es: '/industrias', en: '/industries' },
  '/distribuidores': { es: '/distribuidores', en: '/distributors' },
  '/construccion': { es: '/construccion', en: '/construction' },
  '/manufactura': { es: '/manufactura', en: '/manufacturing' },
  '/logistica': { es: '/logistica', en: '/logistics' },
  '/servicios-profesionales': { es: '/servicios-profesionales', en: '/professional-services' },
  '/despachos-contables': { es: '/despachos-contables', en: '/accounting-firms' },
  '/diagnostico': { es: '/diagnostico', en: '/diagnostic' },
  '/salud': { es: '/salud', en: '/healthcare' },
  '/privacidad': { es: '/privacidad', en: '/privacy' },
  '/terminos': { es: '/terminos', en: '/terms' },
  '/revision-ficha-google': { es: '/revision-ficha-google', en: '/google-profile-review' },
  '/primera-version-5-dias': { es: '/primera-version-5-dias', en: '/first-version-5-days' },
  '/prensa-y-conferencias': { es: '/prensa-y-conferencias', en: '/press-and-speaking' },
  '/manifiesto': { es: '/manifiesto', en: '/manifesto' },
  '/glosario': { es: '/glosario', en: '/glossary' },
  '/calculadora-excel': { es: '/calculadora-excel', en: '/excel-cost-calculator' },
  '/herramientas/cfdi-a-excel': { es: '/herramientas/cfdi-a-excel', en: '/tools/cfdi-to-excel' },
  '/soluciones/automatizacion-despachos-contables': {
    es: '/soluciones/automatizacion-despachos-contables',
    en: '/solutions/accounting-firm-automation',
  },
  '/soluciones/portal-pedidos-cobranza-distribuidoras': {
    es: '/soluciones/portal-pedidos-cobranza-distribuidoras',
    en: '/solutions/b2b-orders-collections-distributors',
  },
  '/soluciones/cotizador-produccion-manufactura': {
    es: '/soluciones/cotizador-produccion-manufactura',
    en: '/solutions/manufacturing-quoting-production',
  },
}

const base = process.env.GATE_BASE || 'origin/main'
let diff = ''
try {
  diff = execSync(`git diff --name-only ${base}...HEAD`, { encoding: 'utf8' })
} catch {
  diff = execSync('git diff --name-only HEAD', { encoding: 'utf8' })
}

const routes = new Set(['/es', '/en'])
for (const file of diff.split('\n').filter(Boolean)) {
  const page = file.match(/^app\/\[locale\]\/(.+)\/page\.tsx$/)
  if (file === 'app/[locale]/page.tsx') {
    routes.add('/es')
    routes.add('/en')
    continue
  }
  if (!page) continue
  const internal = '/' + page[1].replace(/\/\[slug\]$/, '')
  const mapped = PATHS[internal]
  if (!mapped) continue
  if (internal.includes('[')) continue
  routes.add('/es' + (mapped.es === '/' ? '' : mapped.es))
  if (mapped.en !== '/blog' || internal === '/blog') {
    routes.add('/en' + (mapped.en === '/' ? '' : mapped.en))
  }
}

const list = [...routes].sort()
writeFileSync('gate-routes.json', JSON.stringify(list, null, 2))
console.log(list.join('\n'))
