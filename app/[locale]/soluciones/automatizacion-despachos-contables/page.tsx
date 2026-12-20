import { CroLandingView, croLandingMetadata } from '@/components/sections/cro-landing'

export function generateMetadata(props: { params: Promise<{ locale: string }> }) {
  return croLandingMetadata(props.params, 'despachos')
}

export default function Page(props: { params: Promise<{ locale: string }> }) {
  return <CroLandingView params={props.params} id="despachos" />
}
