import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { TransferFields } from '../components/TransferFields'
import { Badge, Button } from '../components/ui'
import { getQuote, getReference, listProviders } from '../data/repository'
import { evaluate } from '../domain/evaluate'
import { dateTime } from '../domain/format'
import { MAX_PROVIDERS, MIN_PROVIDERS, useNow, useTransfer } from '../state/useTransfer'

export default function Setup() {
  const state = useTransfer()
  const navigate = useNavigate()
  const now = useNow()
  const [tried, setTried] = useState(false)
  const { corridor, wallet, amount, providerIds } = state

  const options = useMemo(
    () => listProviders().map((p) =>
      evaluate(p, getQuote(p.id, corridor.id), { corridor, wallet, budget: amount.value ?? 200 }, getReference(corridor.id), now)),
    [corridor, wallet, amount.value, now],
  )
  const blocked = (id: string) => {
    const code = options.find((o) => o.provider.id === id)?.problem?.code
    return code === 'unsupported-wallet' || code === 'no-quote'
  }
  const chosen = providerIds.filter((id) => !blocked(id))
  const full = chosen.length >= MAX_PROVIDERS
  const missing = MIN_PROVIDERS - chosen.length

  const toggle = (id: string) =>
    state.update({ providers: chosen.includes(id) ? chosen.filter((x) => x !== id) : [...chosen, id] })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (amount.error) return document.getElementById('amount')?.focus()
    if (missing > 0) return document.getElementById('providers')?.focus()
    navigate(`/results${state.search}`)
  }

  return (
    <form onSubmit={submit} noValidate className="wrap py-8 sm:py-12">
      <title>Set up a comparison | RemitPair</title>
      <h1 className="text-[1.75rem] sm:text-4xl">Set up your comparison</h1>
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[24rem_1fr] lg:gap-12">
        <section className="rounded-xl bg-white p-5 sm:p-7">
          <h2 className="mb-5 text-xl">Transfer details</h2>
          <TransferFields state={state} showError={tried} withTimeframe />
        </section>

        <section>
          <h2 id="providers" tabIndex={-1} className="text-xl outline-none">Choose two or three providers</h2>
          <p className="mt-1 text-support">
            {`${corridor.country} to ${wallet.name}. ${chosen.length} of ${MAX_PROVIDERS} chosen.`}
            {full && ' Remove one to choose another.'}
          </p>
          {tried && missing > 0 && (
            <p role="alert" className="mt-2 font-semibold text-bad">
              Choose {missing === MIN_PROVIDERS ? 'at least two providers' : 'one more provider'} to compare.
            </p>
          )}
          <ul className="mt-4 border-t border-line">
            {options.map((o) => {
              const { provider: p, quote } = o
              const isBlocked = blocked(p.id)
              const checked = chosen.includes(p.id)
              const disabled = isBlocked || (full && !checked)
              const note = p.wallets[wallet.id].note
              return (
                <li key={p.id} className="border-b border-line">
                  <label className={`flex items-start gap-4 px-3 py-4 ${checked ? 'bg-white' : ''} ${disabled ? 'cursor-not-allowed' : 'hover:bg-white'}`}>
                    <input
                      type="checkbox" checked={checked} disabled={disabled} onChange={() => toggle(p.id)}
                      aria-label={p.name} aria-describedby={`${p.id}-status`} className="mt-1.5 size-5 shrink-0 accent-navy"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                        <span className={`text-lg font-bold ${disabled ? 'text-support' : ''}`}>{p.name}</span>
                        {isBlocked ? <Badge tone="bad">Unavailable</Badge>
                          : o.problem ? <Badge tone="warn">Not eligible at this amount</Badge>
                          : <Badge>Quote recorded</Badge>}
                      </span>
                      <span id={`${p.id}-status`} className="mt-1 block text-[15px] leading-relaxed text-support">
                        {[
                          o.problem ? o.problem.text : `Sends from ${corridor.countryInText} to ${wallet.name}. Quote from ${dateTime(quote!.observedAt)}.`,
                          note, p.ownershipNote,
                        ].filter(Boolean).join(' ')}
                      </span>
                    </span>
                  </label>
                </li>
              )
            })}
          </ul>
          <Button type="submit" className="mt-6 w-full sm:w-auto">See comparison</Button>
        </section>
      </div>
    </form>
  )
}
