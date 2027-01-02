# Audit log — carlosanayaruiz.com

Fecha de arranque: 2027-01-01.
Estado de cada ruta: `PENDING` → `IN_PROGRESS` → `MERGED_PROD`.

Gemini visual critic: omitido hasta que exista el secreto `GEMINI_API_KEY`.

PR #101 fusionado en `0a3cc34`. Smoke de producción: CDMX, casos, libro y calculadora sin contadores negativos ni figuras prohibidas.

PR #102 fusionó la primera pasada visual, pero **ninguna URL pasó a MERGED_PROD**: las 125 rutas seguían en PENDING. La Fase A endurece la compuerta (Lighthouse móvil y escritorio, axe por página tocada, Playwright a 390/768/1440). Una URL solo pasa a MERGED_PROD cuando su página de producción cumple esa compuerta.

Cal.com: el id `6725653` corresponde a `diagnostico-proyecto` (`https://cal.com/carlos-r-kmbjhd/diagnostico-proyecto`). El slug `reunion-con-carlos` no existe en la cuenta; no se cambia el enlace vivo por uno roto.

## Day 1 — emergency

- Contadores estáticos en HTML.
- Sin enlace a iaguardcademy.com.
- Figuras 117 / 500 / 51% / 44% / ~40% retiradas de la copia pública.
- © 2027.
- Libro: «Disponible el 15 de enero de 2027» mientras no haya URL de tienda.
- Tipo de cambio 20.00 MXN/USD editable.

## Rutas

