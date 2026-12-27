/**
 * Quotes read from public provider calculators on 27 December 2026.
 * Every value traces to docs/DATA_SOURCES.md. These are recorded, not live.
 */
import type { Delivery, Fee, PayoutLimit, Quote, ReferenceRate, Source, WalletId } from '../domain/types'

const NO_FEE: Fee = { structure: 'added', fixed: 0, percent: 0 }

const sameForAll = (limit: PayoutLimit): Record<WalletId, PayoutLimit> => ({ mtn: limit, telecel: limit, airteltigo: limit })

const TAPTAP_HELP: Source = {
  label: 'Taptap Send help: Ghana',
  url: 'https://support.taptapsend.com/en/receiving-countries/how-can-i-send-money-to-ghana',
}
const TAPTAP_DELIVERY: Delivery = {
  kind: 'advertised', text: 'Under 5 minutes', maxMinutes: 5,
  conditions: 'Published for mobile wallets, at any hour.',
}
const TAPTAP_LIMITS = sameForAll({ blockAbove: 15000, note: 'GHS 15,000 for each transfer' })

const WORLDREMIT_DELIVERY: Delivery = {
  kind: 'advertised', text: 'Within 1 hour', maxMinutes: 60,
  conditions: 'Shown with mobile money selected. Paying by card may be faster than bank transfer.',
}
const WORLDREMIT_LIMITS: Record<WalletId, PayoutLimit> = {
  mtn: { blockAbove: 15000, note: 'GHS 15,000 for each transfer' },
  telecel: { blockAbove: 4800, note: 'GHS 4,800 for each transfer' },
  airteltigo: {
    warnAbove: 2000, blockAbove: 4800,
    note: 'GHS 2,000 for each transfer to Airtel numbers, GHS 4,800 to Tigo numbers',
  },
}

const REMITLY_DELIVERY: Delivery = {
  kind: 'advertised', text: 'Most within minutes', maxMinutes: null,
  conditions: 'Depends on how you pay. Remitly says bank-funded transfers can take three to five days.',
}
const REMITLY_SPEED_SOURCES: Source[] = [
  { label: 'Remitly: receiving in Ghana', url: 'https://www.remitly.com/gh/en/receive-money' },
  { label: 'Remitly blog: MTN Mobile Money', url: 'https://www.remitly.com/blog/money-transfer/how-to-send-safely-mtn-mobile-money-accounts-ghana/' },
]
const REMITLY_CONFIDENCE = 'Read from the public calculator on Remitly’s mobile wallet page. Remitly does not say which payment method the rate assumes.'

const SENDWAVE_DELIVERY: Delivery = {
  kind: 'advertised', text: 'Minutes to 3–5 days', maxMinutes: null,
  conditions: 'A general range for all countries. No time is published for Ghana wallets.',
}
const SENDWAVE_FAQ: Source = { label: 'Sendwave support', url: 'https://www.sendwave.com/en/support' }
const SENDWAVE_LIMITS: Quote['limits'] = {
  mtn: {
    warnAbove: 10000,
    note: 'Sendwave says an MTN wallet can hold only GHS 10,000. A larger transfer may wait until money is withdrawn.',
  },
}
const SENDWAVE_CONDITIONS = ['Debit cards only.', 'Sendwave says it may charge a small fee depending on amount and payment method.']
const SENDWAVE_CONFIDENCE = 'Read from the public calculator, which does not let you choose the receiving method.'

const WORLDREMIT_CONDITIONS = ['The wallet must be registered and active.']

