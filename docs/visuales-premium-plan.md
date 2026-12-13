# Visuales premium por página — plan comprimido

> El dueño dijo «hazlo ya»: el GATE de CLAUDE.md se cumple entregando el plan
> comprimido y pasando directo a BUILD. Las decisiones que normalmente se
> preguntarían están tomadas y escritas aquí.

## Diagnóstico (medido en capturas, 1440 y 390)

- `<HeroStage>` (placas de cristal moradas `hero-glass-stack.jpg` + la ventana
  oscura `<ProductUi>` con «DEMO» y la píldora «PROYECTO DEMO») se repetía en
  **19 héroes**: servicios, industrias (×7), precios, aliados, blog, contacto,
  agenda, proyectos, sobre‑mi, cv, certificaciones, premios, libros,
  revisión de ficha. El mismo objeto en todas partes = plantilla.
- La ventana oscura se rompe en columnas angostas: KPI cortados («abiert»,
  «respu»), «24 h» partido, nombres letra por letra, píldoras encima del texto,
  «Porta» cortado. Causa: un layout de app de escritorio (barra lateral fija de
  ~6rem + 3 KPI) metido en una celda de 18–22rem sin container queries.
- En /sobre-mi, una miniatura cuadrada del retrato flotaba en absoluto encima
  de las placas: ni retrato ni ilustración.
- CLAUDE.md describe «Papel Ahumado» (oscuro); el CSS servido es «Mesa Clara»
  (claro, índigo). **Manda lo servido y el brief**: se respetan los colores,
  el índigo de marca y la tipografía (Inter) que hay hoy.

## Dirección elegida — «Fragmentos de producto»

Dos direcciones consideradas:

- **A · «Fragmentos de producto»** — cada página muestra un recorte nítido del
  software que esa página vende (el tablero en /dashboards, el flujo en
  /automatizacion-ia, el Lighthouse en /seo-tecnico…), con un solo marco común.
  Gana: explica la oferta en 5 s, es el idioma de Linear/Stripe/Vercel y es
  HTML/SVG (0 imágenes, 0 dependencias). Pierde: más superficie de código.
- **B · «Glifos de industria»** — una ilustración vectorial abstracta por tema
  (engranes, camiones, cruz médica). Gana: ligera. Pierde: es decoración, no
  demuestra nada, y es justo el «icono flotando» que la regla cero prohíbe.

**Recomendación y elección: A.** El modelo de negocio del dueño es «te enseño
una primera versión sobre tu proceso»; el visual debe ser esa promesa.

## Token system (solo para los visuales, deriva de «Mesa Clara»)

| Token | Hex | Rol | ~% del visual |
|---|---|---|---|
| `--v-card` | `#ffffff` | superficie de la ventana | 62% |
| `--v-ink` | `#0b1220` | cifras y títulos | 8% |
| `--v-label` | `#5b6578` | rótulos (5.6:1 sobre blanco, AA) | 6% |
| `--v-line` | `#e5e8f0` | reglas y bordes de 1 px | 6% |
| `--v-wash` | `#f4f5fb` | pozos, filas activas, cabecera | 12% |
| `--v-brand` | `#4f46e5` | el índigo de marca: series, foco, el paso activo | 5% |
| `--v-brand-soft` | `#c7cbfb` | serie secundaria | 1% |
| `--v-ok` / `--v-warn` / `--v-bad` | `#0a6b3c` / `#8a5300` / `#b42318` | estados (los verde/rojo ya existentes; ámbar oscurecido a AA) | <1% |

Tipografía: Inter (la única cara del sitio), dentro del visual:
título de ventana `0.8125rem/600/-0.01em`; rótulo `0.6875rem/500/+0.02em`;
fila `0.8125rem/500`; cifra KPI `clamp(1.05rem, 5.2cqi, 1.5rem)/650/-0.02em`
con `tabular-nums`. Todas las cifras en `tabular-nums`. El display de la
página (h1) no cambia; en héroes con visual se acota a
`clamp(2.25rem, 1rem + 3.4vw, 4.25rem)` para que conviva con la columna.

## Layout

Concepto: **el texto manda a la izquierda, el fragmento de producto vive a la
derecha en una columna de 22–34rem; por debajo de 1100 px cae debajo del CTA a
ancho completo (máx 34rem).** Nada se superpone al texto.

```
 ≥1100px                                   <1100px
┌──────────────────────────┬────────────┐  ┌───────────────┐
│ stamp                    │┌──────────┐│  │ stamp         │
│ H1 (≤3 líneas)           ││● ● titulo││  │ H1            │
│ lead                     │├──────────┤│  │ lead          │
│ [CTA] [secundario]       ││ fragmento││  │ [CTA]         │
│                          ││ del tema ││  │┌─────────────┐│
│                          │└──────────┘│  ││ fragmento   ││
│                          │ Ejemplo il.│  │└─────────────┘│
└──────────────────────────┴────────────┘  │ Ejemplo ilus. │
                                           └───────────────┘
```

