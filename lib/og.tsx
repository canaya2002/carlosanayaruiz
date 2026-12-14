import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { PALETTE_HEX, SITE_CONFIG } from '@/lib/constants'
import { Locale } from '@/data/types'

/**
 * Generador de tarjetas Open Graph.
 *
 * Cada `opengraph-image.tsx` delega aquí, así el tamaño declarado y los
 * píxeles producidos no pueden discrepar — los archivos estáticos anteriores
 * eran cuadrados de 1000×1000 declarados como 1200×630, y por eso las
 * previsualizaciones de enlaces salían mal en todas partes.
 *
 * Las fuentes están versionadas en assets/fonts en lugar de descargarse de
 * Google en tiempo de build: un fallo de red durante `next build` reventaría
 * el deploy o caería silenciosamente a otra tipografía.
 */
export const OG_SIZE = { width: 1200, height: 630 } as const
export const OG_CONTENT_TYPE = 'image/png'

const FONT_DIR = path.join(process.cwd(), 'assets', 'fonts')

/**
 * Satori no puede leer fuentes variables — busca una instancia estática de
 * peso y lanza excepción — así que estos son cortes estáticos, no las
 * variables que carga el sitio vía next/font.
 */
async function readFonts() {
  const [display, sans, sansSemibold] = await Promise.all([
    readFile(path.join(FONT_DIR, 'Sora-Bold.woff')),
    readFile(path.join(FONT_DIR, 'Jakarta-Regular.woff')),
    readFile(path.join(FONT_DIR, 'Jakarta-SemiBold.woff')),
  ])
  return { display, sans, sansSemibold }
}

let fontCache: Awaited<ReturnType<typeof readFonts>> | null = null

async function loadFonts() {
  if (!fontCache) fontCache = await readFonts()
  return fontCache
}

/**
 * Satori no soporta variables CSS, así que la tarjeta necesita colores
 * literales. Vienen de PALETTE_HEX en lugar de retecleados aquí: este bloque
 * antes tenía su propio hex convertido a mano y ya había derivado un valor
 * visible respecto a los tokens reales, con lo cual toda vista previa social
 * salía fuera de marca.
 */
const C = PALETTE_HEX.light

/**
 * Cristal simulado.
 *
 * Satori no implementa `backdrop-filter`, así que no hay forma de desenfocar
 * lo que queda detrás de un panel. Lo que sí se puede hacer es la otra mitad
 * del efecto: un blanco translúcido con un borde blanco más claro encima del
 * gradiente. Es exactamente lo que hace `.glass` en app/globals.css, y estos
 * dos valores son sus tokens --glass-bg y --glass-border escritos a la mano
 * porque Satori tampoco resuelve `var()`.
 *
 * Medido en el CSS: tinta sobre un panel blanco al 62% encima del azul del
 * gradiente da 9.6:1. Texto BLANCO sobre ese mismo panel da 1.68:1 — así que
 * lo que se apoye aquí va en `C.ink`, nunca en blanco.
 */
const GLASS = {
  bg: 'rgba(255, 255, 255, 0.62)',
  border: 'rgba(255, 255, 255, 0.72)',
} as const

export interface OgCardProps {
  /** Titular. Se reduce por pasos si es largo para no desbordar. */
  title: string
  /** Etiqueta pequeña sobre el titular. */
  eyebrow?: string
  /** Una línea de apoyo debajo del titular. */
  subtitle?: string
  /** Chips de credenciales al pie. Máximo 3 caben legibles. */
  facts?: string[]
  locale: Locale
  /** Retrato de estudio, data URL. Solo la portada lo manda. */
  portraitSrc?: string
}

/**
 * La firma, no un avatar: «Carlos Anaya Ruiz — consultora de software».
 * Antes iba la foto en un círculo junto al nombre, que es la gramática de un
 * perfil de freelancer. Una consultora firma con su nombre y su descriptor.
 */
function firmDescriptor(locale: Locale) {
  return locale === 'en' ? 'Software consultancy' : 'Consultora de software'
}

