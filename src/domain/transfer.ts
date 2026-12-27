import type { SendCurrency } from './types'
import { money } from './format'

/** The range of amounts tested during research. See docs/DATA_SOURCES.md section 2. */
export const MIN_AMOUNT = 20
export const MAX_AMOUNT = 2000

export type ParsedAmount = { value: number; error: null } | { value: null; error: string }

export function parseAmount(input: string, currency: SendCurrency): ParsedAmount {
  const text = input.trim().replace(/^[£$]/, '')
  if (!text) return { value: null, error: 'Enter the amount you want to spend.' }
  if (!/^(\d+|\d{1,3}(,\d{3})+)(\.\d{1,2})?$/.test(text)) {
    return { value: null, error: 'Enter an amount in numbers, such as 200 or 200.50.' }
  }
  const value = Number(text.replaceAll(',', ''))
  if (value < MIN_AMOUNT || value > MAX_AMOUNT) {
    return {
      value: null,
      error: `Enter between ${money(MIN_AMOUNT, currency)} and ${money(MAX_AMOUNT, currency)}. We have no quotes outside that range.`,
    }
  }
  return { value, error: null }
}
