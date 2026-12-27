import { useId, useState } from 'react'
import type { Evaluation } from '../domain/evaluate'
import { ghs, money, percent, rate, signedCost } from '../domain/format'
import type { ReferenceRate, Transfer } from '../domain/types'
import { Choice, Notice } from './ui'

export function CostBreakdown({ evals, transfer, reference }: { evals: Evaluation[]; transfer: Transfer; reference: ReferenceRate | null }) {
  const [picked, setPicked] = useState(evals[0].provider.id)
  const group = useId()
  const e = evals.find((x) => x.provider.id === picked) ?? evals[0]
  return (
    <div>
      <Choice
        legend="Provider" name={group} value={e.provider.id}
        options={evals.map((x) => ({ value: x.provider.id, label: x.provider.name }))}
        onChange={setPicked}
      />
      <div className="mt-6">
        <Ledger e={e} transfer={transfer} reference={reference} />
      </div>
    </div>
  )
}

function Ledger({ e, transfer: t, reference }: { e: Evaluation; transfer: Transfer; reference: ReferenceRate | null }) {
  const c = e.cost
  const { currency } = t.corridor
  if (!c) {
    return <Notice tone="warn" title="Unable to calculate">{e.problem?.text}</Notice>
  }
  const complete = c.effectiveCost !== null && reference
  return (
    <div className="figures grid gap-x-12 gap-y-8 lg:grid-cols-2">
      <div>
        <h3 className="mb-2 text-lg">From your money to theirs</h3>
        <dl>
          <Line label="Your total spend" value={money(t.budget, currency)} />
          <Line label="Transfer fee" value={c.feePaid < 0.005 ? 'None shown' : `− ${money(c.feePaid, currency)}`} />
          <Line label="Amount converted" value={money(c.converted, currency)} />
          <Line label="Provider exchange rate" value={`× ${rate(e.rate!)}`} />
          {c.deduction > 0 && <Line label="Other deductions" value={`− ${ghs(c.deduction)}`} />}
          <Line strong label="Recipient gets" value={ghs(c.payout)} />
        </dl>
      </div>
      <div>
        <h3 className="mb-2 text-lg">What it really costs</h3>
        {complete ? (
          <dl>
            <Line label="Mid-market rate" value={rate(reference.rate)} />
            <Line label="Your total at mid-market" value={ghs(c.benchmark!)} />
            <Line label="Cost of the fee" value={signedCost(c.feeCost!)} />
            <Line label="Cost of the exchange rate" value={signedCost(c.fxCost!)} />
            {c.deduction > 0 && <Line label="Other deductions" value={ghs(c.deduction)} />}
            <Line strong label="Total effective cost" value={signedCost(c.effectiveCost!)} />
          </dl>
        ) : (
          <Notice tone="warn" title="Unable to calculate">{e.referenceGap}</Notice>
        )}
      </div>
      {complete && (
        <p className="max-w-prose leading-relaxed lg:col-span-2">
          {summary(e, t)}
        </p>
      )}
    </div>
  )
}

function summary(e: Evaluation, t: Transfer): string {
  const c = e.cost!
  const total = money(t.budget, t.corridor.currency)
  const name = e.provider.name
  const start = `At the mid-market rate, ${total} is worth ${ghs(c.benchmark!)}. With ${name}, ${ghs(c.payout)} arrives.`
  if (c.effectiveCost! < -0.005) {
    return `${start} That is ${ghs(-c.effectiveCost!)} more, because its rate was better than the mid-market rate we recorded. This can happen: providers and rate services do not all update together, and published cedi rates vary by source.`
  }
  if (c.effectiveCost! < 0.005) return `${start} The transfer costs nothing against mid-market.`
  const fee = c.feeCost! > 0.005
  const fx = c.fxCost! > 0.005
  const why = fee && fx ? `${ghs(c.feeCost!)} of that is the fee and ${ghs(c.fxCost!)} is the weaker exchange rate.`
    : fx ? 'No fee is shown. All of the cost is in the exchange rate.'
    : fx === false && c.fxCost! < -0.005 ? 'The fee costs more than its better exchange rate gives back.'
    : 'All of the cost is the fee.'
  return `${start} The difference is ${ghs(c.effectiveCost!)}, or ${percent(c.effectivePercent!)} of your money. ${why}`
}

function Line({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className={`flex items-baseline justify-between gap-4 py-2.5 ${strong ? 'border-t-2 border-navy text-lg font-bold' : 'border-t border-line'}`}>
      <dt className={strong ? '' : 'text-support'}>{label}</dt>
      <dd className="text-right font-bold">{value}</dd>
    </div>
  )
}
