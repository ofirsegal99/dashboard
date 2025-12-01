export function formatRelativeDate(iso: string) {
  const formatter = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
  const date = new Date(iso)
  const now = Date.now()
  const diff = date.getTime() - now

  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ['year', 1000 * 60 * 60 * 24 * 365],
    ['month', 1000 * 60 * 60 * 24 * 30],
    ['day', 1000 * 60 * 60 * 24],
    ['hour', 1000 * 60 * 60],
    ['minute', 1000 * 60],
  ]

  for (const [unit, ms] of units) {
    if (Math.abs(diff) >= ms || unit === 'minute') {
      return formatter.format(Math.round(diff / ms), unit)
    }
  }

  return 'just now'
}

export function formatDate(iso: string, options: Intl.DateTimeFormatOptions = {}) {
  const date = new Date(iso)
  return new Intl.DateTimeFormat('en', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...options,
  }).format(date)
}

