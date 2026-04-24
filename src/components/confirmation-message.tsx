import { PartyPopper } from 'lucide-react'
import type { ConfirmedReservation, Destination } from '@/lib/types'
import { formatPrice, formatTravelTime } from '@/lib/calculations'

type ConfirmationMessageProps = {
  reservation: ConfirmedReservation | null
  destination: Destination | null
}

export function ConfirmationMessage({ reservation, destination }: ConfirmationMessageProps) {
  if (!reservation || !destination) {
    return null
  }

  return (
    <div className="rounded-2xl border border-neon-orange/20 bg-neon-orange/[0.05] p-5">
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neon-orange/10">
          <PartyPopper className="h-5 w-5 text-neon-orange" />
        </div>
        <div className="space-y-1">
          <p className="font-display text-[10px] font-semibold uppercase tracking-[0.3em] text-neon-orange">
            Reservation Confirmed
          </p>
          <h3 className="glow-orange font-display text-xl font-bold tracking-wide text-neon-orange">
            Welcome aboard, {reservation.passengerName}.
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Your cabin to <span className="text-foreground">{destination.name}</span> is booked for{' '}
            {reservation.passengerCount} passenger{reservation.passengerCount > 1 ? 's' : ''}. Fare locked
            at <span className="text-neon-orange">{formatPrice(reservation.priceUsd)}</span> with an estimated
            travel time of <span className="text-neon-cyan">{formatTravelTime(reservation.travelSeconds)}</span>.
          </p>
        </div>
      </div>
    </div>
  )
}
