import { IndustriesPage, industriesMetadata } from '@/components/sections/catalog-pages'

export function generateMetadata(props: { params: Promise<{ locale: string }> }) {
  return industriesMetadata(props.params)
}

export default function Page(props: { params: Promise<{ locale: string }> }) {
  return <IndustriesPage params={props.params} />
}
