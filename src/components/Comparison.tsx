import { useMemo, useState, type ReactNode } from 'react'
import type { Evaluation } from '../domain/evaluate'
import type { ReferenceRate, Timeframe, Transfer } from '../domain/types'
import { ComparisonTable, type ColumnControls } from './ComparisonTable'
import { CostBreakdown } from './CostBreakdown'
import { MidMarketLine } from './MidMarketLine'
import { Recommendations } from './Recommendations'
import { Choice } from './ui'

type Sort = 'payout' | 'speed' | 'name'
const SORTS: { value: Sort; label: string }[] = [
  { value: 'payout', label: 'Highest payout' },
  { value: 'speed', label: 'Fastest estimate' },
  { value: 'name', label: 'Name' },
]

function sortBy(evals: Evaluation[], sort: Sort): Evaluation[] {
  const payout = (e: Evaluation) => (e.problem ? -1 : (e.cost?.payout ?? -1))
  const minutes = (e: Evaluation) => e.quote?.delivery.maxMinutes ?? Infinity
  return [...evals].sort((a, b) => {
    if (sort === 'name') return a.provider.name.localeCompare(b.provider.name)
    if (sort === 'speed' && minutes(a) !== minutes(b)) return minutes(a) - minutes(b)
    return payout(b) - payout(a)
  })
}

/** Everything below the page heading. Shared by real results and worked examples. */
export function Comparison({ evals, transfer, reference, now, when, onWhen, live, controls, toolbar }: {
  evals: Evaluation[]
  transfer: Transfer
  reference: ReferenceRate | null
  now: number
  when: Timeframe
  onWhen: (when: Timeframe) => void
  live: boolean
  controls?: ColumnControls
  toolbar?: ReactNode
}) {
  const [sort, setSort] = useState<Sort>('payout')
  const sorted = useMemo(() => sortBy(evals, sort), [evals, sort])

  return (
    <>
      <section className="bg-white py-8">
        <div className="wrap">
          <Choice
            legend="What matters most?" name="priority" value={when}
            options={[{ value: 'any', label: 'Lowest cost' }, { value: 'today', label: 'Need it today' }]}
            onChange={onWhen}
          />
          <div className="mt-7">
            <Recommendations evals={sorted} criterion={when === 'today' ? 'today' : 'cost'} wallet={transfer.wallet} live={live} />
          </div>
        </div>
      </section>

      <section className="wrap py-10">
        <h2 className="mb-5 text-xl sm:text-2xl">Distance from the mid-market rate</h2>
        <MidMarketLine evals={sorted} />
      </section>

      <section className="pb-10 sm:mx-auto sm:max-w-6xl sm:px-6">
        <div className="mb-2 flex flex-wrap items-end justify-between gap-4 px-4 sm:px-0">
          <h2 className="text-xl sm:text-2xl">Side by side</h2>
          <div className="flex flex-wrap items-end gap-3">
            {toolbar}
            <label className="text-sm font-semibold">
              Order columns by
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="field pick mt-1 h-11 text-[15px]">
                {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
            </label>
          </div>
        </div>
        <div className="px-2 sm:px-0">
          <ComparisonTable evals={sorted} transfer={transfer} reference={reference} now={now} controls={controls} />
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="wrap">
          <h2 className="mb-5 text-xl sm:text-2xl">Where the money goes</h2>
          <CostBreakdown evals={sorted} transfer={transfer} reference={reference} />
        </div>
      </section>
    </>
  )
}
