import { useState, type ReactNode } from 'react'
import { ghs, dateTime, money, rate, signedCost, signedPercent } from '../domain/format'
import type { Evaluation } from '../domain/evaluate'
import { describeAge, type Freshness } from '../domain/time'
import type { Fee, ReferenceRate, Transfer } from '../domain/types'
import { Badge, ExternalLink, InfoTip, type Tone } from './ui'

const UNABLE = 'Unable to calculate'
const FRESHNESS: Record<Freshness, { label: string; tone: Tone }> = {
  fresh: { label: 'Fresh', tone: 'good' },
  ageing: { label: 'Ageing', tone: 'warn' },
  stale: { label: 'Stale', tone: 'bad' },
}

interface Row {
  label: string
  tip?: string
  /** Plain text of the value. Used to detect differences, and shown unless `render` is given. */
  text: (e: Evaluation) => string
  render?: (e: Evaluation) => ReactNode
  /** Long text stacks on small screens. */
  long?: boolean
  /** Higher is better. Only for rows where "best" is meaningful. */
  score?: (e: Evaluation) => number | null
}

function describeFee(fee: Fee, t: Transfer): string {
  const parts = [
    fee.fixed ? money(fee.fixed, t.corridor.currency) : '',
    fee.percent ? `${+(fee.percent * 100).toFixed(2)}%` : '',
  ].filter(Boolean)
  if (parts.length === 0) return 'No fee shown'
  return `${parts.join(' + ')}, ${fee.structure === 'added' ? 'added on top' : 'deducted'}`
}

function groups(t: Transfer, ref: ReferenceRate | null, now: number): { title: string; rows: Row[] }[] {
  const { currency } = t.corridor
  const usable = (e: Evaluation) => !e.problem
  return [
    {
      title: 'Transfer overview',
      rows: [
        { label: 'Total you spend', text: () => money(t.budget, currency) },
        {
          label: 'Transfer fee', tip: 'Some providers add the fee on top. Others take it out of the amount you send. Both are counted inside your total.',
          text: (e) => (e.quote?.fee ? describeFee(e.quote.fee, t) : 'Not known'),
        },
        { label: 'Amount to enter at the provider', tip: 'Type this into the provider’s own form to spend exactly your total.', text: (e) => (e.toEnter === null ? UNABLE : money(e.toEnter, currency)) },
        { label: 'Payment method', text: (e) => e.quote?.paymentMethod ?? 'Not stated' },
      ],
    },
    {
      title: 'Exchange rate',
      rows: [
        { label: `Provider rate, GHS for 1 ${currency}`, text: (e) => (e.rate === null ? 'Not confirmed' : rate(e.rate)), score: (e) => (usable(e) ? e.rate : null) },
        { label: 'Mid-market rate', tip: 'The midpoint between buying and selling prices on currency markets. Few people are offered it, but it is a fair yardstick.', text: () => (ref ? rate(ref.rate) : 'Not available') },
        {
          label: 'Difference from mid-market', tip: 'Also called the FX spread: how far the provider’s rate is below, or above, the mid-market rate.',
          text: (e) => (e.cost?.fxSpreadPercent == null ? UNABLE : e.cost.fxSpreadPercent > 0.005 ? `${signedPercent(e.cost.fxSpreadPercent)} worse than mid-market` : signedPercent(e.cost.fxSpreadPercent)),
        },
        { label: 'Mid-market recorded', text: () => (ref ? dateTime(ref.observedAt) : 'Not available') },
      ],
    },
    {
      title: 'Recipient payout',
      rows: [
        { label: 'Recipient gets', text: (e) => (e.cost ? ghs(e.cost.payout) : UNABLE), score: (e) => (usable(e) ? (e.cost?.payout ?? null) : null) },
        {
          label: 'Total effective cost', tip: 'What your money would be worth at the mid-market rate, minus what arrives. “Better” means more arrives than at mid-market.',
          text: (e) => (e.cost?.effectiveCost == null ? UNABLE : signedCost(e.cost.effectiveCost)),
        },
        { label: 'Wallet', text: (e) => (e.provider.wallets[t.wallet.id].supported ? t.wallet.name : `${t.wallet.name} not supported`) },
        { label: 'Other deductions', tip: 'The wallet operator may charge your recipient to withdraw cash. That does not depend on the provider, so it is not counted here.', text: (e) => (!e.quote || e.quote.payoutDeduction === null ? 'Not known' : e.quote.payoutDeduction ? ghs(e.quote.payoutDeduction) : 'None shown') },
        { label: 'Wallet limit', long: true, text: (e) => e.quote?.limits[t.wallet.id]?.note ?? 'Not published' },
      ],
    },
    {
      title: 'Delivery',
      rows: [
        { label: 'Estimated time', tip: 'Published by the provider. It is an estimate, not a promise.', text: (e) => e.quote?.delivery.text ?? 'Not known' },
        {
          label: 'Could arrive today', tip: 'Yes only if the provider publishes a maximum time that ends before midnight in Ghana.',
          text: (e) => (e.problem ? 'Not eligible' : { yes: 'Yes, by its estimate', no: 'Not by its estimate', unconfirmed: 'Unconfirmed' }[e.today]),
          render: (e) => e.problem ? <Badge>Not eligible</Badge> : ({
            yes: <Badge tone="good">Yes, by its estimate</Badge>,
            no: <Badge>Not by its estimate</Badge>,
            unconfirmed: <Badge tone="warn">Unconfirmed</Badge>,
          })[e.today],
        },
        { label: 'Delivery conditions', long: true, text: (e) => e.quote?.delivery.conditions ?? 'Not known' },
      ],
    },
    {
      title: 'Transparency',
      rows: [
        {
          label: 'Quote recorded', text: (e) => (e.quote ? dateTime(e.quote.observedAt) : 'No quote'),
          render: (e) => e.quote && e.freshness ? (
            <>
              <span className="block">{dateTime(e.quote.observedAt)}</span>
              <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-medium text-support">
                <Badge tone={FRESHNESS[e.freshness].tone}>{FRESHNESS[e.freshness].label}</Badge>
                {describeAge(e.quote.observedAt, now)}
              </span>
            </>
          ) : 'No quote',
        },
        { label: 'Quote expires', text: (e) => (e.quote?.expiresAt ? dateTime(e.quote.expiresAt) : 'Not published') },
        { label: 'Promotions', long: true, text: (e) => e.quote?.promotion ?? 'None shown' },
        {
          label: 'Conditions', long: true,
          text: (e) => [...(e.quote?.conditions ?? []), e.provider.wallets[t.wallet.id].note, e.provider.ownershipNote].filter(Boolean).join(' ') || 'None noted',
        },
        {
          label: 'Data confidence', long: true, text: (e) => `${e.quote?.confidence}${e.quote?.confidenceNote}`,
          render: (e) => e.quote ? (
            <>
              <Badge>{e.quote.confidence === 'observed' ? 'Observed' : 'Illustrative'}</Badge>
              <span className="mt-1 block">{e.quote.confidenceNote}</span>
            </>
          ) : 'No quote',
        },
        {
          label: 'Sources', long: true, text: (e) => e.quote?.sources.map((s) => s.url).join() ?? '',
          render: (e) => e.quote?.sources.length
            ? <ul className="space-y-1.5">{e.quote.sources.map((s) => <li key={s.url}><ExternalLink href={s.url}>{s.label}</ExternalLink></li>)}</ul>
            : 'Invented for this example',
        },
      ],
    },
  ]
}

