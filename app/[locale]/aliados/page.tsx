import { PartnersPage, partnersMetadata } from '@/components/sections/catalog-pages'

export function generateMetadata(props: { params: Promise<{ locale: string }> }) {
  return partnersMetadata(props.params)
}

export default function Page(props: { params: Promise<{ locale: string }> }) {
  return <PartnersPage params={props.params} />
}
