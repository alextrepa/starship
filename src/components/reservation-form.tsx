import { destinations } from '@/lib/destinations'
import type { ReservationDraft } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

type ReservationFormProps = {
  draft: ReservationDraft
  onChange: <K extends keyof ReservationDraft>(field: K, value: ReservationDraft[K]) => void
  onSubmit: () => void
  canSubmit: boolean
}

export function ReservationForm({ draft, onChange, onSubmit, canSubmit }: ReservationFormProps) {
  return (
    <div className="space-y-5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6">
      <div className="grid gap-2">
        <Label htmlFor="passengerName">Passenger Name</Label>
        <Input
          id="passengerName"
          placeholder="George Jetson"
          value={draft.passengerName}
          onChange={(event) => onChange('passengerName', event.target.value)}
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="destination">Destination</Label>
        <Select value={draft.destinationId} onValueChange={(value) => onChange('destinationId', value)}>
          <SelectTrigger id="destination">
            <SelectValue placeholder="Choose a starport" />
          </SelectTrigger>
          <SelectContent>
            {destinations.map((destination) => (
              <SelectItem key={destination.id} value={destination.id}>
                {destination.name} · {destination.kind}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="passengerCount">Passengers</Label>
          <Input
            id="passengerCount"
            min={1}
            type="number"
            value={draft.passengerCount}
            onChange={(event) => onChange('passengerCount', Math.max(1, Number(event.target.value) || 1))}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="departureDate">Departure</Label>
          <Input
            id="departureDate"
            type="date"
            value={draft.departureDate}
            onChange={(event) => onChange('departureDate', event.target.value)}
            onInput={(event) => onChange('departureDate', event.currentTarget.value)}
          />
        </div>
      </div>

      <Button className="w-full animate-glow" onClick={onSubmit} disabled={!canSubmit}>
        Confirm Reservation
      </Button>
    </div>
  )
}
