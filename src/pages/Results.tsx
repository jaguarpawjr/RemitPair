import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Comparison } from '../components/Comparison'
import { AmountField, WalletSelect } from '../components/TransferFields'
import { ButtonLink, ExternalLink, Notice } from '../components/ui'
import { getQuote, getReference, listProviders } from '../data/repository'
import { evaluateAll } from '../domain/evaluate'
import { dateTime, money } from '../domain/format'
import { describeAge, freshness } from '../domain/time'
import { MAX_PROVIDERS, MIN_PROVIDERS, useNow, useTransfer } from '../state/useTransfer'

export default function Results() {
  const state = useTransfer()
  const now = useNow()
  const { corridor, wallet, amount, providerIds, when, update, search } = state
  const reference = getReference(corridor.id)
  const providers = listProviders()

  const transfer = useMemo(() => ({ corridor, wallet, budget: amount.value ?? 0 }), [corridor, wallet, amount.value])
  const evals = useMemo(
    () => evaluateAll(
      providerIds.map((id) => ({ provider: providers.find((p) => p.id === id)!, quote: getQuote(id, corridor.id) })),
      transfer, reference, now),
    [providerIds, providers, corridor, transfer, reference, now],
  )

  if (providerIds.length < MIN_PROVIDERS) {
    return (
      <div className="wrap py-16 sm:py-24">
        <title>Choose providers | RemitPair</title>
        <h1 className="text-3xl">Choose at least two providers</h1>
        <p className="mt-3 mb-6 max-w-prose text-support">A comparison needs two or three. Your transfer details are kept.</p>
        <ButtonLink to={`/setup${search}`}>Choose providers</ButtonLink>
      </div>
    )
  }

  const recorded = evals.flatMap((e) => (e.quote ? [e.quote.observedAt] : [])).sort()[0]
  const age = recorded ? freshness(recorded, now) : 'stale'
  const unused = providers.filter((p) => !providerIds.includes(p.id))

  return (
    <>
      <title>Comparison | RemitPair</title>
      <div className="wrap pt-8 pb-8 sm:pt-10">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div>
            <h1 className="text-[1.75rem] sm:text-4xl">
              {amount.value === null ? 'Your comparison' : `${money(amount.value, corridor.currency)} to Ghana`}
            </h1>
            <p className="mt-1.5 text-support">
              From {corridor.countryInText}. <Link to={`/setup${search}`} className="link text-navy">Change details</Link>
            </p>
          </div>
          <div className="grid w-full grid-cols-[2fr_3fr] items-start gap-3 sm:w-[26rem]">
            <AmountField state={state} compact />
            <WalletSelect state={state} />
          </div>
        </div>
        {recorded && (
          <div className="mt-6">
            <Notice
              tone={age === 'stale' ? 'bad' : age === 'ageing' ? 'warn' : 'neutral'}
              title={age === 'stale' ? 'These quotes are out of date' : 'These quotes are recorded, not live'}
            >
              Recorded {dateTime(recorded)}, {describeAge(recorded, now)}. Rates change often. Check the final amount with
              the provider before you pay.
            </Notice>
          </div>
        )}
      </div>

      {amount.value === null ? (
        <div className="wrap pb-20"><p className="font-semibold">Correct the amount to see the comparison.</p></div>
      ) : (
        <>
          <Comparison
            evals={evals} transfer={transfer} reference={reference} now={now} live
            when={when} onWhen={(w) => update({ when: w })}
            controls={{
              options: (id) => providers.filter((p) => p.id === id || !providerIds.includes(p.id)),
              onSwap: (from, to) => update({ providers: providerIds.map((id) => (id === from ? to : id)) }),
              onRemove: providerIds.length > MIN_PROVIDERS
                ? (id) => update({ providers: providerIds.filter((x) => x !== id) })
                : undefined,
            }}
            toolbar={providerIds.length < MAX_PROVIDERS && (
              <label className="text-sm font-semibold">
                Add a provider
                <select
                  value="" onChange={(e) => update({ providers: [...providerIds, e.target.value] })}
                  className="field pick mt-1 h-11 text-[15px]"
                >
                  <option value="" disabled>Choose</option>
                  {unused.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </label>
            )}
          />
          <section className="wrap py-10">
            <h2 className="text-xl sm:text-2xl">Ready to send?</h2>
            <p className="mt-2 max-w-prose leading-relaxed text-support">
              RemitPair has not sent anything. These links open each provider’s own site, where the rate, fee and delivery
              time may be different. Check them before you pay.
            </p>
            <ul className="mt-5 grid gap-3 sm:flex sm:flex-wrap">
              {evals.map((e) => (
                <li key={e.provider.id}>
                  <ExternalLink button href={e.provider.links![corridor.id]}>Visit {e.provider.name}</ExternalLink>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
    </>
  )
}