Alternativa descartada: visual a sangre detrás del titular (estilo Vercel
hero). Se descarta porque en 360 px obliga a superponer texto y visual, que es
justo uno de los defectos reportados.

## Signature

**Un marco de ventana único y discreto** (`.vis`: barra de 2.25rem con tres
puntos, título y un dato de estado) que en cada página enmarca un fragmento
distinto, siempre con un solo pie en gris: «Ejemplo ilustrativo» /
«Illustrative example». Mismo marco, contenido distinto = sistema, no plantilla.

## Mapa página → visual

| Página | Visual |
|---|---|
| inicio (héroe) | retrato intacto + tarjeta flotante «portal» clara (sustituye la ventana oscura) |
| inicio (historia con scroll) | cruza portal → flujo → tablero → Lighthouse según el paso (sin placas de cristal) |
| inicio (showcase) | los mismos cuatro fragmentos, por botón |
| /dashboards | `kpi` — 3 KPI con delta, área de 12 meses con punto marcado, reparto por canal |
| /automatizacion-ia | `pipeline` — nodos con conectores y un pulso que recorre el flujo |
| /desarrollo-web | `vitals` — LCP/INP/CLS sobre su regla bueno/mejorable/malo + tira de carga |
| /seo-tecnico | `lighthouse` — 4 anillos de puntuación + cobertura de indexación |
| /servicios | `modules` — 2×2 de miniaturas: portal, tablero, flujo, SEO |
| /precios | `quote` — una cotización de alcance cerrado (precios reales de `data/offers`) |
| /industrias | `industries` — 6 giros, cada uno con su glifo y su sistema |
| /construccion | `site` — Gantt de obra con avance, línea «hoy» y estimaciones |
| /distribuidores | `orders` — inventario por SKU con punto de reorden + pedidos del día |
| /logistica | `shipments` — ruta esquemática con unidad en tránsito + guías |
| /manufactura | `line` — línea de 4 estaciones, OEE y merma por turno |
| /salud | `agenda` — agenda del día con citas y recordatorios |
| /servicios-profesionales | `matters` — tablero de expedientes por etapa + horas |
| /aliados | `whitelabel` — tu marca al frente, la parte técnica detrás |
| /casos/plataformas | `portal` |
| /casos/automatizacion | `pipeline` (variante: facturas por correo → ERP) |
| /casos/ia-aplicada | `chat` — asistente con fuentes y revisión humana |
| /casos/integraciones | `systems` — ERP, CRM, e‑commerce y banco alrededor de una API |
| /casos/cloud | `systems` (variante cloud: API, cola, base, monitoreo) |
| /casos/analitica | `kpi` (variante operación) |
| /proyectos | `portal` (variante pedidos) |
| /agenda | `calendar` — selector de horario de 15 min |
| /contacto | `inbox` — el mensaje que llega y su respuesta |
| /revision-ficha-google | `listing` — ficha de negocio genérica + checklist |
| /sobre-mi | **solo la foto**, a tamaño de retrato y en flujo (se quita la miniatura flotante) |
| /blog, /blog/[slug] | **sin visual**: cabecera editorial limpia |
| /cv, /certificaciones, /premios, /libros, 404 | sin visual: son documentos; su margen ya tiene datos reales |

Las placas de cristal (`hero-glass-stack.jpg`) quedan en **cero** usos.

## Motion score

1. **Carga (una vez):** la ventana entra `opacity 0→1, translateY 12px→0` en
   480 ms; sus filas en cascada de 60 ms (máx. 6 pasos). Solo `transform` y
   `opacity`.
2. **Un bucle por visual, y solo uno**, ligado al tema: el pulso que recorre
   el flujo (2.4 s), los puntos de «escribiendo» del asistente (1.2 s), la
   unidad avanzando por la ruta (9 s), el anillo/la línea dibujándose una vez.
3. Todo dentro de `@media (prefers-reduced-motion: no-preference)`. Sin esa
   preferencia el visual queda en su estado final.

## Calidad

- Container queries (`container-type: inline-size`) en cada visual: lo
  opcional se apaga por debajo de 22rem; nada usa `nowrap` sin que el ancho
  esté medido; ninguna celda con texto baja de su contenido mínimo.
- Server components (0 KB de JS propio). `aria-hidden` en la ventana; el pie
  visible «Ejemplo ilustrativo» es el único texto que se anuncia.
- Cifras genéricas, sin nombres de cliente ni logotipos.

## Auto‑crítica

«¿Habría producido esto para otro brief?» — el marco común sí; el contenido
no: cada fragmento sale del servicio o del giro de esa página y de la promesa
del dueño (la primera versión sobre tu proceso). Lo que cambié tras releerlo:
quité una tercera fila de KPIs genéricos que iba en cada visual (repetía el
patrón «número grande + label» de la regla cero) y dejé KPIs solo donde el
tema ES un tablero (/dashboards, /casos/analitica).
