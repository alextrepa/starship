import { DollarSign, Rocket, Timer } from 'lucide-react'
import { formatDistance, formatPrice, formatTravelTime } from '@/lib/calculations'
import type { Destination } from '@/lib/types'

type TripEstimateProps = {
  destination: Destination | null
  priceUsd: number | null
  travelSeconds: number | null
}

const estimateItems = [
  { key: 'distance', label: 'Distance', icon: Rocket, color: 'cyan' },
  { key: 'price', label: 'Est. Price', icon: DollarSign, color: 'orange' },
  { key: 'time', label: 'Arrival In', icon: Timer, color: 'purple' },
] as const

const colorMap = {
  cyan: { text: 'text-neon-cyan', bg: 'bg-neon-cyan/10', border: 'border-neon-cyan/20' },
  orange: { text: 'text-neon-orange', bg: 'bg-neon-orange/10', border: 'border-neon-orange/20' },
  purple: { text: 'text-neon-purple', bg: 'bg-neon-purple/10', border: 'border-neon-purple/20' },
}

export function TripEstimate({ destination, priceUsd, travelSeconds }: TripEstimateProps) {
  return (
    <div className="space-y-4">
      {/* Destination display */}
      {destination ? (
        <div className="rounded-2xl border border-neon-purple/10 bg-neon-purple/[0.03] p-5">
          <div className="space-y-2">
            <h3 className="glow-purple font-display text-2xl font-bold uppercase tracking-wider text-neon-purple">
              {destination.name}
            </h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{destination.blurb}</p>
          </div>
        </div>
      ) : (
        <div className="px-1 py-2">
          <div className="space-y-2">
            <h3 className="font-display text-lg font-semibold uppercase tracking-wider text-muted-foreground">
              Awaiting Coordinates
            </h3>
            <p className="text-sm text-muted-foreground/60">
              Select a destination to compute your route.
            </p>
          </div>
        </div>
      )}

      {/* Estimate readouts */}
      <div className="grid gap-3">
        {estimateItems.map((item) => {
          const Icon = item.icon
          const c = colorMap[item.color]
          let value = '---'

          if (destination && item.key === 'distance') {
            value = `${formatDistance(destination.distanceKm)} km`
          }
          if (priceUsd !== null && item.key === 'price') {
            value = formatPrice(priceUsd)
          }
          if (travelSeconds !== null && item.key === 'time') {
            value = formatTravelTime(travelSeconds)
          }

          return (
            <div
              key={item.key}
              className={`flex items-center gap-4 rounded-xl border ${c.border} ${c.bg} px-4 py-3`}
            >
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${c.bg} ${c.text}`}>
                <Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <p className={`font-display text-[10px] font-medium uppercase tracking-[0.2em] ${c.text}`}>
                  {item.label}
                </p>
                <p className="font-display text-lg font-semibold tracking-wide text-foreground">{value}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
