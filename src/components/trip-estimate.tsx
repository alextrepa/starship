import { Rocket, Timer, Wallet } from 'lucide-react'
import { formatDistance, formatPrice, formatTravelTime } from '@/lib/calculations'
import type { Destination } from '@/lib/types'

type TripEstimateProps = {
  destination: Destination | null
  priceUsd: number | null
  travelSeconds: number | null
}

const estimateItems = [
  {
    key: 'distance',
    label: 'Distance',
    icon: Rocket,
  },
  {
    key: 'price',
    label: 'Estimated price',
    icon: Wallet,
  },
  {
    key: 'time',
    label: 'Arrival in',
    icon: Timer,
  },
] as const

export function TripEstimate({ destination, priceUsd, travelSeconds }: TripEstimateProps) {
  return (
    <div className="space-y-4">
      <div className="rounded-[1.75rem] bg-slate-950/88 p-5 text-white shadow-bubble">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">Flight computer</p>
        {destination ? (
          <div className="mt-3 space-y-2">
            <h3 className="font-display text-3xl">{destination.name}</h3>
            <p className="max-w-md text-sm text-slate-200">{destination.blurb}</p>
          </div>
        ) : (
          <div className="mt-4 space-y-2">
            <h3 className="font-display text-2xl">Select a destination</h3>
            <p className="text-sm text-slate-300">
              Pick a planet or moon to preview the travel cost and how long your beam-bright ride will take.
            </p>
          </div>
        )}
      </div>

      <div className="grid gap-3">
        {estimateItems.map((item) => {
          const Icon = item.icon
          let value = 'Awaiting route'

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
              className="flex items-center gap-4 rounded-[1.5rem] border border-white/70 bg-white/75 px-4 py-4 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-100 text-cyan-700">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
                <p className="font-display text-xl">{value}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
