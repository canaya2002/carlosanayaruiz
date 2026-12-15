import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { hasLocale } from 'next-intl'
import { notFound } from 'next/navigation'
import { routing } from '@/i18n/routing'
import { OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

/**
 * Tarjeta OG de /enlaces (spec 2.1): fondo papel, retrato en óvalo, nombre y
 * «Consultora de software». Sin cifras ni UI de ejemplo. El retrato es el
 * del abrigo (el de la portada) en PNG con alfa: Satori no lee WebP/AVIF.
 */
type Params = { params: Promise<{ locale: string }> }

export async function generateImageMetadata({ params }: Params) {
  const { locale } = await params
  return [
    {
      id: 'card',
      size: OG_SIZE,
      contentType: OG_CONTENT_TYPE,
      alt:
        locale === 'en'
          ? 'Carlos Anaya Ruiz — software consultancy. Links'
          : 'Carlos Anaya Ruiz — consultora de software. Enlaces',
    },
  ]
}

export default async function Image({ params }: Params) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  const en = locale === 'en'
  const root = process.cwd()
  const [portrait, display, sans] = await Promise.all([
    readFile(path.join(root, 'assets/portraits/carlos-anaya-ruiz-abrigo-sin-fondo-480.png')),
    readFile(path.join(root, 'assets/fonts/Sora-Bold.woff')),
    readFile(path.join(root, 'assets/fonts/Jakarta-SemiBold.woff')),
  ])
  const src = `data:image/png;base64,${portrait.toString('base64')}`

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          background: '#F4F1EB',
          backgroundImage:
            'radial-gradient(circle at 78% 50%, rgba(79,70,229,0.18) 0%, rgba(124,58,237,0.06) 32%, rgba(244,241,235,0) 55%)',
          padding: '0 80px',
          fontFamily: 'Jakarta',
          color: '#141414',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, paddingRight: 40 }}>
          <div
            style={{
              display: 'flex',
              fontSize: 22,
              letterSpacing: 5,
              textTransform: 'uppercase',
              color: '#57534E',
            }}
          >
            {en ? 'Software consultancy' : 'Consultora de software'}
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 22,
              fontFamily: 'Sora',
              fontSize: 82,
              lineHeight: 1.02,
              letterSpacing: -3,
            }}
          >
            Carlos Anaya Ruiz
          </div>
          <div
            style={{
              display: 'flex',
              marginTop: 26,
              fontSize: 30,
              backgroundImage: 'linear-gradient(100deg, #2340B5, #7C3AED)',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            {en ? 'First version at no cost' : 'Primera versión sin costo'}
          </div>
          <div style={{ display: 'flex', marginTop: 40, fontSize: 22, color: '#57534E' }}>
            PMP · Scrum Master · carlosanayaruiz.com
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            position: 'relative',
            width: 360,
            height: 450,
            borderRadius: '50%',
            overflow: 'hidden',
            backgroundImage: 'linear-gradient(160deg, #3B82F6 0%, #4F46E5 48%, #A78BFA 100%)',
          }}
        >
          <img
            src={src}
            alt=""
            width={360}
            height={450}
            style={{ position: 'absolute', left: 0, top: 34, width: 360, height: 450 }}
          />
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Sora', data: display, style: 'normal', weight: 700 },
        { name: 'Jakarta', data: sans, style: 'normal', weight: 600 },
      ],
    }
  )
}
