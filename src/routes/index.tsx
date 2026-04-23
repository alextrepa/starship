import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Orbit, Sparkles } from 'lucide-react'
import { ReservationForm } from '@/components/reservation-form'
import { ConfirmationMessage } from '@/components/confirmation-message'
import { ReservationHistory } from '@/components/reservation-history'
import { TripEstimate } from '@/components/trip-estimate'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { calculatePrice, calculateTravelSeconds } from '@/lib/calculations'
import { getDestinationById } from '@/lib/destinations'
import { loadReservations, saveReservations } from '@/lib/storage'
import type { ConfirmedReservation, ReservationDraft } from '@/lib/types'

const initialDraft = (): ReservationDraft => ({
  passengerName: '',
  destinationId: '',
  passengerCount: 1,
  departureDate: '',
})

export function IndexRoute() {
  const [draft, setDraft] = useState<ReservationDraft>(initialDraft)
  const [reservations, setReservations] = useState<ConfirmedReservation[]>([])
  const [latestReservation, setLatestReservation] = useState<ConfirmedReservation | null>(null)

  useEffect(() => {
    setReservations(loadReservations())
  }, [])

  const destination = useMemo(() => getDestinationById(draft.destinationId), [draft.destinationId])
  const priceUsd = destination ? calculatePrice(destination.distanceKm) : null
  const travelSeconds = destination ? calculateTravelSeconds(destination.distanceKm) : null
  const canSubmit = Boolean(
    draft.passengerName.trim() && draft.destinationId && draft.passengerCount > 0 && draft.departureDate,
  )

  function updateDraft<K extends keyof ReservationDraft>(field: K, value: ReservationDraft[K]) {
    setDraft((currentDraft) => ({
      ...currentDraft,
      [field]: value,
    }))
  }

  function handleConfirm() {
    if (!destination || priceUsd === null || travelSeconds === null || !canSubmit) {
      return
    }

    const confirmedReservation: ConfirmedReservation = {
      ...draft,
      passengerName: draft.passengerName.trim(),
      id: crypto.randomUUID(),
      confirmedAt: new Date().toISOString(),
      priceUsd,
      travelSeconds,
    }

    setReservations((currentReservations) => {
      const nextReservations = [confirmedReservation, ...currentReservations].slice(0, 6)
      saveReservations(nextReservations)
      return nextReservations
    })
    setLatestReservation(confirmedReservation)
    setDraft(initialDraft())
  }

  function clearBanner() {
    setLatestReservation(null)
  }

  return (
    <main className="relative overflow-hidden px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-stars opacity-60" />
      <div className="pointer-events-none absolute left-[-6rem] top-16 -z-10 h-40 w-40 rounded-full bg-cyan-200/45 blur-3xl" />
      <div className="pointer-events-none absolute right-[-4rem] top-24 -z-10 h-44 w-44 rounded-full bg-orange-200/55 blur-3xl" />

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="rounded-[2rem] border border-white/60 bg-white/45 p-6 shadow-panel backdrop-blur-sm sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="max-w-2xl">
                  <div className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">
                    <Orbit className="h-4 w-4" />
                    Jetson-style booking lounge
                  </div>
                  <h1 className="mt-5 font-display text-4xl leading-tight sm:text-5xl lg:text-6xl">
                    Reserve your next cartoon-cool rocket escape.
                  </h1>
                  <p className="mt-4 max-w-xl text-base leading-7 text-slate-700 sm:text-lg">
                    A bright little reservation desk for planets, moons, and polished light-speed daydreams. Choose your
                    route, preview the fare, and lock in a cabin before liftoff.
                  </p>
                </div>

                <div className="grid gap-3 rounded-[1.75rem] bg-slate-950/92 p-5 text-white shadow-bubble">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">Launch perks</p>
                  <p className="font-display text-2xl">Browser-only</p>
                  <p className="text-sm text-slate-300">Local storage, no backend, and an easy future Electron wrap.</p>
                </div>
              </div>
            </div>

            <ConfirmationMessage
              reservation={latestReservation}
              destination={latestReservation ? getDestinationById(latestReservation.destinationId) : null}
            />

            {latestReservation ? (
              <div className="flex justify-end">
                <Button variant="ghost" className="rounded-full" onClick={clearBanner}>
                  Dismiss message
                </Button>
              </div>
            ) : null}

            <Card>
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <CardTitle>Reservation Form</CardTitle>
                    <CardDescription>Simple fields, fast estimate, and one-click confirmation.</CardDescription>
                  </div>
                  <div className="hidden h-16 w-16 items-center justify-center rounded-full bg-cyan-100 text-cyan-700 sm:flex">
                    <Sparkles className="h-7 w-7 animate-floaty" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ReservationForm draft={draft} onChange={updateDraft} onSubmit={handleConfirm} canSubmit={canSubmit} />
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle>Trip Estimate</CardTitle>
                <CardDescription>Computed from your selected route at light speed.</CardDescription>
              </CardHeader>
              <CardContent>
                <TripEstimate destination={destination} priceUsd={priceUsd} travelSeconds={travelSeconds} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle>Recent Reservations</CardTitle>
                    <CardDescription>Stored locally in this browser for quick demo resets and refreshes.</CardDescription>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-orange-700">
                    Saved local
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ReservationHistory reservations={reservations} />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}