export async function renderOgCard({
  title,
  eyebrow,
  subtitle,
  facts = [],
  locale,
  portraitSrc,
}: OgCardProps) {
  const fonts = await loadFonts()

  const titleSize = portraitSrc
    ? title.length > 60
      ? 46
      : 54
    : title.length > 78
      ? 58
      : title.length > 52
        ? 68
        : 80

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'row',
          background: C.ground,
          fontFamily: 'Jakarta',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Blobs del gradiente. Radiales con stops suaves en lugar de un
            filtro de desenfoque: Satori no rasteriza `filter: blur()`. */}
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            top: -260,
            right: -180,
            width: 760,
            height: 760,
            borderRadius: 760,
            background: `radial-gradient(circle at 50% 50%, ${C.sky}33 0%, ${C.cyan}1f 42%, ${C.ground}00 70%)`,
          }}
        />
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            bottom: -320,
            left: -200,
            width: 700,
            height: 700,
            borderRadius: 700,
            background: `radial-gradient(circle at 50% 50%, ${C.brand}2b 0%, ${C.brand}14 45%, ${C.ground}00 72%)`,
          }}
        />

        {/* Barra superior. Aquí sí va el gradiente vivo (espejo de --grad):
            son doce píxeles decorativos y no lleva texto encima. */}
        <div
          style={{
            display: 'flex',
            height: 12,
            backgroundImage: `linear-gradient(90deg, ${C.brand} 0%, ${C.sky} 52%, ${C.cyan} 100%)`,
          }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            padding: portraitSrc ? '48px 40px 44px 64px' : '56px 72px 52px',
            justifyContent: 'space-between',
          }}
        >
          {/* Identidad */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div
              style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}
            >
              <div
                style={{
                  display: 'flex',
                  fontFamily: 'Sora',
                  fontSize: 29,
                  fontWeight: 700,
                  color: C.ink,
                  letterSpacing: '-0.02em',
                }}
              >
                Carlos Anaya Ruiz
              </div>
              <div
                style={{
                  display: 'flex',
                  fontSize: 19,
                  color: C.inkMuted,
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase',
                }}
              >
                {firmDescriptor(locale)}
              </div>
            </div>
            {/* Con retrato la columna no da para la firma y el dominio: la
                firma gana. */}
            {portraitSrc ? null : (
              <div
                style={{ display: 'flex', fontSize: 19, color: C.inkMuted }}
              >
                {SITE_CONFIG.displayHost}
              </div>
            )}
          </div>

          {/* Titular */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {eyebrow && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 11,
                  marginBottom: 22,
                  alignSelf: 'flex-start',
                  padding: '9px 18px 9px 14px',
                  borderRadius: 999,
                  background: C.brandWash,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    width: 9,
                    height: 9,
                    borderRadius: 9,
                    backgroundImage: `linear-gradient(135deg, ${C.brand}, ${C.cyan})`,
                  }}
                />
                <div
                  style={{
                    display: 'flex',
                    fontSize: 18,
                    fontWeight: 600,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: C.brandStrong,
                  }}
                >
                  {eyebrow}
                </div>
              </div>
            )}

            <div
              style={{
                display: 'flex',
                fontFamily: 'Sora',
                fontWeight: 700,
                fontSize: titleSize,
                lineHeight: 1.05,
                letterSpacing: '-0.035em',
                color: C.ink,
                maxWidth: portraitSrc ? 640 : 980,
              }}
            >
              {title}
            </div>

            {subtitle && (
              <div
                style={{
                  display: 'flex',
                  marginTop: 22,
                  fontSize: 25,
                  lineHeight: 1.42,
                  color: C.inkMuted,
                  maxWidth: 860,
                }}
              >
                {subtitle}
              </div>
            )}
          </div>

          {/* Credenciales. Son los chips que caen encima del blob inferior
              izquierdo, así que van de cristal: blanco translúcido con borde
              blanco, la traducción de .glass a lo que Satori sí sabe pintar.
              El texto es tinta, nunca blanco. */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: portraitSrc ? 8 : 12,
              flexWrap: portraitSrc ? 'nowrap' : 'wrap',
            }}
          >
            {facts.slice(0, 3).map((fact) => (
              <div
                key={fact}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: portraitSrc ? '8px 12px' : '11px 21px',
                  borderRadius: 999,
                  background: GLASS.bg,
                  border: `1px solid ${GLASS.border}`,
                  fontSize: portraitSrc ? 16 : 21,
                  fontWeight: 600,
                  color: C.ink,
                  whiteSpace: 'nowrap',
                }}
              >
                {fact}
              </div>
            ))}
            {portraitSrc ? null : (
              <div
                style={{
                  display: 'flex',
                  marginLeft: 'auto',
                  fontSize: 19,
                  color: C.inkMuted,
                }}
              >
                {locale === 'en' ? 'Remote · Any country' : 'En línea · Cualquier país'}
              </div>
            )}
          </div>
        </div>
        {portraitSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={portraitSrc}
            alt=""
            width={460}
            height={630}
            style={{
              width: 460,
              height: 630,
              objectFit: 'cover',
              objectPosition: 'center 18%',
            }}
          />
        ) : null}
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Jakarta', data: fonts.sans, style: 'normal', weight: 400 },
        {
          name: 'Jakarta',
          data: fonts.sansSemibold,
          style: 'normal',
          weight: 600,
        },
        { name: 'Sora', data: fonts.display, style: 'normal', weight: 700 },
      ],
    }
  )
}
