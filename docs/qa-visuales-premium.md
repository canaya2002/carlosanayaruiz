# QA — visuales premium, pasada 4 (2026-12-12): CI + WebKit

## El fallo de CI

`nav` fallaba en 8a2f976 en **WebKit**: `home keeps the studio portrait…` —
`naturalWidth` 340, se esperaban ≥ 850.

**Causa.** El retrato iba por `/_next/image` con el `srcset` de `getImageProps`,
que genera candidatos de `deviceSizes` sin tope (… 828w, 1080w, 1200w…) para una
fuente de 851 px que Next no amplía. WebKit en *Desktop Safari* (DPR 2) pide
864 px, elige `1080w`, recibe 851 px y divide por la densidad que declara el
descriptor: 851 ÷ (1080 / 432) = **340**. Con descriptores honestos (probado:
tope en 851w con el archivo original) tampoco pasa — a 2× cualquier candidato
`w` reporta el ancho de la ranura (432), no el del archivo.

**Arreglo** (`app/[locale]/page.tsx`, `HeroStudio`): los dos encuadres van como
el archivo original a densidad 1 — `<source srcset>` para el de hombros bajo
760 px, `<img src>` para el de cuerpo — y la precarga con `href` y su `media`.
El encuadre más ancho pintado son 432 px CSS = 864 a 2×, o sea el archivo
entero; pesan 40 y 30 KB y ya eran inmutables en `next.config.ts`. Medido en
WebKit y Chromium a 390, 1280 y 1440: una sola petición por carga, el encuadre
correcto en cada ancho y `naturalWidth` 851. La prueba no se tocó.

## Lo que destapó correr WebKit de verdad: hidratación rota en la portada

Con WebKit funcionando en local (ver abajo), `/es` lanzaba **React #418**
(texto distinto entre servidor y cliente) y React remontaba el árbol: el botón
de la vitrina quedaba «not attached to the DOM» 5 de 5 veces. La causa era
`<SavingsCalculator>`: `Intl.NumberFormat('es-MX')` agrupa distinto según la
versión de ICU/CLDR del motor — Node pinta «2,080» y el ICU 66 de este WebKit
«2080». Ahora las dos cifras se escriben con un agrupador propio (`$` + comas,
igual para MXN y USD), idéntico en servidor y cliente. Después: 0 errores de
página en 17 rutas en WebKit y la vitrina 6/6 en los dos motores.

En CI no salió porque el WebKit de ubuntu-24.04 trae un ICU más nuevo, pero un
Safari con otro CLDR es exactamente ese caso.

## WebKit en este host

Debian 13 no está soportado por Playwright 1.51: el build de WebKit cae al de
ubuntu20.04. Para correrlo en local se copiaron a la caché de Playwright (fuera
del repo) nueve bibliotecas de Ubuntu 20.04 y `libgudev`, se apartó el
`libwayland` 1.20 incluido, se corrió con `GIO_USE_PROXY_RESOLVER=dummy` y —
porque ese build sube a https también `127.0.0.1` por `upgrade-insecure-requests`
— detrás de un proxy local que quita solo esa directiva. **Sin el proxy, el CSS y
el JS no cargan y una corrida «verde» no vale nada** (la primera lo fue). CI
(ubuntu-24.04) no necesita nada de esto.

## Tabla

