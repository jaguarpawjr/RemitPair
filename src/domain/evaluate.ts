import { amountToEnter, breakDown, findRate, type CostBreakdown } from './calc'
import { ghs, money } from './format'
import { arrivesToday, freshness, withinWindow, type Freshness } from './time'
import type { Provider, Quote, ReferenceRate, Transfer } from './types'

export type Problem =
  | 'unsupported-wallet'
  | 'no-quote'
  | 'incomplete-fee'
  | 'no-rate'
  | 'over-limit'
  | 'out-of-date'

export interface Evaluation {
  provider: Provider
  quote: Quote | null
  /** null whenever a trustworthy payout cannot be worked out. */
  cost: CostBreakdown | null
  rate: number | null
  toEnter: number | null
  /** First reason this offer cannot be recommended, if any. */
  problem: { code: Problem; text: string } | null
  /** Why effective cost is missing even though a payout exists. */
  referenceGap: string | null
  cautions: string[]
  freshness: Freshness | null
  today: 'yes' | 'unconfirmed' | 'no'
}

export function evaluate(
  provider: Provider,
  quote: Quote | null,
  transfer: Transfer,
  reference: ReferenceRate | null,
  now: number,
): Evaluation {
  const { wallet, corridor, budget } = transfer
  const base: Evaluation = {
    provider, quote,
    cost: null, rate: null, toEnter: null, problem: null, referenceGap: null,
    cautions: [],
    freshness: quote ? freshness(quote.observedAt, now) : null,
    today: 'unconfirmed',
  }
  if (quote && quote.delivery.maxMinutes !== null) {
    base.today = arrivesToday(quote.delivery.maxMinutes, now) ? 'yes' : 'no'
  }

  if (!provider.wallets[wallet.id].supported) {
    return { ...base, problem: { code: 'unsupported-wallet', text: `Does not pay out to ${wallet.name}.` } }
  }
  if (!quote) {
    return { ...base, problem: { code: 'no-quote', text: `No quote recorded from ${corridor.countryInText}.` } }
  }

  // The provider's rate tier depends on what is typed into its form.
  const toEnter = quote.fee ? amountToEnter(budget, quote.fee) : null
  const rate = findRate(toEnter ?? budget, quote.rateBands)

  if (!quote.fee || quote.payoutDeduction === null || toEnter === null) {
    return {
      ...base, rate,
      problem: { code: 'incomplete-fee', text: 'Its fee is not known, so the payout cannot be worked out.' },
    }
  }
  if (rate === null) {
    return {
      ...base, toEnter,
      problem: { code: 'no-rate', text: `Its rate for ${money(toEnter, corridor.currency)} could not be confirmed.` },
    }
  }

  let referenceGap: string | null = null
  if (!reference) referenceGap = 'No mid-market rate is available.'
  else if (!withinWindow(reference.observedAt, quote.observedAt)) {
    referenceGap = 'The mid-market rate was recorded more than 60 minutes from this quote.'
  }

  const cost = breakDown(budget, quote.fee, rate, quote.payoutDeduction, referenceGap ? null : reference!.rate)
  const limit = quote.limits[wallet.id]
  const cautions: string[] = []
  let problem: Evaluation['problem'] = null
  if (limit?.blockAbove !== undefined && cost.payout > limit.blockAbove) {
    problem = {
      code: 'over-limit',
      text: `${ghs(cost.payout)} is above its ${ghs(limit.blockAbove)} limit for one transfer to ${wallet.name}.`,
    }
  } else if (limit?.warnAbove !== undefined && cost.payout > limit.warnAbove) {
    cautions.push(`This payout may be above a wallet limit. ${limit.note}.`.replace('..', '.'))
  }
  return { ...base, rate, toEnter, cost, referenceGap, problem, cautions }
}

/** Evaluates a set together, so that older quotes cannot compete with newer ones. */
export function evaluateAll(
  entries: { provider: Provider; quote: Quote | null }[],
  transfer: Transfer,
  reference: ReferenceRate | null,
  now: number,
): Evaluation[] {
  const evals = entries.map((e) => evaluate(e.provider, e.quote, transfer, reference, now))
  const usable = evals.filter((e) => !e.problem && e.quote)
  if (usable.length === 0) return evals
  const newest = usable
    .map((e) => e.quote!.observedAt)
    .reduce((a, b) => (Date.parse(a) >= Date.parse(b) ? a : b))
  return evals.map((e) =>
    !e.problem && e.quote && !withinWindow(e.quote.observedAt, newest)
      ? { ...e, problem: { code: 'out-of-date', text: 'Its quote is more than 60 minutes older than the newest one here.' } }
      : e,
  )
}
