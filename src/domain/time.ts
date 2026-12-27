const MINUTE = 60_000
const HOUR = 60 * MINUTE

/** Quotes and reference rates further apart than this are not compared. */
export const COMPARABLE_WINDOW_MS = HOUR

export type Freshness = 'fresh' | 'ageing' | 'stale'

export function freshness(observedAt: string, now: number): Freshness {
  const age = now - Date.parse(observedAt)
  if (age <= HOUR) return 'fresh'
  if (age <= 24 * HOUR) return 'ageing'
  return 'stale'
}

export function withinWindow(a: string, b: string): boolean {
  return Math.abs(Date.parse(a) - Date.parse(b)) <= COMPARABLE_WINDOW_MS
}

/** Ghana is on GMT all year, so its calendar day is the UTC day. */
export function arrivesToday(maxMinutes: number | null, now: number): boolean {
  if (maxMinutes === null) return false
  const day = (t: number) => Math.floor(t / (24 * HOUR))
  return day(now + maxMinutes * MINUTE) === day(now)
}

export function describeAge(observedAt: string, now: number): string {
  const minutes = Math.max(0, Math.floor((now - Date.parse(observedAt)) / MINUTE))
  if (minutes < 1) return 'just now'
  const [n, unit] =
    minutes < 60 ? [minutes, 'minute']
    : minutes < 48 * 60 ? [Math.floor(minutes / 60), 'hour']
    : [Math.floor(minutes / 1440), 'day']
  return `${n} ${unit}${n === 1 ? '' : 's'} ago`
}
