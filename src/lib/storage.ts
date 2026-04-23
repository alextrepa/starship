import type { ConfirmedReservation } from '@/lib/types'

const STORAGE_KEY = 'rocket.reservations.v1'

export function loadReservations() {
  if (typeof window === 'undefined') {
    return [] as ConfirmedReservation[]
  }

  try {
    const rawValue = window.localStorage.getItem(STORAGE_KEY)
    if (!rawValue) {
      return [] as ConfirmedReservation[]
    }

    const parsedValue = JSON.parse(rawValue) as unknown
    return Array.isArray(parsedValue) ? (parsedValue as ConfirmedReservation[]) : []
  } catch {
    return [] as ConfirmedReservation[]
  }
}

export function saveReservations(reservations: ConfirmedReservation[]) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations))
}
