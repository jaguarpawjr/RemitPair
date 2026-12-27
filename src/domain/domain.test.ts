import { describe, expect, it } from 'vitest'
import { CORRIDORS, PROVIDERS, WALLETS } from '../data/catalog'
import { EXAMPLES, EXAMPLE_BUDGET, EXAMPLE_NOW } from '../data/examples'
import { OBSERVED_QUOTES } from '../data/observedQuotes'
import { getQuote, getReference } from '../data/repository'
import { amountConverted, amountToEnter, breakDown } from './calc'
import { evaluateAll } from './evaluate'
import { ghs, money, signedCost, signedPercent } from './format'
import { recommend } from './recommend'
import { arrivesToday, describeAge, freshness } from './time'
import { parseAmount } from './transfer'
import type { CorridorId, Fee, WalletId } from './types'

const NOW = Date.parse('2026-12-27T15:20:00Z')
const fee = (structure: Fee['structure'], fixed: number, percent = 0): Fee => ({ structure, fixed, percent })

function real(corridorId: CorridorId, budget: number, walletId: WalletId = 'mtn', ids = PROVIDERS.map((p) => p.id), now = NOW) {
  const transfer = {
    corridor: CORRIDORS.find((c) => c.id === corridorId)!, wallet: WALLETS.find((w) => w.id === walletId)!, budget,
  }
  const entries = ids.map((id) => ({ provider: PROVIDERS.find((p) => p.id === id)!, quote: getQuote(id, corridorId) }))
  return evaluateAll(entries, transfer, getReference(corridorId), now)
}
function example(id: string) {
  const ex = EXAMPLES.find((e) => e.id === id)!
  return evaluateAll(ex.entries, { corridor: CORRIDORS[0], wallet: WALLETS[0], budget: EXAMPLE_BUDGET }, ex.reference, EXAMPLE_NOW)
}
const names = (r: ReturnType<typeof recommend>) => r.winners.map((w) => w.provider.name)

describe('fee structures', () => {
  it('scenario 4: a fee added on top leaves the total outlay equal to the budget', () => {
    const f = fee('added', 3.99)
    expect(amountConverted(200, f)).toBeCloseTo(196.01, 10)
    expect(amountToEnter(200, f) + 3.99).toBeCloseTo(200, 10)
  })
  it('scenario 3: a deducted fee is entered as the full budget', () => {
    const f = fee('deducted', 2.5)
    expect(amountConverted(200, f)).toBe(197.5)
    expect(amountToEnter(200, f)).toBe(200)
  })
  it('treats percentage fees differently in each structure', () => {
    expect(amountConverted(200, fee('added', 0, 0.03))).toBeCloseTo(194.1748, 4)
    expect(amountConverted(200, fee('deducted', 0, 0.03))).toBeCloseTo(194, 10)
  })
})

describe('effective cost', () => {
  it('parts add up to the total, so nothing is counted twice', () => {
    for (const f of [fee('added', 3.99), fee('deducted', 2.5), fee('added', 1, 0.02), fee('deducted', 1, 0.02), fee('added', 0)]) {
      for (const rate of [14.4, 15, 15.33]) {
        const c = breakDown(200, f, rate, 5, 15)
        expect(c.feeCost! + c.fxCost! + c.deduction).toBeCloseTo(c.effectiveCost!, 9)
        expect(c.benchmark).toBe(3000)
        expect(c.converted + c.feePaid).toBeCloseTo(200, 9)
      }
    }
  })
  it('is negative when the rate beats mid-market', () => {
    const c = breakDown(200, fee('added', 0), 15.33, 0, 15.2675)
    expect(c.effectiveCost).toBeCloseTo(-12.5, 6)
    expect(signedCost(c.effectiveCost!)).toBe('GHS 12.50 better')
    expect(signedPercent(c.fxSpreadPercent!)).toBe('0.41% better than mid-market')
  })
  it('matches the worked example in the PRD', () => {
    const c = breakDown(200, fee('added', 0), 11.8123, 0, 11.9353)
    expect(c.benchmark).toBeCloseTo(2387.06, 6)
    expect(c.effectiveCost).toBeCloseTo(24.6, 6)
    expect(c.effectivePercent).toBeCloseTo(1.03, 2)
  })
})

