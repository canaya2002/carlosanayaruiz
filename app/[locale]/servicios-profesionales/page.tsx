import { IndustryView, industryMetadata } from '@/components/sections/catalog-pages'

export function generateMetadata(props: { params: Promise<{ locale: string }> }) {
  return industryMetadata(props.params, 'servicios-profesionales')
}

export default function Page(props: { params: Promise<{ locale: string }> }) {
  return <IndustryView params={props.params} id="servicios-profesionales" />
}
