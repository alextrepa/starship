const LIGHT_SPEED_KM_PER_SECOND = 299_792

export function calculatePrice(distanceKm: number) {
  return distanceKm * 0.1
}

export function calculateTravelSeconds(distanceKm: number) {
  return distanceKm / LIGHT_SPEED_KM_PER_SECOND
}

export function formatPrice(priceUsd: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(priceUsd)
}

export function formatDistance(distanceKm: number) {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(distanceKm)
}

export function formatTravelTime(seconds: number) {
  if (seconds < 60) {
    return `${Math.round(seconds)} seconds`
  }

  const minutes = seconds / 60
  if (minutes < 180) {
    return `${Math.round(minutes)} minutes`
  }

  const hours = minutes / 60
  if (hours < 72) {
    return `${hours.toFixed(1)} hours`
  }

  const days = hours / 24
  if (days < 730) {
    return `${days.toFixed(1)} days`
  }

  const years = days / 365
  return `${years.toFixed(2)} years`
}
