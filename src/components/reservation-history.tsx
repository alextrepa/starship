import { useState } from 'react'
import { CalendarDays, Play, Users } from 'lucide-react'
import { SolarSystemVisualizer } from '@/components/solar-system-visualizer'
import { Button } from '@/components/ui/button'
import { getDestinationById } from '@/lib/destinations'
import { formatPrice, formatTravelTime } from '@/lib/calculations'
import type { ConfirmedReservation } from '@/lib/types'

type ReservationHistoryProps = {
  reservations: ConfirmedReservation[]
}

export function ReservationHistory({ reservations }: ReservationHistoryProps) {
  const [visualizedReservation, setVisualizedReservation] = useState<ConfirmedReservation | null>(null)
  const visualizedDestination = visualizedReservation ? getDestinationById(visualizedReservation.destinationId) : null

  return (
    <>
      <div className="space-y-3">
        {reservations.length === 0 ? (
          <div className="rounded-[1.5rem] border border-dashed border-cyan-200 bg-white/60 px-4 py-5 text-sm text-slate-600">
            No confirmed reservations yet. Your next playful interplanetary booking will appear here.
          </div>
        ) : (
          reservations.map((reservation) => {
            const destination = getDestinationById(reservation.destinationId)
            if (!destination) {
              return null
            }

            return (
              <div
                key={reservation.id}
                className="rounded-[1.5rem] border border-white/70 bg-white/80 px-4 py-4 shadow-sm transition hover:-translate-y-0.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-display text-xl">{reservation.passengerName}</p>
                    <p className="text-sm text-slate-600">
                      {destination.name} · {formatPrice(reservation.priceUsd)} ·{' '}
                      {formatTravelTime(reservation.travelSeconds)}
                    </p>
                  </div>
                  <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-700">
                    {destination.kind}
                  </span>
                </div>
                <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-500">
                  <span className="inline-flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    {reservation.passengerCount} passenger{reservation.passengerCount > 1 ? 's' : ''}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays className="h-4 w-4" />
                    Departs {reservation.departureDate}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto px-0 py-0 text-sm font-semibold text-cyan-700 hover:bg-transparent hover:text-cyan-500"
                    onClick={() => setVisualizedReservation(reservation)}
                    data-testid={`visualize-travel-${reservation.id}`}
                  >
                    <Play className="mr-1.5 h-3.5 w-3.5 fill-current" />
                    visualize the travel
                  </Button>
                </div>
              </div>
            )
          })
        )}
      </div>

      {visualizedReservation && visualizedDestination ? (
        <SolarSystemVisualizer
          destination={visualizedDestination}
          passengerName={visualizedReservation.passengerName}
          onClose={() => setVisualizedReservation(null)}
        />
      ) : null}
    </>
  )
}
