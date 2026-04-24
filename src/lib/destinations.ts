import type { Destination } from '@/lib/types'

export const destinations: Destination[] = [
  {
    id: 'luna',
    name: 'Luna',
    kind: 'Moon',
    distanceKm: 384_400,
    blurb: 'A quick silver-orbit hop with crater-view lounges.',
  },
  {
    id: 'mars',
    name: 'Mars',
    kind: 'Planet',
    distanceKm: 225_000_000,
    blurb: 'Rust-red skylines and family domes under glass.',
  },
  {
    id: 'venus-cloud-9',
    name: 'Venus Cloud 9',
    kind: 'Planet',
    distanceKm: 261_000_000,
    blurb: 'A floating resort ring above the bright upper clouds.',
  },
  {
    id: 'europa',
    name: 'Europa',
    kind: 'Moon',
    distanceKm: 628_300_000,
    blurb: 'Icy oceans, soft neon docks, and midnight skating.',
  },
  {
    id: 'ganymede',
    name: 'Ganymede',
    kind: 'Moon',
    distanceKm: 778_500_000,
    blurb: 'A roomy hub for classic cruiser stopovers.',
  },
  {
    id: 'titan',
    name: 'Titan',
    kind: 'Moon',
    distanceKm: 1_400_000_000,
    blurb: 'Golden haze, methane lakes, and panoramic launch clubs.',
  },
]

export function getDestinationById(destinationId: string) {
  return destinations.find((destination) => destination.id === destinationId) ?? null
}
