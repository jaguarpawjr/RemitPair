import type { Evaluation } from '../domain/evaluate'
import { ghs, percent } from '../domain/format'

/**
 * Payouts differ by a percent or two, so ordinary bars look identical. This plots
 * each provider's distance from the mid-market payout instead. Every value is printed.
 */
export function MidMarketLine({ evals }: { evals: Evaluation[] }) {
  const rows = evals.map((e) => ({ e, diff: e.cost?.effectivePercent == null ? null : -e.cost.effectivePercent }))
  const known = rows.flatMap((r) => (r.diff === null ? [] : [Math.abs(r.diff)]))
  if (known.length === 0) {
    return <p className="text-[15px] text-support">There is no mid-market rate to compare these payouts with.</p>
  }
  const reach = Math.max(0.5, ...known) * 1.12

  return (
    <div>
      <div aria-hidden="true" className="mb-2 grid grid-cols-[1fr_auto_1fr] text-sm font-semibold text-support sm:mr-44 sm:ml-36">
        <span>Less arrives</span>
        <span className="text-navy">Mid-market</span>
        <span className="text-right">More arrives</span>
      </div>
      <ul className="figures relative">
        {rows.map(({ e, diff }) => {
          const width = diff === null ? 0 : (Math.abs(diff) / reach) * 50
          const more = diff !== null && diff >= 0
          return (
            <li key={e.provider.id} className="grid grid-cols-2 items-center gap-x-4 sm:grid-cols-[8rem_1fr_10rem]">
              <span className="pt-2 font-bold sm:pt-0">{e.provider.name}</span>
              <span aria-hidden="true" className="relative order-last col-span-2 h-9 sm:order-none sm:col-span-1 sm:h-14">
                <span className="absolute inset-x-0 top-1/2 h-px bg-line" />
                <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-navy" />
                {diff !== null && (
                  <>
                    <span
                      className={`marker absolute top-1/2 h-1 -translate-y-1/2 ${more ? 'bg-good' : 'bg-less'}`}
                      style={{ left: `${more ? 50 : 50 - width}%`, width: `${width}%` }}
                    />
                    <span
                      className={`marker absolute top-1/2 size-4 -translate-1/2 rounded-full ring-2 ring-white ${more ? 'bg-good' : 'bg-less'}`}
                      style={{ left: `${more ? 50 + width : 50 - width}%` }}
                    />
                  </>
                )}
              </span>
              <span className="pt-2 text-right sm:pt-0">
                {e.cost ? <span className="block font-bold">{ghs(e.cost.payout)}</span> : <span className="block font-bold">Unable to calculate</span>}
                {diff !== null && (
                  <span className="block text-sm text-support">
                    {Math.abs(diff) < 0.005 ? 'same as mid-market' : `${percent(diff)} ${more ? 'more' : 'less'}`}
                  </span>
                )}
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
