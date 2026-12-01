import { PricingPage, pricingPageMetadata } from "@/components/pricing-page"

export const metadata = pricingPageMetadata("en")

export default function Page() {
  return <PricingPage locale="en" />
}