| check | result | notes |
|---|---|---|
| Typecheck (`tsc --noEmit`) | pass | |
| Lint (`npm run lint`) | pass | 0 errores, 0 avisos |
| Build (`next build`) | pass | |
| `npm run test:unit` | pass | 3/3 |
| `npm run test:e2e`, chromium | pass | 23/23, sin reintentos |
| `npm run test:e2e`, webkit | pass | 23/23, sin reintentos (local: detrás del proxy, ver arriba) |
| Retrato del héroe en WebKit y Chromium | pass | `naturalWidth` 851 a 390/1280/1440, 1 petición, encuadre correcto |
| Vitrina («showcase window…») | pass | 6/6 WebKit, 10/10 Chromium repetida |
| Errores de página (hidratación) en WebKit | pass | 0 en 17 rutas (antes: #418 en /es) |
| axe color-contrast, 390 y 1280, reduce | pass* | 0 en 147 rutas del sitemap en el código propio. 1 nodo DENTRO del iframe de Cal.com en /en/agenda (UI de terceros, origen cruzado) |
| axe color-contrast, 390 y 1280, con movimiento | pass* | Igual: 0 propios, el mismo nodo del iframe de Cal.com |
| Flujo de /automatizacion-ia | pass | 5 nodos, misma anatomía, ningún conector dentro de una tarjeta a 360 y 1280 (es/en), medido tras asentarse la entrada. El anillo del nodo en curso sobresale 4 px a propósito (`inset: -4px`) y ningún ancestro lo recorta |
| Hoja de alcance en lugar de «RESULTADOS / NO APLICA» | pass | 8/8 páginas de servicio (es/en) con `.scope`; 0 restos del bloque viejo |
| Visual de industria en la primera pantalla móvil | pass | 12/12 páginas a 390×844 |
| «Ex Amazon», «USD 150K*» + nota, «Ejemplo ilustrativo» | pass | Servidos en /es sin cambios |
| «Manuel Solís», «7974», «hotmail» | pass | 0 en app, components, data, messages, lib, content |
| GA4 / CSP / SEO | pass | Sin cambios en esta pasada (`next.config.ts`, `lib/schema.ts`, `lib/gtag.ts` intactos) |
| `npm run check:blog` | pass* / fail (previo) | Igual que en la pasada 3: `check-blog-dates.mjs` busca `app/sitemap.ts` |


# QA — visuales premium, pasada 3 (2026-12-12)

Contra el build de producción (`next build && next start -p 3322`), con
Playwright / Chromium y axe-core local. Rutas: las 114 del sitemap (57 es +
57 en) + 2 artículos del blog + una 404. Anchos de layout: 360, 390, 414, 768,
1024, 1280, 1440, 1920. Los scripts de la sonda no están en el repo: son de una
sola corrida.

## Hallazgos del auditor y qué se hizo

| # | hallazgo | arreglo |
|---|---|---|
| 1 | Flujo de /automatizacion-ia: los dos nodos paralelos con otra anatomía y conectores que entraban en las tarjetas | Todos los nodos usan la misma anatomía (icono a la izquierda). La rama dibuja sus propios conectores en su relleno: bus horizontal entre los centros de carril (25% − gap/4 y 75% + gap/4) y derivaciones que terminan en el canto de cada tarjeta. Contenedor < 26rem: un carril, el tronco baja por el eje de los iconos con una derivación a cada nodo y el rótulo «En paralelo». Verificado a 360 y 1280 |
| 2 | «RESULTADOS 6 / renglones en el alcance» + «NO APLICA» bajo los héroes de servicio | `<ScopeSheet>` (components/sections/scope-sheet.tsx): primera versión `$0 MXN` con sus cuatro condiciones (`PRICES.first`), alcance cerrado con el precio del servicio y los seis entregables reales (`service.includes`), y «no aplica» con la primera frase de cada `notFor` + enlace a `#no-aplica`. Sin cifras nuevas: todo sale de `data/offers.ts` y `data/services.ts`. En las 4 páginas de servicio, es y en |
| 3 | Industrias en móvil: visual bajo el pliegue | `.ledger-industry`: entrada → visual → dolores y CTA en móvil; en escritorio el visual ocupa la columna derecha a lo alto. Medido: el visual empieza en y = 335–397 px a 360×640, 390×844 y 414×896 en las 6 páginas |
| 4 | axe color-contrast: `#6a7381` en `.reveal > p` y `#6f7788` en `.is-live small` | No era el token: eran mezclas por opacidad. `reveal-up` arrancaba en `opacity: 0.72` (#334155 al 72% = #6a7381) y el latido del nodo en curso bajaba el nodo a 0.82 (#5b6578 → #6f7788). Ahora `reveal-up` es solo `transform` y el latido es un anillo aparte. Ningún estado intermedio de un texto baja de 4.5 |
| 5 | /proyectos/independiente: rótulos en columna estrecha | La ficha ya se reparte en dos columnas de tarjetas desde 900 px; el rótulo va ENCIMA del valor. «Ciudad de México» y «Desarrollador de software freelance» en una línea a 1280 |
| 6 | Filas de herramientas fuera de pantalla a 360 | Con movimiento es una cinta intencional: corre, lleva máscara de 7rem en los dos cantos y `aria-label`. Con `prefers-reduced-motion: reduce` deja de ser cinta: parte en renglones, sin la copia del bucle ni las repeticiones de relleno y sin máscara, así que ninguna etiqueta queda cortada |
| 7 | Lighthouse móvil 89–90 | (a) GTM y gtag.js con `lazyOnload` mediante `<GoogleTags>`, mismos ids, mismo `dataLayer` y mismo arranque en línea; `sendGAEvent`/`sendGTMEvent` propios en `lib/gtag.ts` con la misma semántica. Antes salían a los 58 ms con prioridad alta (~320 KB) compitiendo con CSS, fuente e imagen del LCP. (b) `content-visibility: auto` OPT-IN en las secciones claras de la portada y de /casos (ver abajo). Se probó `experimental.inlineCss` y se descartó: bajaba el LCP pero el HTML pasaba a 174 KB gz y el TBT subía a 240–300 ms |

Dos defectos de accesibilidad que salieron al pasar axe con TODOS los impactos
(antes solo se contaban serious/critical): `region` en 114 rutas a 390 (la barra
fija de «Agenda 15 minutos» estaba fuera de todo landmark; ahora es un `<aside>`
etiquetado) y `landmark-unique` en /en (dos secciones «Experience»; la de la
trayectoria ahora es «Track record», en español sigue «Trayectoria»).

⚠ **`content-visibility` y axe.** Aplicado a toda sección, axe no puede resolver
el fondo de un bloque oscuro o de una píldora que todavía no se pinta y reporta
texto blanco sobre #f6f5f2: 22–30 falsos positivos por corrida, distintos en cada
corrida. Por eso la regla es opt-in y excluye todo bloque con tinta, bento,
placa, CTA, chips, `case-meta` o `details`. Si se amplía, re-correr axe dos veces.

## Tabla

| check | result | notes |
|---|---|---|
| Typecheck (`tsc --noEmit`) | pass | |
| Lint (`npm run lint`) | pass | 0 errores, 0 avisos |
| Build (`next build`) | pass | |
| `npm run test:unit` | pass | 3/3 |
| `npm run test:e2e -- --project=chromium` | pass | 23/23 |
| `npm run check:blog` | pass* / fail (previo) | `blog-check.mjs`: 100 artículos sin residuos. `check-blog-dates.mjs` falla igual en HEAD: lee `app/sitemap.ts`, que ya es `app/sitemap.xml/route.ts`. No se tocó en esta pasada |
| Desbordamiento horizontal (8 anchos × 117 rutas) | pass | 0 |
| Texto cortado / fuera de pantalla / solapes / letra por letra | pass | 0 en 8 anchos × 117 rutas |
| Flujo de /automatizacion-ia | pass | Misma anatomía; conectores terminan en el canto; 360 y 1280 capturados |
| Hoja de alcance en servicios (es/en) | pass | 4/4 páginas, precio y entregables de los datos |
| Visual de industria en la primera pantalla | pass | 6/6 a 360×640, 390×844, 414×896 |
| Ficha de /proyectos/[slug] | pass | Rótulo en una línea, valor sin partir a 1280 |
| Cintas a 360 | pass | Con movimiento: máscara en los cantos; con reduce: renglones, nada cortado |
| Enlaces internos (150 únicos) | pass | 0 con estado ≠ 200 |
| Imágenes rotas | pass | 0. `alt=""` solo en el avatar del logo junto al nombre (decorativo) |
| Errores de consola | pass | 0 (la 404 de prueba registra su propio 404, esperado) |
| Violaciones CSP | pass | 0 |
| axe-core, TODOS los impactos, 1280, reduce | pass | 0 en 117 rutas (dos corridas) |
| axe-core, TODOS los impactos, 390, reduce | pass | 0 en 117 rutas (dos corridas) |
| axe-core, TODOS los impactos, 1280 y 390, con movimiento | pass | 0 en 117 rutas |
| prefers-reduced-motion | pass | 0 animaciones largas o infinitas corriendo con `reduce` en 117 rutas |
| Paridad es/en | pass | Hoja de alcance, «En paralelo / In parallel» y rótulos en los dos idiomas |
| GA4 / GTM | pass | `window.gtag` definido; gtm.js y gtag.js cargan tras `load`; `g/collect` del page_view inicial y otro en navegación de cliente; mismos ids |
| CSP / SEO | pass | CSP sin cambios; JSON-LD sin cambios |
| «Ex Amazon», «USD 150K*» + nota, «Ejemplo ilustrativo / Illustrative example» | pass | Sin cambios, servidos |
| «Manuel Solís», «7974», «hotmail» | pass | 0 en app, components, data, messages, lib, content |
| Lighthouse móvil, accesibilidad / buenas prácticas / SEO | pass | 100 / 100 / 100 en las tres rutas |
| Lighthouse móvil, rendimiento ≥ 95 | parcial | Mediana /es 94, casos 97, artículo 96. 3 corridas: /es 95·94·94, /es/casos/plataformas 97·97·95, artículo 96·90·97. CLS 0, TBT 160–190 ms. Antes: 89–91. El LCP simulado es bimodal (≈2.0 s o ≈3.2 s) según si las peticiones de JS arrancan antes del LCP observado (≈250–330 ms); no depende del código de la página |
| `npm run palette:check` | fail (previo) | Sin cambios respecto a la pasada 2 |
