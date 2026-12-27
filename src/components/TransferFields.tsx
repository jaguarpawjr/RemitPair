import { useState } from 'react'
import { CORRIDORS, WALLETS } from '../data/catalog'
import type { useTransfer } from '../state/useTransfer'
import { Choice } from './ui'

type State = ReturnType<typeof useTransfer>

export function AmountField({ state, showError, compact }: { state: State; showError?: boolean; compact?: boolean }) {
  const [touched, setTouched] = useState(false)
  const error = (touched || showError || compact) ? state.amount.error : null
  return (
    <div>
      <label htmlFor="amount" className="mb-1.5 block text-[15px] font-semibold">
        {compact ? `Total spend, ${state.corridor.currency}` : 'Total you want to spend'}
      </label>
      <div className="relative">
        <span aria-hidden="true" className={`absolute inset-y-0 left-3 flex items-center font-semibold ${compact ? '' : 'text-2xl'}`}>
          {state.corridor.symbol}
        </span>
        <input
          id="amount" inputMode="decimal" autoComplete="off" maxLength={12}
          value={state.amountText}
          onChange={(e) => state.update({ amount: e.target.value })}
          onBlur={() => setTouched(true)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'amount-error' : compact ? undefined : 'amount-hint'}
          className={`field ${compact ? 'pl-7' : 'h-16 pl-9 text-2xl'}`}
        />
        {!compact && (
          <span aria-hidden="true" className="absolute inset-y-0 right-4 flex items-center font-semibold text-support">
            {state.corridor.currency}
          </span>
        )}
      </div>
      {error ? (
        <p id="amount-error" role="alert" className="mt-1.5 text-sm font-semibold text-bad">{error}</p>
      ) : (
        !compact && <p id="amount-hint" className="mt-1.5 text-sm text-support">Includes any transfer fee.</p>
      )}
    </div>
  )
}

export function WalletSelect({ state }: { state: State }) {
  return (
    <div>
      <label htmlFor="wallet" className="mb-1.5 block text-[15px] font-semibold">Recipient’s wallet</label>
      <select id="wallet" className="field pick" value={state.wallet.id} onChange={(e) => state.update({ wallet: e.target.value })}>
        {WALLETS.map((w) => <option key={w.id} value={w.id}>{w.name}</option>)}
      </select>
    </div>
  )
}

export function TransferFields({ state, showError, withTimeframe }: { state: State; showError: boolean; withTimeframe?: boolean }) {
  return (
    <div className="grid gap-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="from" className="mb-1.5 block text-[15px] font-semibold">Sending from</label>
          <select id="from" className="field pick" value={state.corridor.countryCode} onChange={(e) => state.update({ from: e.target.value })}>
            {CORRIDORS.map((c) => <option key={c.id} value={c.countryCode}>{c.country}</option>)}
          </select>
        </div>
        <div>
          <p className="mb-1.5 text-[15px] font-semibold">Sending to</p>
          <p className="flex h-12 items-center justify-between rounded-lg bg-page px-3 font-semibold">
            Ghana <span className="text-support">GHS</span>
          </p>
          <p className="mt-1.5 text-sm text-support">The only destination for now.</p>
        </div>
      </div>
      <AmountField state={state} showError={showError} />
      <WalletSelect state={state} />
      {withTimeframe && (
        <Choice
          legend="When does it need to arrive?" name="when" value={state.when}
          options={[{ value: 'any', label: 'No rush' }, { value: 'today', label: 'Today' }]}
          onChange={(when) => state.update({ when })}
        />
      )}
    </div>
  )
}
