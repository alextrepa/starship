import { CalendarDays, Play, Users } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getDestinationById } from '@/lib/destinations'
import { formatPrice } from '@/lib/calculations'
import type { ConfirmedReservation } from '@/lib/types'

type ReservationHistoryProps = {
  reservations: ConfirmedReservation[]
  onVisualizeTravel: (reservation: ConfirmedReservation) => void
}

export function ReservationHistory({ reservations, onVisualizeTravel }: ReservationHistoryProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {reservations.length === 0 ? (
        <div className="col-span-full rounded-xl border border-dashed border-white/[0.08] bg-white/[0.02] px-5 py-6 text-center text-sm text-muted-foreground">
          No confirmed reservations yet. Your next interplanetary booking will appear here.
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
              className="group rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-4 transition hover:border-neon-cyan/20 hover:bg-neon-cyan/[0.03]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-semibold tracking-wide text-foreground">
                    {reservation.passengerName}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {destination.name} · {formatPrice(reservation.priceUsd)}
                  </p>
                </div>
                <span className="shrink-0 rounded-md border border-neon-cyan/20 bg-neon-cyan/[0.06] px-2 py-0.5 font-display text-[9px] font-medium uppercase tracking-wider text-neon-cyan">
                  {destination.kind}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-3 w-3" />
                  {reservation.passengerCount}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-3 w-3" />
                  {reservation.departureDate}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto px-0 py-0 text-[10px] text-neon-cyan hover:bg-transparent hover:text-foreground"
                  onClick={() => onVisualizeTravel(reservation)}
                  data-testid={`visualize-travel-${reservation.id}`}
                >
                  <Play className="mr-1.5 h-3 w-3 fill-current" />
                  visualize the travel
                </Button>
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}