export interface ColumnControls {
  /** Providers that could take this column's place, including the current one. */
  options: (id: string) => { id: string; name: string }[]
  onSwap: (from: string, to: string) => void
  onRemove?: (id: string) => void
}

export function ComparisonTable({ evals, transfer, reference, now, controls }: {
  evals: Evaluation[]
  transfer: Transfer
  reference: ReferenceRate | null
  now: number
  controls?: ColumnControls
}) {
  const [onlyDifferences, setOnlyDifferences] = useState(false)
  const [folded, setFolded] = useState<Set<string>>(new Set())
  const cols = evals.length === 3 ? 'grid-cols-3 sm:grid-cols-[11rem_repeat(3,minmax(0,1fr))] lg:grid-cols-[15rem_repeat(3,minmax(0,1fr))]'
    : 'grid-cols-2 sm:grid-cols-[11rem_repeat(2,minmax(0,1fr))] lg:grid-cols-[15rem_repeat(2,minmax(0,1fr))]'
  const cell = 'min-w-0 border-line px-2.5 sm:border-l sm:px-4'

  const visible = groups(transfer, reference, now)
    .map((g) => ({ ...g, rows: g.rows.filter((r) => !onlyDifferences || new Set(evals.map(r.text)).size > 1) }))
    .filter((g) => g.rows.length > 0)

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <label className="flex min-h-11 items-center gap-2.5 text-[15px] font-semibold">
          <input type="checkbox" checked={onlyDifferences} onChange={(e) => setOnlyDifferences(e.target.checked)} className="size-5 accent-navy" />
          Show only differences
        </label>
        <button
          type="button" className="link min-h-11 text-[15px]"
          onClick={() => setFolded(folded.size ? new Set() : new Set(visible.map((g) => g.title)))}
        >
          {folded.size ? 'Open all sections' : 'Close all sections'}
        </button>
      </div>

      <div role="table" aria-label="Provider comparison" className="figures border-y border-line bg-white sm:border-x">
        <div role="rowgroup" className="sticky top-0 z-20 border-b-2 border-navy bg-white">
          <div role="row" className={`grid ${cols}`}>
            <div role="columnheader" className="hidden self-end px-4 py-3 text-[15px] text-support sm:block">
              {money(transfer.budget, transfer.corridor.currency)} to Ghana
            </div>
            {evals.map((e) => (
              <div key={e.provider.id} role="columnheader" aria-label={e.provider.name} className={`${cell} py-2.5 sm:py-3`}>
                {controls ? (
                  <select
                    aria-label={`Change ${e.provider.name}`} value={e.provider.id}
                    onChange={(ev) => controls.onSwap(e.provider.id, ev.target.value)}
                    className="pick pick-small h-11 w-full min-w-0 rounded-md border border-line bg-page pl-1 text-xs font-bold tracking-tight hover:border-navy min-[360px]:text-[13px] sm:pl-2.5 sm:text-base sm:tracking-normal"
                  >
                    {controls.options(e.provider.id).map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                  </select>
                ) : (
                  <span className="block font-bold">{e.provider.name}</span>
                )}
                {e.cost ? (
                  <span className={`mt-1 block text-[15px] font-bold tracking-tight sm:text-xl lg:text-2xl ${e.problem ? 'text-support' : ''}`}>
                    <span className="text-xs font-semibold tracking-normal sm:text-sm">GHS </span>
                    {ghs(e.cost.payout).slice(4)}
                  </span>
                ) : (
                  <span className="mt-1 block text-sm font-bold">{UNABLE}</span>
                )}
                {e.problem && <span className="block text-[13px] font-bold text-bad">Not eligible</span>}
                {controls?.onRemove && (
                  <button type="button" onClick={() => controls.onRemove!(e.provider.id)} className="min-h-6 text-[13px] font-semibold text-support underline underline-offset-2 hover:text-navy">
                    Remove<span className="sr-only"> {e.provider.name}</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {evals.some((e) => e.problem || e.cautions.length > 0) && (
          <div role="rowgroup" className="border-b border-line bg-warn-tint px-2.5 py-3 text-[15px] sm:px-4">
            <div role="row"><div role="cell">
              {evals.filter((e) => e.problem || e.cautions.length).map((e) => (
                <p key={e.provider.id}><span className="font-bold">{e.provider.name}:</span> {[e.problem?.text, ...e.cautions].filter(Boolean).join(' ')}</p>
              ))}
            </div></div>
          </div>
        )}

        {visible.map((g) => {
          const open = !folded.has(g.title)
          return (
            <div role="rowgroup" key={g.title} className="border-b border-line last:border-b-0">
              <div role="row"><div role="cell">
                <h3 className="text-base">
                  <button
                    type="button" aria-expanded={open}
                    onClick={() => setFolded((prev) => {
                      const next = new Set(prev)
                      if (!next.delete(g.title)) next.add(g.title)
                      return next
                    })}
                    className="flex min-h-12 w-full items-center justify-between bg-info px-2.5 text-left font-bold hover:bg-line sm:px-4"
                  >
                    {g.title}
                    <svg viewBox="0 0 12 12" className={`size-3 ${open ? 'rotate-180' : ''}`} aria-hidden="true">
                      <path d="M1 4l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </button>
                </h3>
              </div></div>
              {open && g.rows.map((row) => {
                const scores = row.score ? evals.map(row.score) : []
                const numbers = scores.filter((s) => s !== null)
                const best = numbers.length > 1 && Math.max(...numbers) !== Math.min(...numbers) ? Math.max(...numbers) : null
                return (
                  <div role="row" key={row.label} className={`border-t border-line sm:grid ${row.long ? '' : 'grid'} ${cols}`}>
                    <div role="rowheader" className={`px-2.5 pt-2.5 text-sm font-medium text-support sm:px-4 sm:py-3 sm:text-[15px] ${row.long ? '' : 'col-span-full sm:col-span-1'}`}>
                      {row.label}
                      {row.tip && <InfoTip label={row.label}>{row.tip}</InfoTip>}
                    </div>
                    {evals.map((e, i) => {
                      const isBest = best !== null && scores[i] === best
                      const value = row.render ? row.render(e) : row.text(e)
                      return (
                        <div role="cell" key={e.provider.id} className={`${cell} py-2 text-sm break-words sm:py-3 sm:text-[15px] ${row.long ? 'leading-relaxed' : 'font-semibold'} ${isBest ? 'bg-good-tint text-good' : ''}`}>
                          {row.long && <span className="block font-bold sm:hidden">{e.provider.name}</span>}
                          {value}
                          {isBest && <span className="block text-[13px] font-bold">Best</span>}
                        </div>
                      )
                    })}
                  </div>
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}
