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
    <div className="rounded-[1.75rem] border border-orange-200 bg-orange-50/90 p-5 text-orange-950 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="mt-1 flex h-11 w-11 items-center justify-center rounded-full bg-orange-200">
          <PartyPopper className="h-5 w-5" />
        </div>
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-orange-600">Reservation confirmed</p>
          <h3 className="font-display text-2xl">Congratulations, {reservation.passengerName}.</h3>
          <p className="text-sm leading-6 text-orange-900/85">
            Your cabin to {destination.name} is booked for {reservation.passengerCount} passenger
            {reservation.passengerCount > 1 ? 's' : ''}. Fare locked at {formatPrice(reservation.priceUsd)} with an
            estimated light-speed travel time of {formatTravelTime(reservation.travelSeconds)}.
          </p>
        </div>
      </div>
    </div>
  )
}
