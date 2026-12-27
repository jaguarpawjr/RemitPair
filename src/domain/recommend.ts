import type { Evaluation } from './evaluate'

export type Criterion = 'cost' | 'today' | 'payout'

export interface Recommendation {
  criterion: Criterion
  /** More than one entry means a tie. Empty means no reliable answer. */
  winners: Evaluation[]
  /** Best eligible offer after the winners. */
  runnerUp: Evaluation | null
  /** Payout difference between winner and runner-up, in GHS. */
  gap: number | null
  isClose: boolean
  /** Only one offer met the criterion. */
  onlyOne: boolean
  excluded: { name: string; reason: string }[]
  /** Offers that met the criterion, including when there were too few to recommend. */
  eligible: Evaluation[]
}

/** Gaps below this share of the payout are smaller than a typical day's rate movement. */
export const CLOSE_CALL = 0.0025

const TIE_GHS = 0.005

export function recommend(evals: Evaluation[], criterion: Criterion): Recommendation {
  const excluded: Recommendation['excluded'] = []
  const eligible = evals.filter((e) => {
    const reason = whyNot(e, criterion)
    if (reason) excluded.push({ name: e.provider.name, reason })
    return !reason
  })

  const minimum = criterion === 'today' ? 1 : 2
  const none: Recommendation = {
    criterion, winners: [], runnerUp: null, gap: null, isClose: false, onlyOne: false, excluded, eligible,
  }
  if (eligible.length < minimum) return none

  // Higher is better. With one budget and one reference, cost and payout order alike.
  const score = (e: Evaluation) => (criterion === 'cost' ? -e.cost!.effectiveCost! : e.cost!.payout)
  const sorted = [...eligible].sort((a, b) => score(b) - score(a))
  const best = score(sorted[0])
  const winners = sorted.filter((e) => best - score(e) < TIE_GHS)
  const runnerUp = sorted[winners.length] ?? null
  const gap = runnerUp ? best - score(runnerUp) : null
  return {
    criterion, winners, runnerUp, gap,
    isClose: gap !== null && gap / winners[0].cost!.payout < CLOSE_CALL,
    onlyOne: eligible.length === 1,
    excluded, eligible,
  }
}

function whyNot(e: Evaluation, criterion: Criterion): string | null {
  if (e.problem) return e.problem.text
  if (!e.cost) return 'Its payout could not be worked out.'
  if (criterion === 'cost' && e.cost.effectiveCost === null) return e.referenceGap ?? 'Its effective cost is unknown.'
  if (criterion === 'today' && e.today === 'unconfirmed') return 'It does not publish a maximum delivery time for this transfer.'
  if (criterion === 'today' && e.today === 'no') return 'Its published delivery time could end after midnight in Ghana.'
  return null
}
