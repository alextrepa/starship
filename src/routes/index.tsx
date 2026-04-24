import { useEffect, useMemo, useState } from 'react'
import { Orbit, Rocket, Sparkles } from 'lucide-react'
import { ReservationForm } from '@/components/reservation-form'
import { ConfirmationMessage } from '@/components/confirmation-message'
import { ReservationHistory } from '@/components/reservation-history'
import { SolarSystemVisualizer } from '@/components/solar-system-visualizer'
import { TripEstimate } from '@/components/trip-estimate'
import { Button } from '@/components/ui/button'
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
  const [visualizedReservation, setVisualizedReservation] = useState<ConfirmedReservation | null>(null)

  useEffect(() => {
    setReservations(loadReservations())
  }, [])

  const destination = useMemo(() => getDestinationById(draft.destinationId), [draft.destinationId])
  const visualizedDestination = visualizedReservation ? getDestinationById(visualizedReservation.destinationId) : null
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
    <main className="relative min-h-screen overflow-hidden bg-background px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
      <SolarSystemVisualizer
        destination={visualizedDestination}
        isTravelMode={Boolean(visualizedReservation && visualizedDestination)}
        passengerName={visualizedReservation?.passengerName}
        onClose={() => setVisualizedReservation(null)}
      />

      {/* Decorative orbital rings */}
      <div className="pointer-events-none absolute -right-40 -top-40 z-10 h-[500px] w-[500px] rounded-full border border-neon-cyan/[0.06] animate-orbit" />
      <div className="pointer-events-none absolute -left-60 top-1/3 z-10 h-[600px] w-[600px] rounded-full border border-neon-purple/[0.04] animate-orbit" style={{ animationDuration: '35s', animationDirection: 'reverse' }} />

      {/* Starfield dots */}
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="absolute left-[12%] top-[8%] h-1 w-1 rounded-full bg-white/40" style={{ animation: 'twinkle 3s ease-in-out infinite' }} />
        <div className="absolute left-[68%] top-[15%] h-0.5 w-0.5 rounded-full bg-neon-cyan/50" style={{ animation: 'twinkle 4s ease-in-out infinite 1s' }} />
        <div className="absolute left-[85%] top-[40%] h-1 w-1 rounded-full bg-white/30" style={{ animation: 'twinkle 5s ease-in-out infinite 0.5s' }} />
        <div className="absolute left-[25%] top-[70%] h-0.5 w-0.5 rounded-full bg-neon-purple/40" style={{ animation: 'twinkle 3.5s ease-in-out infinite 2s' }} />
        <div className="absolute left-[50%] top-[55%] h-1 w-1 rounded-full bg-white/20" style={{ animation: 'twinkle 6s ease-in-out infinite 1.5s' }} />
      </div>

      <section
        className={[
          'relative z-20 mx-auto flex w-full max-w-6xl origin-top flex-col gap-8 transition-all duration-700 ease-out',
          visualizedReservation
            ? 'pointer-events-none -translate-y-16 scale-[1.35] opacity-0 blur-xl'
            : 'scale-100 opacity-100 blur-0',
        ].join(' ')}
      >
        {/* Header */}
        <header className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-neon-cyan/20 bg-neon-cyan/[0.06] px-4 py-1.5 text-[10px] font-display font-semibold uppercase tracking-[0.3em] text-neon-cyan">
            <Orbit className="h-3.5 w-3.5" />
            Starship Booking Terminal
          </div>
          <h1 className="glow-cyan mt-5 font-display text-3xl font-bold uppercase tracking-wider text-neon-cyan sm:text-4xl lg:text-5xl">
            Starship
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Your retro-futuristic reservation desk for planets, moons, and light-speed daydreams.
            Choose your route, preview the fare, and lock in a cabin.
          </p>
          <div className="jetson-divider mx-auto mt-6 max-w-xs" />
        </header>

        {/* Confirmation banner */}
        <ConfirmationMessage
          reservation={latestReservation}
          destination={latestReservation ? getDestinationById(latestReservation.destinationId) : null}
        />
        {latestReservation && (
          <div className="flex justify-center -mt-4">
            <Button variant="ghost" onClick={clearBanner}>Dismiss</Button>
          </div>
        )}

        {/* Main grid - flat, no card inception */}
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr]">
          {/* Left: Booking Form */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neon-cyan/10">
                <Sparkles className="h-4 w-4 text-neon-cyan animate-floaty" />
              </div>
              <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-neon-cyan">
                Book Your Flight
              </h2>
            </div>
            <ReservationForm draft={draft} onChange={updateDraft} onSubmit={handleConfirm} canSubmit={canSubmit} />
          </div>

          {/* Right: Trip Estimate */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neon-purple/10">
                <Rocket className="h-4 w-4 text-neon-purple animate-floaty" style={{ animationDelay: '1s' }} />
              </div>
              <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-neon-purple">
                Flight Computer
              </h2>
            </div>
            <TripEstimate destination={destination} priceUsd={priceUsd} travelSeconds={travelSeconds} />
          </div>
        </div>

        {/* Divider */}
        <div className="jetson-divider" />

        {/* Reservation History */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-neon-orange">
              Flight Log
            </h2>
            <span className="rounded-full border border-neon-orange/20 bg-neon-orange/[0.06] px-3 py-1 text-[10px] font-display font-medium uppercase tracking-[0.2em] text-neon-orange">
              Local Storage
            </span>
          </div>
          <ReservationHistory reservations={reservations} onVisualizeTravel={setVisualizedReservation} />
        </div>
      </section>
    </main>
  )
}
