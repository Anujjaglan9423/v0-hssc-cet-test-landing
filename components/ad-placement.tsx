import AdSenseUnit from "@/components/adsense-unit"
import { isProductionAdEnvironment } from "@/lib/ad-policy"

export default function AdPlacement({
  slot,
  className = "",
}: {
  slot?: string
  className?: string
}) {
  if (!isProductionAdEnvironment() || !/^\d+$/.test(slot ?? process.env.NEXT_PUBLIC_ADSENSE_AD_SLOT ?? "")) return null
  return (
    <div className={className}>
      <AdSenseUnit slot={slot} enabled />
    </div>
  )
}
