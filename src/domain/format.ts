import type { SendCurrency } from './types'

const number = (value: number, min: number, max = min) =>
  new Intl.NumberFormat('en-GB', { minimumFractionDigits: min, maximumFractionDigits: max }).format(value)

export const SYMBOL: Record<SendCurrency, string> = { GBP: '£', USD: '$' }

/** £200 or £196.01. Whole amounts drop the decimals. */
export function money(value: number, currency: SendCurrency): string {
  const rounded = Math.round(value * 100) / 100
  return SYMBOL[currency] + number(rounded, Number.isInteger(rounded) ? 0 : 2)
}

export const ghs = (value: number) => `GHS ${number(value, 2)}`
export const rate = (value: number) => number(value, 4)
export const percent = (value: number) => `${number(Math.abs(value), 2)}%`

/** Costs can be negative when a rate beats mid-market. Say so in words. */
export function signedCost(value: number): string {
  if (Math.abs(value) < 0.005) return 'None'
  return value > 0 ? ghs(value) : `${ghs(-value)} better`
}

export function signedPercent(value: number): string {
  if (Math.abs(value) < 0.005) return 'Same as mid-market'
  return value > 0 ? percent(value) : `${percent(value)} better than mid-market`
}

export function dateTime(iso: string): string {
  const d = new Date(iso)
  const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(d)
  const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' }).format(d)
  return `${date}, ${time} UTC`
}

export function list(items: string[]): string {
  if (items.length < 2) return items.join('')
  return `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`
}