export const OBSERVED_QUOTES: Quote[] = [
  {
    providerId: 'taptap-send', corridorId: 'uk-gh', fee: NO_FEE, payoutDeduction: 0,
    rateBands: [{ min: 20, max: 2000, rate: 15.33 }],
    limits: TAPTAP_LIMITS, delivery: TAPTAP_DELIVERY, paymentMethod: null,
    observedAt: '2026-12-27T15:09:00Z', expiresAt: null, promotion: null, conditions: [],
    sources: [{ label: 'Taptap Send calculator', url: 'https://www.taptapsend.com/en/send-money-to/ghana' }, TAPTAP_HELP],
    confidence: 'observed',
    confidenceNote: 'Read from the public calculator, which does not let you choose the receiving method.',
  },
  {
    providerId: 'taptap-send', corridorId: 'us-gh', fee: NO_FEE, payoutDeduction: 0,
    rateBands: [{ min: 20, max: 2000, rate: 12.025 }],
    limits: TAPTAP_LIMITS, delivery: TAPTAP_DELIVERY, paymentMethod: null,
    observedAt: '2026-12-27T15:09:00Z', expiresAt: null, promotion: null, conditions: [],
    sources: [{ label: 'Taptap Send calculator', url: 'https://www.taptapsend.com/en/send-money-to/ghana' }, TAPTAP_HELP],
    confidence: 'observed',
    confidenceNote: 'Read from the public calculator, which does not let you choose the receiving method.',
  },
  {
    providerId: 'worldremit', corridorId: 'uk-gh', fee: NO_FEE, payoutDeduction: 0,
    // Larger amounts exceed the wallet limit, which the calculator also enforces.
    rateBands: [{ min: 20, max: 2000, rate: 15.311 }],
    limits: WORLDREMIT_LIMITS, delivery: WORLDREMIT_DELIVERY, paymentMethod: null,
    observedAt: '2026-12-27T15:09:00Z', expiresAt: null, promotion: null, conditions: WORLDREMIT_CONDITIONS,
    sources: [
      { label: 'WorldRemit calculator, UK', url: 'https://www.worldremit.com/en-gb/ghana' },
      { label: 'WorldRemit: mobile money in Ghana', url: 'https://www.worldremit.com/en-gb/ghana/mobile-money' },
    ],
    confidence: 'observed',
    confidenceNote: 'Read from the public calculator with mobile money selected. Tested up to £200. We assume the same rate up to the wallet limit.',
  },
  {
    providerId: 'worldremit', corridorId: 'us-gh', fee: NO_FEE, payoutDeduction: 0,
    rateBands: [{ min: 20, max: 2000, rate: 12 }],
    limits: WORLDREMIT_LIMITS, delivery: WORLDREMIT_DELIVERY, paymentMethod: null,
    observedAt: '2026-12-27T15:09:00Z', expiresAt: null, promotion: null, conditions: WORLDREMIT_CONDITIONS,
    sources: [
      { label: 'WorldRemit calculator, US', url: 'https://www.worldremit.com/en-us/ghana' },
      { label: 'WorldRemit: mobile money in Ghana', url: 'https://www.worldremit.com/en-us/ghana/mobile-money' },
    ],
    confidence: 'observed',
    confidenceNote: 'Read from the public calculator with mobile money selected. Tested up to $1,000. We assume the same rate up to the wallet limit.',
  },
  {
    providerId: 'remitly', corridorId: 'uk-gh', fee: NO_FEE, payoutDeduction: 0,
    rateBands: [{ min: 20, max: 2000, rate: 15.33 }],
    limits: {}, delivery: REMITLY_DELIVERY, paymentMethod: null,
    observedAt: '2026-12-27T15:08:00Z', expiresAt: null,
    promotion: 'New customers: £10 off a first transfer of £50 or more. Not included in this comparison.',
    conditions: ['Some card payments may carry an extra processing fee.'],
    sources: [
      { label: 'Remitly calculator, UK', url: 'https://www.remitly.com/gb/en/providers-ghana/send-money-to-mtn-mobile-money' },
      ...REMITLY_SPEED_SOURCES,
    ],
    confidence: 'observed', confidenceNote: REMITLY_CONFIDENCE,
  },
  {
    providerId: 'remitly', corridorId: 'us-gh', fee: NO_FEE, payoutDeduction: 0,
    // The rate changes somewhere between $99 and $200. The gap is deliberate.
    rateBands: [{ min: 20, max: 99, rate: 11.5847 }, { min: 200, max: 2000, rate: 11.8123 }],
    limits: {}, delivery: REMITLY_DELIVERY, paymentMethod: null,
    observedAt: '2026-12-27T15:08:00Z', expiresAt: null,
    promotion: 'New customers: $15 off a first transfer of $100 or more. Not included in this comparison.',
    conditions: ['The rate is lower for amounts of $99 or less.', 'Some card payments may carry an extra processing fee.'],
    sources: [
      { label: 'Remitly calculator, US', url: 'https://www.remitly.com/us/en/providers-ghana/send-money-to-mtn-mobile-money' },
      ...REMITLY_SPEED_SOURCES,
    ],
    confidence: 'observed', confidenceNote: REMITLY_CONFIDENCE,
  },
  {
    providerId: 'sendwave', corridorId: 'uk-gh', fee: NO_FEE, payoutDeduction: 0,
    rateBands: [{ min: 20, max: 2000, rate: 15.311 }],
    limits: SENDWAVE_LIMITS, delivery: SENDWAVE_DELIVERY, paymentMethod: 'Debit card',
    observedAt: '2026-12-27T15:09:00Z', expiresAt: null, promotion: null, conditions: SENDWAVE_CONDITIONS,
    sources: [{ label: 'Sendwave calculator, UK', url: 'https://www.sendwave.com/en-gb/countries/ghana/gb' }, SENDWAVE_FAQ],
    confidence: 'observed', confidenceNote: SENDWAVE_CONFIDENCE,
  },
  {
    providerId: 'sendwave', corridorId: 'us-gh', fee: NO_FEE, payoutDeduction: 0,
    rateBands: [{ min: 20, max: 2000, rate: 12 }],
    limits: SENDWAVE_LIMITS, delivery: SENDWAVE_DELIVERY, paymentMethod: 'Debit card',
    observedAt: '2026-12-27T15:09:00Z', expiresAt: null, promotion: null, conditions: SENDWAVE_CONDITIONS,
    sources: [{ label: 'Sendwave calculator, US', url: 'https://www.sendwave.com/en-us/countries/ghana/us' }, SENDWAVE_FAQ],
    confidence: 'observed', confidenceNote: SENDWAVE_CONFIDENCE,
  },
]

export const REFERENCE_RATES: ReferenceRate[] = [
  {
    corridorId: 'uk-gh', rate: 15.2675, observedAt: '2026-12-27T15:07:00Z',
    source: { label: 'Xe mid-market rate', url: 'https://www.xe.com/currencyconverter/convert/?Amount=1&From=GBP&To=GHS' },
  },
  {
    corridorId: 'us-gh', rate: 11.9353, observedAt: '2026-12-27T15:07:00Z',
    source: { label: 'Xe mid-market rate', url: 'https://www.xe.com/currencyconverter/convert/?Amount=1&From=USD&To=GHS' },
  },
]
