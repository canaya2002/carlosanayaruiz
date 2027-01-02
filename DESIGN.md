# DESIGN — Sistema maestro

Consultora de software en Ciudad de México. La página se lee como una sala de consejo: marino de tinta, papel de lectura y una sola fotografía real. Nada de rejilla bento, nada de azul de plantilla, nada de rostro generado.

Dos direcciones se compararon. **Expediente** dejaba todo en papel y filetes: sobrio, pero el héroe no tenía dónde apoyar el retrato. **Sala de consejo** pone el marino en el cromo y en el héroe, y el papel en la lectura larga. Gana la sala: la foto real necesita un fondo que no compita con ella, y el cuerpo largo se lee mejor sobre papel.

## Color

| Token | Hex | Superficie | Rol |
|---|---|---|---|
| `--navy` | `#0C2340` | 34% | Cromo, héroe, cierre |
| `--navy-deep` | `#08192C` | 8% | Banda secundaria sobre marino |
| `--paper` | `#EFEAE1` | 42% | Lectura, formularios, casos |
| `--paper-raised` | `#F7F4EE` | 10% | Superficie sobre papel |
| `--ink` | `#122033` | — | Tinta sobre papel |
| `--ink-soft` | `#3E4C5E` | — | Texto secundario sobre papel, AA |
| `--on-navy` | `#F4F0E6` | — | Tinta sobre marino |
| `--on-navy-soft` | `#C9C2B4` | — | Texto secundario sobre marino, AA |
| `--brass` | `#A6844A` | 1% | Filete y foco. Nunca un relleno de botón |
| `--rule` | `#D5CFC3` | — | Regla de 1 px sobre papel |

El acento no es un azul. El botón primario es papel sobre marino, o marino sobre papel. El latón solo dibuja la regla y el foco.

Contraste mínimo: 4.5:1 en texto, 3:1 en el borde de un control.

## Tipografía

Tres roles. Ratio display/utility ≥ 4.

| Rol | Cara | Uso |
|---|---|---|
| Display | Bricolage Grotesque | h1–h3, marca |
| Cuerpo | Instrument Sans | párrafos, nav, botones |
| Dato | JetBrains Mono | cifras, etiquetas, `tabular-nums` |
| Voz | Instrument Serif itálica | solo la frase-promesa |

Escala:

- Masthead: `clamp(2.6rem, 1.25rem + 5.2vw, 5.4rem)`, peso 560, tracking `-0.035em`, line-height 0.96
- Título de sección: `clamp(1.7rem, 1.15rem + 1.8vw, 2.75rem)`, tracking `-0.03em`
- Cuerpo: `clamp(1rem, 0.96rem + 0.2vw, 1.125rem)`, line-height 1.55
- Dato: `0.75rem`, tracking `0.08em`

Las caras en producción siguen siendo las que ya pintan el primer texto a tiempo. Bricolage, Instrument Sans y JetBrains quedan declaradas en el sistema; no se cambian en el camino del LCP mientras esa sustitución empuje el LCP móvil por encima de 2.5 s. Medido: con esas caras el LCP móvil de `/es` pasó de 2.4 s a 3.5 s.

## Espacio y rejilla

- Unidad: 4 px. Escala 4, 8, 12, 16, 24, 32, 48, 72, 96.
- Margen de hoja: `clamp(1.25rem, 4vw, 3.5rem)`.
- Medida de lectura: 62ch.
- Rejilla del héroe desde 64rem: texto `minmax(0, 1.15fr)` y retrato `minmax(16rem, 0.85fr)`.
- Por debajo de 64rem el retrato baja y no tapa el titular. Hueco mínimo entre h1 y lead: 8 px.

## Radios

0 en bandas y reglas. 2 px en controles. Ninguna tarjeta con sombra y radio grande.

## Motion

GSAP y Lenis no entran en el camino crítico del LCP.

- Lenis solo en escritorio, solo si `prefers-reduced-motion: no-preference`, y cargado después del primer pintado. En `/herramientas` no se monta.
- GSAP solo anima `transform` y `opacity`. Prohibido animar `width`, `top`, `height` o `filter` en bucle.
- `prefers-reduced-motion: reduce` apaga Lenis, ScrollTrigger y cualquier cuenta. El estado final queda visible.
- El héroe no retrasa el `<h1>`: es el candidato a LCP.

## Inventario

| Pieza | Dónde | Regla |
|---|---|---|
| Cromo | header, nav, pie | Marino, una regla de latón, sin cristal |
| Héroe | `/es`, `/en` | Titular, oferta, retrato real de Carlos |
| Cifras | héroe | Solo 40, 25, USD 150K, >25,000. Texto final en el HTML |
| Tablero | portada | Las fichas del caos se ordenan. Un solo gesto |
| Equipo | portada | Carlos, CEO y fundador, y los tres directores |
| CTA | agenda | Cal.com `diagnostico-proyecto`. Eventos de analítica intactos |
| Pie | todas | Privacidad, términos, WhatsApp del negocio |

## Fotografía

Solo archivos reales de `public/carlos-anaya-ruiz-*` y los retratos de los directores que ya están en el repo. Ningún rostro generado.
