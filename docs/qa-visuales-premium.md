# QA — visuales premium, pasada 2 (2026-12-12)

Contra el build de producción (`npm run build && next start -p 3322`), con
Playwright 1.51 / Chromium. Rutas: las 114 del sitemap (57 es + 57 en) + 2
artículos del blog + una 404. Anchos: 360, 390, 414, 768, 1024, 1280, 1440,
1920. Los scripts de la sonda no están en el repo: son de una sola corrida.

| check | result | notes |
|---|---|---|
| Typecheck (`tsc --noEmit`) | pass | |
| Lint (`npm run lint`) | pass | |
| Build (`next build`) | pass | |
| `npm run test:unit` | pass | 3/3 |
| `npm run test:e2e -- --project=chromium` | pass | 23/23. Dos pruebas de la portada se actualizaron al héroe nuevo (`.hero-studio` en vez de `.glass-hero`/`.product-stage`) y la de retrato comprueba nitidez (ancho natural ≥ ancho pintado × DPR) y que nada flote sobre él |
| `npm run check:blog` | pass | 100 artículos, 0 problemas, 198 bloques de código |
| Héroe = retrato de estudio, cara completa y nítida | pass | 360/390/414: 4:3 rostro y hombros; ≥760: columna 4:5 desde arriba; sin tarjeta encima; `sizes` sin ampliación a 2×; precarga por `media` |
| Sin miniatura cuadrada flotante | pass | 0 en el sitio |
| Desbordamiento horizontal (8 anchos × 117 rutas) | pass | 0 |
| Texto cortado / fuera de pantalla | pass | 0 (se excluye el campo cebo antibot, a −9999 px a propósito) |
| Palabras partidas letra por letra | pass | 0 |
| Solapes dentro de los visuales y texto sobre imagen | pass | 0. Se corrigieron: el flujo de /automatizacion-ia y «hoy» encima de «S9» en el Gantt de /construccion a 360 |
| Filas vacías/desvanecidas | pass | `<Pens>` y `<WorkScene>` fuera de los héroes; todo `.reveal` llega a opacidad 1 en el centro del viewport (52/52 medidos) |
| Enlaces internos (150 únicos) | pass | 0 con estado ≠ 200 tras redirecciones |
| Imágenes rotas | pass | 0 |
| Alt de imágenes con significado | pass | Retrato con alt descriptivo nuevo. `alt=""` solo en el avatar del logo (junto al nombre) y en arte decorativo |
| Errores de consola | pass | 0 (la 404 de prueba registra su propio 404, esperado). Se quitaron los 404 de `/_vercel/*` fuera de Vercel y el «Unhandled Action» de `embed.js` de Cal.com |
| Violaciones CSP | pass | 0 |
| axe-core serious/critical, 1280 | pass | 0 en 117 rutas (movimiento reducido) |
| axe-core serious/critical, 390 | pass | 0 en 117 rutas |
| axe-core con movimiento activo | pass* | Los únicos avisos son `.reveal` a media entrada bajo el pliegue (fondo y tinta mezclados por la opacidad); en vista llegan a 1 |
| Texto oscuro sobre oscuro / claro sobre claro | pass | `--ink-plate` #e2e8f0 sobre blanco (1.23:1) era el caso real; ahora 7.5:1 |
| Foco de teclado visible | pass | Anillo índigo único con `:focus-visible`; 45 tabulaciones en 5 páginas, 0 sin anillo |
| Orden de tabulación / skip link | pass | El primer Tab es «Saltar al contenido», visible; Enter mueve el foco a `#main-content` |
| prefers-reduced-motion | pass | 0 animaciones largas o infinitas corriendo con `reduce` |
| Paridad es/en | pass | 57/57 rutas. Sin español en los visuales en inglés; lo único en español en /en son el nombre oficial de un curso y una dirección postal |
| Título, descripción, canónico y OG por página | pass | 117/117 con un solo H1; títulos únicos (se separó /proyectos/amazon es/en) |
| Placeholder / TODO / lorem | pass | 0 en el texto servido |
| Acentos | pass | Barrido sobre el texto servido en es: 0 |
| «Manuel Solís», «7974», «hotmail» | pass | 0 en app, components, data, messages, lib, content |
| Formulario /contacto (es y en) | pass | Se pinta; vacío marca nombre, correo y mensaje con su mensaje; un correo mal escrito se rechaza |
| Formulario /revision-ficha-google | pass | Cerró el 30/11/2026 por fecha: la página muestra el estado cerrado en vez del formulario, a propósito |
| Precios y promesas consistentes | pass | Una sola frase de precio (`PriceLine`) con cifras de `data/offers.ts`; ver la tabla en docs/visuales-premium-plan.md |
| «USD 150K* ahorro anual estimado» + nota | pass | Sin cambios de texto; la nota ahora pasa AA |
| GA4, CSP, SEO | pass | Sin cambios en GA4/GTM ni en la CSP; JSON-LD sin cambios |
| Lighthouse escritorio: /es, /es/dashboards, /es/blog, artículo | pass | 100 / 100 / 100 / 100 en las cuatro categorías |
| Lighthouse móvil, accesibilidad/SEO/buenas prácticas | pass | 100 / 100 / 100 en las cuatro rutas (antes: buenas prácticas 96) |
| Lighthouse móvil, rendimiento ≥ 95 | fail (parcial) | Varía según la corrida: /es 90–96, /es/dashboards 92–97, /es/blog 96, artículo 91. CLS 0. El LCP pesa ≤11 KB pero comparte ancho de banda simulado con GTM + gtag (~313 KB). Antes de esta pasada: /es 74–90, /es/dashboards 92, así que no hay regresión. La solución (cargar la analítica más tarde o quitar el contenedor vacío de GTM) toca GA4 y queda para el dueño |
| `npm run palette:check` | fail (previo) | 7 avisos de deriva de tokens de antes de esta pasada + `--ink-plate` medido contra la placa oscura de «Papel Ahumado», que ya no se sirve; axe sobre la página real da 7.5:1 |
