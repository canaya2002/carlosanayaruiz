import { GlassHero } from '@/components/home/glass-hero'
import { ProductUi, type UiKind } from '@/components/visuals/product-ui'
import { FlowArt, GlassPlate } from '@/components/visuals/renders'

type Kind = 'seo' | 'portal' | 'flow' | 'board' | 'services' | 'projects' | 'about' | 'contact' | 'resources'

const PLATE: Record<Kind, 'glass' | 'mirror' | 'flow'> = {
  flow: 'flow',
  board: 'mirror',
  seo: 'mirror',
  resources: 'mirror',
  portal: 'glass',
  services: 'glass',
  projects: 'glass',
  about: 'glass',
  contact: 'glass',
}

const UI: Record<Kind, UiKind> = {
  seo: 'seo',
  portal: 'portal',
  flow: 'flow',
  board: 'board',
  services: 'portal',
  projects: 'portal',
  about: 'portal',
  contact: 'portal',
  resources: 'portal',
}

/** The home composition, sized for an inner-page hero. */
export function HeroStage({
  kind,
  en,
}: {
  kind: Kind
  en: boolean
  covers?: string[]
}) {
  const plate = PLATE[kind]
  return (
    <div className="wow-stage" data-plate={plate}>
      <GlassHero>
        <div className="glass-shift">
          <div className="glass-float">
            {plate === 'flow' ? (
              <FlowArt sizes="(max-width: 800px) 300px, 640px" />
            ) : (
              <GlassPlate
                mirror={plate === 'mirror'}
                sizes="(max-width: 800px) 300px, 640px"
              />
            )}
          </div>
        </div>
        <div className="ui-shift">
          <div className="ui-float">
            <aside className="portal-mock hero-window" aria-hidden="true">
              <ProductUi kind={UI[kind]} en={en} />
            </aside>
          </div>
        </div>
      </GlassHero>
    </div>
  )
}
