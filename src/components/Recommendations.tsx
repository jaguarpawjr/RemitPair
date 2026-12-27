import type { Evaluation } from '../domain/evaluate'
import { dateTime, ghs, list, percent } from '../domain/format'
import { recommend, type Criterion, type Recommendation } from '../domain/recommend'
import type { Wallet } from '../domain/types'

const TITLES: Record<Criterion, string> = {
  cost: 'Lowest effective cost',
  today: 'Need it today',
  payout: 'Highest payout',
}
const RULES: Record<Criterion, string> = {
  cost: 'Lowest total cost against the mid-market rate, counting both the fee and the exchange rate.',
  today: 'Providers that publish a maximum time ending today in Ghana, then the highest payout among them.',
  payout: 'The most cedis received for the same total spend.',
}

function headline(r: Recommendation, past: boolean): string {
  if (r.winners.length === 0) {
    return r.criterion === 'today' ? 'No provider here can be shown to arrive today' : 'No reliable answer from these quotes'
  }
  const names = list(r.winners.map((w) => w.provider.name))
  const tie = r.winners.length > 1
  if (tie) return `${names} ${past ? 'were' : 'are'} level`
  if (r.criterion === 'today') return `${names} ${past ? 'paid' : 'pays'} most among same-day options`
  if (r.criterion === 'payout') return `${names} ${past ? 'delivered' : 'delivers'} the most cedis`
  return `${names} ${past ? 'cost' : 'costs'} the least`
}

function explain(r: Recommendation, wallet: Wallet, past: boolean): string[] {
  const top = r.winners[0]
  if (!top) {
    const [only] = r.eligible
    if (only) {
      return [`Only ${only.provider.name} has a usable quote here, at ${ghs(only.cost!.payout)}. One quote is not a comparison.`, 'Try other providers or a different amount.']
    }
    return r.criterion === 'today'
      ? ['Try other providers, or check delivery times directly with each one.']
      : ['At least two quotes need full, comparable information. Try other providers or a different amount.']
  }
  const lines = [`${ghs(top.cost!.payout)} to ${wallet.name}${r.criterion === 'today' ? `, estimated ${top.quote!.delivery.text.toLowerCase()}` : ''}.`]
  if (r.runnerUp && r.gap !== null) {
    const than = r.runnerUp.provider.name
    lines.push(`That ${past ? 'was' : 'is'} ${ghs(r.gap)} more than ${than}, the next best${r.criterion === 'today' ? ' same-day option' : ''}.`)
    if (r.isClose) lines.push('The gap is smaller than rates often move in a day, so treat them as about equal.')
  }
  lines.push(...r.winners.flatMap((w) => w.cautions.map((c) => `Check first with ${w.provider.name}: ${c}`)))
  if (r.onlyOne) lines.push('It is the only one here that meets this need, so there is nothing to compare its price with.')
  return lines
}

export function Recommendations({ evals, criterion, wallet, live }: {
  evals: Evaluation[]
  criterion: 'cost' | 'today'
  wallet: Wallet
  /** False for fictional examples, which have no real date to mention. */
  live: boolean
}) {
  const past = live && evals.some((e) => e.freshness === 'stale')
  const main = recommend(evals, criterion)
  const others = (['cost', 'today', 'payout'] as const).filter((c) => c !== criterion).map((c) => recommend(evals, c))
  const recorded = main.winners[0]?.quote?.observedAt

  return (
    <div className="grid gap-x-10 gap-y-6 lg:grid-cols-[1.6fr_1fr]">
      <div aria-live="polite">
        <h2 className="text-2xl sm:text-3xl">{headline(main, past)}</h2>
        <div className="mt-3 max-w-prose space-y-1 leading-relaxed">
          {explain(main, wallet, past).map((l) => <p key={l}>{l}</p>)}
        </div>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-support">
          {`How this is chosen: ${RULES[criterion]}`}
          {live && recorded && ` Based on quotes recorded ${dateTime(recorded)}.`}
        </p>
        {main.excluded.length > 0 && (
          <div className="mt-4 text-[15px]">
            <p className="font-bold">Not considered</p>
            <ul className="mt-1 space-y-1">
              {main.excluded.map((x) => <li key={x.name}><span className="font-semibold">{x.name}:</span> {x.reason}</li>)}
            </ul>
          </div>
        )}
      </div>
      <dl className="space-y-4 border-line lg:border-l lg:pl-8">
        {others.map((r) => (
          <div key={r.criterion}>
            <dt className="text-[15px] text-support">{TITLES[r.criterion]}</dt>
            <dd className="font-bold">
              {r.winners.length ? list(r.winners.map((w) => w.provider.name)) : 'No reliable answer'}
              {r.winners.length > 0 && <span className="block font-medium">{ghs(r.winners[0].cost!.payout)}</span>}
            </dd>
          </div>
        ))}
        {main.gap !== null && main.winners[0]?.cost && (
          <div>
            <dt className="text-[15px] text-support">Gap to the next option</dt>
            <dd className="font-bold">{percent((main.gap / main.winners[0].cost.payout) * 100)} of the payout</dd>
          </div>
        )}
      </dl>
    </div>
  )
}