describe('observed quotes', () => {
  // Payouts exactly as shown on each provider's calculator.
  const seen: [string, CorridorId, number, number][] = [
    ['remitly', 'uk-gh', 50, 766.5], ['remitly', 'uk-gh', 200, 3066], ['remitly', 'uk-gh', 500, 7665], ['remitly', 'uk-gh', 900, 13797], ['remitly', 'uk-gh', 2000, 30660],
    ['remitly', 'us-gh', 20, 231.69], ['remitly', 'us-gh', 50, 579.24], ['remitly', 'us-gh', 99, 1146.89], ['remitly', 'us-gh', 200, 2362.46], ['remitly', 'us-gh', 500, 5906.15], ['remitly', 'us-gh', 900, 10631.07], ['remitly', 'us-gh', 2000, 23624.6],
    ['sendwave', 'uk-gh', 50, 765.55], ['sendwave', 'uk-gh', 200, 3062.2], ['sendwave', 'uk-gh', 900, 13779.9], ['sendwave', 'us-gh', 200, 2400], ['sendwave', 'us-gh', 2000, 24000],
    ['worldremit', 'uk-gh', 20, 306.22], ['worldremit', 'uk-gh', 200, 3062.2], ['worldremit', 'us-gh', 200, 2400], ['worldremit', 'us-gh', 1000, 12000],
    ['taptap-send', 'uk-gh', 99, 1517.67], ['taptap-send', 'uk-gh', 200, 3066], ['taptap-send', 'us-gh', 99, 1190.48], ['taptap-send', 'us-gh', 200, 2405], ['taptap-send', 'us-gh', 900, 10822.5],
  ]
  it.each(seen)('%s %s %d pays %d', (id, corridor, amount, payout) => {
    expect(ghs(real(corridor, amount, 'mtn', [id])[0].cost!.payout)).toBe(ghs(payout))
  })
  it('all carry a time, an https source and an official link', () => {
    for (const q of OBSERVED_QUOTES) {
      expect(Date.parse(q.observedAt)).not.toBeNaN()
      expect(q.sources.length).toBeGreaterThan(0)
      expect(q.sources.every((s) => s.url.startsWith('https://'))).toBe(true)
      expect(q.confidence).toBe('observed')
    }
    for (const p of PROVIDERS) for (const c of CORRIDORS) expect(p.links![c.id]).toMatch(/^https:/)
  })
  it('does not guess Remitly’s US rate between $99 and $200', () => {
    const [r] = real('us-gh', 150, 'mtn', ['remitly'])
    expect(r.problem?.code).toBe('no-rate')
    expect(r.cost).toBeNull()
  })
})

describe('recommendations', () => {
  it('scenarios 1 and 2: a visible fee with a better rate beats zero fees', () => {
    const evals = example('zero-fee')
    expect(names(recommend(evals, 'cost'))).toEqual(['Example A'])
    expect([...evals].sort((a, b) => a.cost!.payout - b.cost!.payout)[0].provider.name).toBe('Example B')
  })
  it('scenario 5: the answer changes when speed matters', () => {
    const evals = example('speed')
    expect(names(recommend(evals, 'cost'))).toEqual(['Example A'])
    const today = recommend(evals, 'today')
    expect(names(today)).toEqual(['Example B'])
    expect(today.onlyOne).toBe(true)
    expect(today.excluded.map((e) => e.name)).toEqual(['Example A', 'Example C'])
  })
  it('scenario 6: an unsupported wallet is never recommended', () => {
    const b = example('not-enough')[1]
    expect(b.problem?.code).toBe('unsupported-wallet')
    expect(b.cost).toBeNull()
  })
  it('scenario 7: an outdated quote cannot win', () => {
    const evals = example('outdated')
    expect(evals[0].problem?.code).toBe('out-of-date')
    expect(names(recommend(evals, 'payout'))).toEqual(['Example B'])
  })
  it('scenario 8: without a reference there is no cost, but payouts still rank', () => {
    const evals = example('no-reference')
    expect(evals[0].cost!.effectiveCost).toBeNull()
    expect(recommend(evals, 'cost').winners).toEqual([])
    expect(names(recommend(evals, 'payout'))).toEqual(['Example A'])
  })
  it('scenario 9: an unknown fee gives no payout', () => {
    const a = example('not-enough')[0]
    expect(a.problem?.code).toBe('incomplete-fee')
    expect(a.cost).toBeNull()
  })
  it('scenario 10: no recommendation from a single usable quote', () => {
    const evals = example('not-enough')
    expect(recommend(evals, 'cost').winners).toEqual([])
    expect(recommend(evals, 'payout').winners).toEqual([])
  })
  it('reports ties and close calls', () => {
    const r = recommend(real('uk-gh', 200), 'cost')
    expect(names(r)).toEqual(['Taptap Send', 'Remitly'])
    expect(r.gap).toBeCloseTo(3.8, 6)
    expect(r.isClose).toBe(true)
  })
  it('lowest cost and highest payout agree on one budget and reference', () => {
    for (const c of CORRIDORS) for (const amount of [20, 99, 200, 500, 900]) {
      const evals = real(c.id, amount)
      expect(names(recommend(evals, 'cost'))).toEqual(names(recommend(evals, 'payout')))
    }
  })
  it('only published maximum times count as today', () => {
    const r = recommend(real('us-gh', 200), 'today')
    expect(names(r)).toEqual(['Taptap Send'])
    expect(r.excluded.map((e) => e.name)).toEqual(['Remitly', 'Sendwave'])
  })
})

