# DESIGN — V6

Síntesis para la consultora: escena ejecutiva, autoridad sobria, fotografía real de Carlos y de los directores. Sin rejillas bento, sin degradados morados, sin #000.

## Color

| Token | Hex | Superficie | Rol |
|---|---|---|---|
| `--v6-night` | `#0E1116` | 28% | Héroe, showreel, CTA de cierre |
| `--v6-night-2` | `#151A22` | 12% | Banda oscura secundaria |
| `--v6-ink-night` | `#F4F6FA` | — | Tinta sobre noche |
| `--v6-accent-night` | `#60A5FA` | 2% | Acento solo en bandas oscuras |
| `--v6-paper` | `#FAF9F7` | 40% | Precios, tablas, casos, blog, formularios |
| `--v6-white` | `#FFFFFF` | 14% | Superficie clara |
| `--v6-ink` | `#0D0D0D` | — | Tinta editorial |
| `--v6-muted` | `#4B5563` | — | Texto secundario |
| `--v6-accent` | `#1D4ED8` | 2% | Acento editorial |

Esquinas 0–2 px. Filete de 1 px. `color-scheme` explícito por banda.

## Tipografía

- Display: Plus Jakarta Sans, tracking `-0.03em`, `clamp(2.4rem, 1.4rem + 4vw, 4.8rem)`, peso 650.
- Cuerpo: Instrument Sans, `clamp(1rem, 0.95rem + 0.3vw, 1.125rem)`, peso 400–500.
- Datos y MXN: JetBrains Mono, `tabular-nums`, `0.8125rem`.
- Ratio display/utility ≥ 4.

## Layout

Dos tesis: «Escena ejecutiva» (bandas oscuras y claras, un signature por viewport) frente a «Expediente» (solo papel y filetes). Gana la escena: el héroe necesita contraste y la foto real, y el resto del sitio ya tiene ritmo de bandas.

```
[ cinta: Enero 2027 · 3 cupos ]
[ h1 Del caos operativo al sistema     foto ]
[ fichas arrastrables → arquitectura        ]
[ casos Reto → Enfoque → Resultado          ]
[ directores                                ]
```

## Signature

Un solo gesto por viewport: en la portada, las cuatro fichas del caos operativo que se ordenan en un sistema.

## Motion

Lenis + GSAP solo en escritorio y fuera de `/herramientas`. `prefers-reduced-motion` apaga el arrastre y deja el estado ordenado. Nada de animar `width`, `top` o `filter` en bucle.
