import { PricingPage, pricingMetadata } from '@/components/sections/catalog-pages'

export function generateMetadata(props: { params: Promise<{ locale: string }> }) {
  return pricingMetadata(props.params)
}

export default function Page(props: { params: Promise<{ locale: string }> }) {
  return <PricingPage params={props.params} />
}
