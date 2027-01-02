import { IndustryView, industryMetadata } from '@/components/sections/catalog-pages'

export function generateMetadata(props: { params: Promise<{ locale: string }> }) {
  return industryMetadata(props.params, 'despachos-contables')
}

export default function Page(props: { params: Promise<{ locale: string }> }) {
  // El diagrama de estados vive en IndustryView.
  return <IndustryView params={props.params} id="despachos-contables" />
}