describe('wallet limits', () => {
  const codes = (c: CorridorId, amount: number, w: WalletId) =>
    Object.fromEntries(real(c, amount, w).map((e) => [e.provider.id, e.problem?.code ?? 'ok']))
  it('blocks £1,000 where it breaks a published limit', () => {
    const c = codes('uk-gh', 1000, 'mtn')
    expect(c['taptap-send']).toBe('over-limit')
    expect(c.worldremit).toBe('over-limit')
    expect(c.remitly).toBe('ok')
  })
  it('applies stricter limits per network', () => {
    expect(codes('us-gh', 500, 'telecel').worldremit).toBe('over-limit')
    expect(codes('us-gh', 500, 'mtn').worldremit).toBe('ok')
  })
  it('warns without blocking between soft and hard limits', () => {
    const wr = real('us-gh', 200, 'airteltigo').find((e) => e.provider.id === 'worldremit')!
    expect(wr.problem).toBeNull()
    expect(wr.cautions[0]).toMatch(/may be above a wallet limit.*Airtel numbers/)
  })
})

describe('time', () => {
  const at = '2026-12-27T12:00:00Z'
  const plus = (min: number) => Date.parse(at) + min * 60_000
  it('classifies freshness at the thresholds', () => {
    expect(freshness(at, plus(60))).toBe('fresh')
    expect(freshness(at, plus(61))).toBe('ageing')
    expect(freshness(at, plus(1440))).toBe('ageing')
    expect(freshness(at, plus(1441))).toBe('stale')
  })
  it('treats midnight in Ghana as the end of today', () => {
    expect(arrivesToday(60, Date.parse('2026-12-27T22:30:00Z'))).toBe(true)
    expect(arrivesToday(60, Date.parse('2026-12-27T23:30:00Z'))).toBe(false)
    expect(arrivesToday(null, plus(0))).toBe(false)
  })
  it('describes age', () => {
    expect(describeAge(at, plus(1))).toBe('1 minute ago')
    expect(describeAge(at, plus(180))).toBe('3 hours ago')
    expect(describeAge(at, plus(2880))).toBe('2 days ago')
  })
})

describe('input and formatting', () => {
  it.each(['', 'abc', '19.99', '2000.01', '-50', '1e3', '200.555', '1,00'])('rejects %j', (v) => {
    expect(parseAmount(v, 'GBP').value).toBeNull()
  })
  it.each([['200', 200], [' £1,500 ', 1500], ['20.50', 20.5], ['2000', 2000]])('accepts %j', (v, n) => {
    expect(parseAmount(v as string, 'GBP').value).toBe(n)
  })
  it('formats currency', () => {
    expect(money(200, 'GBP')).toBe('£200')
    expect(money(196.01, 'USD')).toBe('$196.01')
    expect(ghs(3066)).toBe('GHS 3,066.00')
  })
})
