export type DestinationKind = 'Planet' | 'Moon'

export type Destination = {
  id: string
  name: string
  kind: DestinationKind
  distanceKm: number
  blurb: string
}

export type ReservationDraft = {
  passengerName: string
  destinationId: string
  passengerCount: number
  departureDate: string
}

export type ConfirmedReservation = ReservationDraft & {
  id: string
  confirmedAt: string
  priceUsd: number
  travelSeconds: number
}
