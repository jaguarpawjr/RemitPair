/**
 * Fictional data for the Worked examples page. It covers situations that did not
 * occur in the observed quotes. Never mix it with real providers.
 */
import type { Provider, Quote, ReferenceRate } from '../domain/types'

/** Examples run on their own fixed clock so that they always read the same way. */
export const EXAMPLE_NOW = Date.parse('2026-01-15T10:30:00Z')
const RECORDED = '2026-01-15T10:15:00Z'
export const EXAMPLE_BUDGET = 200

const ALL = { mtn: { supported: true }, telecel: { supported: true }, airteltigo: { supported: true } }
const provider = (letter: string, wallets: Provider['wallets'] = ALL): Provider => ({
  id: `example-${letter.toLowerCase()}`, name: `Example ${letter}`, wallets,
})

const quote = (letter: string, patch: Partial<Quote> & { rate: number }): Quote => {
  const { rate, ...rest } = patch
  return {
    providerId: `example-${letter.toLowerCase()}`, corridorId: 'uk-gh',
    fee: { structure: 'added', fixed: 0, percent: 0 }, payoutDeduction: 0,
    rateBands: [{ min: 1, max: 5000, rate }], limits: {},
    delivery: { kind: 'advertised', text: 'Within 1 hour', maxMinutes: 60, conditions: 'Invented for this example.' },
    paymentMethod: 'Debit card', observedAt: RECORDED, expiresAt: null, promotion: null, conditions: [], sources: [],
    confidence: 'illustrative', confidenceNote: 'Fictional provider with invented figures.',
    ...rest,
  }
}

const REFERENCE: ReferenceRate = {
  corridorId: 'uk-gh', rate: 15, observedAt: RECORDED, source: { label: 'Invented reference rate', url: '' },
}

export interface Example {
  id: string
  title: string
  lesson: string
  entries: { provider: Provider; quote: Quote | null }[]
  reference: ReferenceRate | null
}

export const EXAMPLES: Example[] = [
  {
    id: 'zero-fee',
    title: 'Zero fee, weaker rate',
    lesson: 'Example B charges no fee, yet delivers the least. Its weaker rate costs more than the fees the others charge.',
    entries: [
      { provider: provider('A'), quote: quote('A', { rate: 14.95, fee: { structure: 'added', fixed: 3.99, percent: 0 } }) },
      { provider: provider('B'), quote: quote('B', { rate: 14.4 }) },
      { provider: provider('C'), quote: quote('C', { rate: 14.8, fee: { structure: 'deducted', fixed: 2.5, percent: 0 } }) },
    ],
    reference: REFERENCE,
  },
  {
    id: 'fee-structure',
    title: 'Added or deducted fee',
    lesson: 'Both charge 3% at the same rate. Added on top, 3% applies to the amount converted. Deducted, it applies to the whole £200, so slightly less is converted.',
    entries: [
      { provider: provider('A'), quote: quote('A', { rate: 14.9, fee: { structure: 'added', fixed: 0, percent: 0.03 } }) },
      { provider: provider('B'), quote: quote('B', { rate: 14.9, fee: { structure: 'deducted', fixed: 0, percent: 0.03 } }) },
    ],
    reference: REFERENCE,
  },
  {
    id: 'speed',
    title: 'Similar rates, different speeds',
    lesson: 'Example A pays slightly more but may take three days. Choose Need it today and the answer changes.',
    entries: [
      {
        provider: provider('A'),
        quote: quote('A', { rate: 14.82, delivery: { kind: 'advertised', text: 'Up to 3 days', maxMinutes: 4320, conditions: 'Invented for this example.' } }),
      },
      { provider: provider('B'), quote: quote('B', { rate: 14.8 }) },
      {
        provider: provider('C'),
        quote: quote('C', { rate: 14.7, delivery: { kind: 'advertised', text: 'Usually fast', maxMinutes: null, conditions: 'No maximum time published.' } }),
      },
    ],
    reference: REFERENCE,
  },
  {
    id: 'outdated',
    title: 'An outdated quote',
    lesson: 'Example A looks best, but its quote is three days old. It is shown and not recommended.',
    entries: [
      { provider: provider('A'), quote: quote('A', { rate: 15.1, observedAt: '2026-01-12T10:15:00Z' }) },
      { provider: provider('B'), quote: quote('B', { rate: 14.7 }) },
      { provider: provider('C'), quote: quote('C', { rate: 14.6 }) },
    ],
    reference: REFERENCE,
  },
  {
    id: 'no-reference',
    title: 'No mid-market rate',
    lesson: 'Without a reference rate the effective cost is unknown. Payouts can still be compared.',
    entries: [
      { provider: provider('A'), quote: quote('A', { rate: 14.9, fee: { structure: 'added', fixed: 1.99, percent: 0 } }) },
      { provider: provider('B'), quote: quote('B', { rate: 14.6 }) },
    ],
    reference: null,
  },
  {
    id: 'not-enough',
    title: 'Not enough information',
    lesson: 'One fee is unknown, one wallet is not supported, and one quote is complete. A single quote is not a comparison, so there is no cheapest option.',
    entries: [
      { provider: provider('A'), quote: quote('A', { rate: 14.9, fee: null }) },
      { provider: provider('B', { ...ALL, mtn: { supported: false } }), quote: quote('B', { rate: 14.8 }) },
      { provider: provider('C'), quote: quote('C', { rate: 14.6 }) },
    ],
    reference: REFERENCE,
  },
]
