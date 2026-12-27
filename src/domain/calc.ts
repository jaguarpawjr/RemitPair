/**
 * The single source of truth for money calculations.
 * Method: docs/PRD.md section 6. Nothing here rounds; formatting does.
 */
import type { Fee, RateBand } from './types'

/** Amount the provider actually converts when the sender's total outlay is `budget`. */
export function amountConverted(budget: number, fee: Fee): number {
  return fee.structure === 'added'
    ? (budget - fee.fixed) / (1 + fee.percent)
    : budget - fee.fixed - budget * fee.percent
}

/** What the sender types into the provider's own form to spend exactly `budget`. */
export function amountToEnter(budget: number, fee: Fee): number {
  return fee.structure === 'added' ? amountConverted(budget, fee) : budget
}

export function findRate(amount: number, bands: RateBand[]): number | null {
  return bands.find((b) => amount >= b.min && amount <= b.max)?.rate ?? null
}

export interface CostBreakdown {
  converted: number
  feePaid: number
  payout: number
  benchmark: number | null
  feeCost: number | null
  fxCost: number | null
  deduction: number
  effectiveCost: number | null
  effectivePercent: number | null
  fxSpreadPercent: number | null
}

/**
 * Effective cost = benchmark payout - actual payout, split into parts that sum to it:
 *   fee (at the reference rate) + exchange-rate cost (on the converted amount) + deduction.
 * Pass `reference` as null when no comparable reference rate exists.
 */
export function breakDown(
  budget: number,
  fee: Fee,
  rate: number,
  deduction: number,
  reference: number | null,
): CostBreakdown {
  const converted = amountConverted(budget, fee)
  const feePaid = budget - converted
  const payout = converted * rate - deduction
  if (reference === null) {
    return {
      converted, feePaid, payout, deduction,
      benchmark: null, feeCost: null, fxCost: null,
      effectiveCost: null, effectivePercent: null, fxSpreadPercent: null,
    }
  }
  const benchmark = budget * reference
  const effectiveCost = benchmark - payout
  return {
    converted, feePaid, payout, deduction, benchmark,
    feeCost: feePaid * reference,
    fxCost: converted * (reference - rate),
    effectiveCost,
    effectivePercent: (effectiveCost / benchmark) * 100,
    fxSpreadPercent: ((reference - rate) / reference) * 100,
  }
}