| Ruta | Tier | Estado |
|---|---|---|
| /es | 1 | PENDING |
| /en | 1 | PENDING |
| /es/aliados | 1 | PENDING |
| /en/partners | 1 | PENDING |
| /es/primera-version-5-dias | 1 | PENDING |
| /en/first-version-5-days | 1 | PENDING |
| /es/agenda | 1 | PENDING |
| /en/agenda | 1 | PENDING |
| /es/sobre-mi | 1 | PENDING |
| /en/about | 1 | PENDING |
| /es/servicios | 2 | PENDING |
| /en/services | 2 | PENDING |
| /es/seo-tecnico | 2 | PENDING |
| /en/technical-seo | 2 | PENDING |
| /es/desarrollo-web | 2 | PENDING |
| /en/web-development | 2 | PENDING |
| /es/automatizacion-ia | 2 | PENDING |
| /en/ai-automation | 2 | PENDING |
| /es/dashboards | 2 | PENDING |
| /en/dashboards | 2 | PENDING |
| /es/precios | 2 | PENDING |
| /en/pricing | 2 | PENDING |
| /es/portal-de-clientes | 2 | PENDING |
| /es/industrias | 2 | PENDING |
| /en/industries | 2 | PENDING |
| /es/distribuidores | 2 | PENDING |
| /en/distributors | 2 | PENDING |
| /es/construccion | 2 | PENDING |
| /en/construction | 2 | PENDING |
| /es/manufactura | 2 | PENDING |
| /en/manufacturing | 2 | PENDING |
| /es/logistica | 2 | PENDING |
| /en/logistics | 2 | PENDING |
| /es/servicios-profesionales | 2 | PENDING |
| /en/professional-services | 2 | PENDING |
| /es/despachos-contables | 2 | PENDING |
| /en/accounting-firms | 2 | PENDING |
| /es/salud | 2 | PENDING |
| /en/healthcare | 2 | PENDING |
| /es/soluciones/automatizacion-despachos-contables | 2 | PENDING |
| /en/solutions/accounting-firm-automation | 2 | PENDING |
| /es/soluciones/portal-pedidos-cobranza-distribuidoras | 2 | PENDING |
| /en/solutions/b2b-orders-collections-distributors | 2 | PENDING |
| /es/soluciones/cotizador-produccion-manufactura | 2 | PENDING |
| /en/solutions/manufacturing-quoting-production | 2 | PENDING |
| /es/herramientas/cfdi-a-excel | 3 | PENDING |
| /en/tools/cfdi-to-excel | 3 | PENDING |
| /es/calculadora-excel | 3 | PENDING |
| /en/excel-cost-calculator | 3 | PENDING |
| /es/libros/automatiza-tu-empresa | 3 | PENDING |
| /en/books/automate-your-business | 3 | PENDING |
| /es/libros | 3 | PENDING |
| /en/books | 3 | PENDING |
| /es/cursos | 3 | PENDING |
| /en/courses | 3 | PENDING |
| /es/casos | 3 | PENDING |
| /en/cases | 3 | PENDING |
| /es/casos/plataformas | 3 | PENDING |
| /en/cases/platforms | 3 | PENDING |
| /es/casos/automatizacion | 3 | PENDING |
| /en/cases/automation | 3 | PENDING |
| /es/casos/ia-aplicada | 3 | PENDING |
| /en/cases/applied-ai | 3 | PENDING |
| /es/casos/cloud | 3 | PENDING |
| /en/cases/cloud | 3 | PENDING |
| /es/casos/integraciones | 3 | PENDING |
| /en/cases/integrations | 3 | PENDING |
| /es/casos/analitica | 3 | PENDING |
| /en/cases/analytics | 3 | PENDING |
| /es/proyectos | 3 | PENDING |
| /en/projects | 3 | PENDING |
| /es/proyectos/independiente | 3 | PENDING |
| /en/projects/independiente | 3 | PENDING |
| /es/proyectos/despacho-inmigracion-eeuu | 3 | PENDING |
| /en/projects/despacho-inmigracion-eeuu | 3 | PENDING |
| /es/proyectos/empresa-tecnologica-multinacional | 3 | PENDING |
| /en/projects/empresa-tecnologica-multinacional | 3 | PENDING |
| /es/proyectos/naviera-internacional | 3 | PENDING |
| /en/projects/naviera-internacional | 3 | PENDING |
| /es/proyectos/multinacional-tecnologia | 3 | PENDING |
| /en/projects/multinacional-tecnologia | 3 | PENDING |
| /es/proyectos/dialstrat | 3 | PENDING |
| /en/projects/dialstrat | 3 | PENDING |
| /es/proyectos/nitidez | 3 | PENDING |
| /en/projects/nitidez | 3 | PENDING |
| /es/proyectos/apps-ios | 3 | PENDING |
| /en/projects/apps-ios | 3 | PENDING |
| /es/proyectos/aurascope | 3 | PENDING |
| /en/projects/aurascope | 3 | PENDING |
| /es/proyectos/logiroute-ai | 3 | PENDING |
| /en/projects/logiroute-ai | 3 | PENDING |
| /es/desarrollo-de-software-cdmx | 4 | PENDING |
| /es/desarrollo-de-software-monterrey | 4 | PENDING |
| /es/desarrollo-de-software-guadalajara | 4 | PENDING |
| /es/desarrollo-de-software-queretaro | 4 | PENDING |
| /es/consultora-de-software-mexico | 4 | PENDING |
| /es/desarrollador-freelance-mexico | 4 | PENDING |
| /es/desarrollador-python | 4 | PENDING |
| /es/integraciones-api-erp | 4 | PENDING |
| /es/blog | 4 | PENDING |
| /es/blog/* (artículos publicados) | 4 | PENDING |
| /es/contacto | 5 | PENDING |
| /en/contact | 5 | PENDING |
| /es/cv | 5 | PENDING |
| /en/cv | 5 | PENDING |
| /es/premios | 5 | PENDING |
| /en/awards | 5 | PENDING |
| /es/certificaciones | 5 | PENDING |
| /en/certifications | 5 | PENDING |
| /es/enlaces | 5 | PENDING |
| /en/links | 5 | PENDING |
| /es/prensa-y-conferencias | 5 | PENDING |
| /en/press-and-speaking | 5 | PENDING |
| /es/manifiesto | 5 | PENDING |
| /en/manifesto | 5 | PENDING |
| /es/glosario | 5 | PENDING |
| /en/glossary | 5 | PENDING |
| /es/privacidad | 5 | PENDING |
| /en/privacy | 5 | PENDING |
| /es/terminos | 5 | PENDING |
| /en/terms | 5 | PENDING |
| /es/diagnostico | 5 | PENDING |
| /en/diagnostic | 5 | PENDING |
| /es/revision-ficha-google | 5 | PENDING |
| /en/google-profile-review | 5 | PENDING |

## 2027-01-02 — sistema maestro y portadas

Rutas tocadas: `/es`, `/en`. El cromo (header, nav, pie) cambia en el resto del sitio por la hoja global; Lighthouse de esta pasada se midió en las dos portadas.

Antes, mediana de 3 sobre el build de `main` (`ad1c856`):

| Ruta | Móvil LCP | CLS | TBT | Perf | A11y | SEO | Escritorio LCP | CLS | A11y |
|---|---|---|---|---|---|---|---|---|---|
| /es | 2411 | 0.0084 | 125 | 0.94 | 1 | 1 | 631 | 0.0084 | 1 |
| /en | 2483 | 0.0236 | 50 | 0.94 | 1 | 1 | 620 | 0.0284 | 1 |

Después, mediana de 3, `next start`:

| Ruta | Móvil LCP | CLS | TBT | Perf | A11y | SEO | Escritorio LCP | CLS | A11y |
|---|---|---|---|---|---|---|---|---|---|
| /es | 2409 | 0.0113 | 45 | 0.95 | 1 | 1 | 786 | 0.0176 | 1 |
| /en | 2413 | 0.0123 | 49 | 0.95 | 1 | 1 | 617 | 0.0215 | 1 |

axe (`e2e/invariants.spec.ts`, Chromium y WebKit): 16 passed, 0 violaciones serious/critical.
Playwright completo: 92 passed.
Estado: IN_PROGRESS hasta que el PR pase CI. No MERGED_PROD.

## 2027-01-02 — aviso de privacidad, categorías funcionales

Rutas tocadas: `/es/privacidad`, `/en/privacy`. Los encargados de prospección se nombran por función: proveedores de infraestructura de comunicación empresarial, servidores de correo corporativo, validación técnica de entregabilidad, alojamiento en la nube y analítica web. Se conservan la LFPDPPP publicada el 20 de marzo de 2025, sus reformas vigentes, y la Secretaría Anticorrupción y Buen Gobierno. `check:ssr` y `e2e/privacy-vendors.spec.ts` exigen 0 coincidencias de los tres nombres comerciales en el HTML de cada URL del sitemap.

## 2027-01-02 — V6.3, compuerta de preview y Tier 1

Rutas de este lote, todas siguen PENDING hasta merge a main con Gemini 0 P0/P1 y Lighthouse verde en el preview de Vercel: `/es`, `/en`, `/es/aliados`, `/en/partners`, `/es/primera-version-5-dias`, `/en/first-version-5-days`, `/es/agenda`, `/en/agenda`, `/es/sobre-mi`, `/en/about`.

- Lighthouse de preview usa `x-vercel-protection-bypass` y `x-vercel-set-bypass-cookie`. Si falta `VERCEL_AUTOMATION_BYPASS_SECRET`, el workflow falla.
- Cada llamada de Gemini escribe modelo, tokens y costo estimado en `gemini-verdicts/cost-ledger.json`, y el dictamen de cada captura como artefacto.
- El mockup sintético de la distribuidora de ejemplo y sus identificadores de pedido, expediente y factura quedan fuera del repo.
- Las verticales y aliados usan una máquina de estados clicable. El registro de oportunidad pasa por `/api/deal-registration` y el correo de contacto.
- El libro se anuncia «Preventa · disponible el 15 de enero». No se marca MERGED_PROD en esta entrada.

## 2027-01-02 — cargador KTX2 y kit de aliados

PR #109 quedó en main. Las 10 rutas de Tier 1 siguen PENDING: el merge ocurrió mientras gate, nav y Lighthouse de preview seguían en curso, y no hay dictamen de Gemini 0 P0/P1 ni Lighthouse verde de preview en este registro.

- Los GLB de estudio exigen `KHR_texture_basisu`. El visor carga `KTX2Loader` con el transcoder en `/basis/`, `detectSupport` y `MeshoptDecoder`, y solo al entrar en viewport. El transcoder se reconstruyó con `NO_DYNAMIC_EXECUTION` para que la CSP no necesite `unsafe-eval`. `script-src` añade solo `wasm-unsafe-eval`.
- El kit de una página se genera con `npm run kit:pdf` a partir del texto de `/es/aliados` y se publica en `/descargas/kit-ejecutivo-alianzas.pdf`.
- `/es/aliados` y `/en/partners` muestran seis bloques, tomados de las formas de trabajo que ya estaban en la mesa de aliados.
- Tras el merge de #109, el quality-gate de main falló por contraste de la cinta del stack, y Lighthouse de preview midió SEO 0.69 porque Vercel marca el preview con `x-robots-tag: noindex`. La cinta pasa a `--on-navy`. En preview, el SEO se calcula sin `is-crawlable`; en local ese audit sigue contando. Las rutas siguen PENDING.

## 2027-01-02 — contraste del gate

El gate de #109 falló por contraste. En `/es/enlaces` y `/en/links`, `#64748b` sobre el fondo `#f6f5f2` medía 4.36:1. `--l-ink-soft` pasa a `#475569`. La cinta del stack queda en `--ink` sobre `--paper`: el texto claro de la pasada anterior no contrastaba con esa banda clara. El test de axe no se tocó. Las rutas siguen PENDING.

El gate de #111 midió el contraste y se detuvo porque `networkidle` no llegó en WebKit para `/es` y `/en`. En esa vista el showreel no pide el video (`preload="none"`), la secuencia 3D no arranca a 1440×900 y la analítica no carga con `navigator.webdriver`. La espera de axe queda en las fuentes cargadas y en `__lcpReady`. Las aserciones de axe no cambian. Las rutas siguen PENDING.

En el commit siguiente, WebKit rechazó `waitForFunction` por la CSP (`unsafe-eval`) en `/es`, y el reintento pasó. La espera pasa a `evaluate`, que no inyecta un string. La crítica de Gemini cortó el JSON de `_es-390.png`; pide `application/json` y reintenta una vez si la respuesta no parsea. Un P0 o P1 sigue tumbando la compuerta. Las rutas siguen PENDING.

Gemini marcó P1 en `_en-390.png`: la barra después de «5 business days» quedaba sola al final de la línea. El mismo corte se ve en español y a 768. Por debajo de 1100 px la fila de promesas ya no lleva barras, así que ninguna queda sola al partir. A 1440 las tres frases siguen en una línea, con separador. Las rutas siguen PENDING.

En ese commit pasaron Playwright, Gemini y Lighthouse local. El Lighthouse del preview midió bien `/en` móvil y falló `/en` escritorio con `NO_NAVSTART` dos veces: la traza no arrancó, no hubo nota. El script reintenta hasta tres veces un fallo de traza. Los umbrales no cambian. Las rutas siguen PENDING.

## 2027-01-02 — tapa blanda, PAC local y PDF de la calculadora

La ficha `https://www.amazon.com/dp/B0HYK3NG1K` responde 200 y trae el título del libro. `BOOK_STORE.status` pasa a `available` y la copia pública dice «Ya disponible», con el enlace de Amazon.com en la tapa blanda. `https://www.amazon.com.mx/dp/B0HYJDSLHW` responde 404: el ASIN Kindle queda en el dato y el enlace no se pinta mientras `kindleMxUrl` esté vacío.

`/es/herramientas/cfdi-a-excel` lee `RfcProvCertif` en local y cuenta cuántos comprobantes timbró el PAC `MAS0810247C0`. La calculadora conserva el tipo de cambio editable en 20.00 y exporta el resultado a PDF en el navegador.

LCP móvil honesto de la portada, tras partir CSS por ruta: `/es` 2487 ms y `/en` 2487 ms. El umbral del gate sigue en 2500 ms. Las rutas siguen PENDING: este lote todavía no tiene Playwright, axe, Lighthouse de preview ni Gemini 0 P0/P1 sobre producción.

El gate de `764248f` pasó. Nav falló en dos pruebas de WebKit. El retrato del héroe se pintaba a más de 850 px de archivo y el `src` seguía siendo el de 640, así que la nitidez medía 640. Pasa a `hero-estudio-880.webp`. La prueba de desborde recorre 24 viewports y en local tarda 131 s; el tope de 180 s se quedaba corto en CI y el corte caía en `document.fonts.ready`. El tope pasa a 300 s. Las aserciones no cambian. Las rutas siguen PENDING.

Gemini marcó P1 en `_en-768.png`: la tarjeta de inventario tapaba el párrafo y la cara. A 768 la misma tarjeta hace lo mismo en español. Entre 760 y 1099 las dos tarjetas bajan debajo del retrato. Las rutas siguen PENDING.

En el commit de las tarjetas, `_en-768.png` ya salió con 0 P0/P1. La crítica se detuvo porque Gemini respondió 503 en `_es-1440.png`. Un 429 o un 5xx se reintenta hasta tres veces. Un P0 o P1 sigue tumbando la compuerta. Las rutas siguen PENDING.

El Lighthouse de escritorio del preview falló por CLS: `/en` 0.0411 y `/es` 0.0472, con tope 0.04. En local el mismo escritorio mide 0.021 y 0.027. Los saltos del preview son la carga tardía de Inter en el nav y en el `h1`. Inter pasa a precargarse. Las otras caras siguen sin precarga. Las rutas siguen PENDING.

Con Inter precargado en todos los anchos, el Lighthouse local de `/en` móvil midió LCP 2571 ms, tope 2500. `/es` móvil quedó en 2490. La precarga de la cara competía con el CSS del titular. El middleware añade `media="(min-width: 768px)"` a esa precarga: el escritorio la conserva y el teléfono pide la cara desde la hoja de estilos. Los umbrales no cambian. Las rutas siguen PENDING.

Nav falló en WebKit porque las pruebas de analítica esperaban `networkidle`, y esa espera no termina dentro de los 60 s. La espera pasa a `__lcpReady`, la misma señal de hidratación que ya usa axe. Las aserciones de los eventos no cambian. Las rutas siguen PENDING.

