import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { MidMarketLine } from '../components/MidMarketLine'
import { TransferFields } from '../components/TransferFields'
import { Button } from '../components/ui'
import { getQuote, getReference, listProviders } from '../data/repository'
import { evaluateAll } from '../domain/evaluate'
import { money } from '../domain/format'
import { useNow, useTransfer } from '../state/useTransfer'

export default function Landing() {
  const state = useTransfer()
  const navigate = useNavigate()
  const now = useNow()
  const [showError, setShowError] = useState(false)
  const { corridor, wallet, amount } = state
  const budget = amount.value ?? 200

  const evals = useMemo(() => {
    const entries = listProviders().map((provider) => ({ provider, quote: getQuote(provider.id, corridor.id) }))
    return evaluateAll(entries, { corridor, wallet, budget }, getReference(corridor.id), now)
      .sort((a, b) => (b.cost?.payout ?? 0) - (a.cost?.payout ?? 0))
  }, [corridor, wallet, budget, now])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (amount.error) {
      setShowError(true)
      document.getElementById('amount')?.focus()
      return
    }
    navigate(`/setup${state.search}`)
  }

  return (
    <>
      <title>RemitPair | Compare money transfers to Ghana</title>
      <section className="bg-navy pt-10 pb-14 text-white sm:pt-16 sm:pb-20">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_27rem] lg:gap-16">
          <div>
            <h1 className="text-[2.5rem] leading-[1.05] tracking-[-0.035em] sm:text-6xl">Compare before you send.</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-white/85 sm:text-xl">
              See the real cost, exchange rate and delivery time before choosing how to send money to Ghana.
            </p>
          </div>
          <form onSubmit={submit} noValidate className="rounded-xl bg-white p-5 text-navy sm:p-7">
            <TransferFields state={state} showError={showError} />
            <Button type="submit" className="mt-6 w-full">Compare transfers</Button>
          </form>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16">
        <div className="wrap">
          <h2 className="text-2xl sm:text-3xl">What {money(budget, corridor.currency)} became on 27 December 2026</h2>
          <p className="mt-3 mb-8 max-w-prose leading-relaxed text-support">
            None of these providers showed a transfer fee. The exchange rate made the difference. These are recorded
            quotes, not today’s prices.
          </p>
          <MidMarketLine evals={evals} />
          {evals.some((e) => e.problem) && (
            <ul className="mt-6 space-y-1 text-[15px]">
              {evals.filter((e) => e.problem).map((e) => (
                <li key={e.provider.id}><span className="font-bold">{e.provider.name}:</span> {e.problem!.text}</li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section className="wrap grid gap-8 py-12 sm:grid-cols-3 sm:py-16">
        {[
          ['One total for everyone', 'You enter what you will spend, fee included. Each provider is judged on what arrives for that same amount.'],
          ['Every figure has a source', 'You can see where a rate came from, when we recorded it, and what we could not confirm.'],
          ['You send elsewhere', 'RemitPair never handles money. When you have chosen, you go to the provider’s own site.'],
        ].map(([title, text]) => (
          <div key={title}>
            <h2 className="text-lg">{title}</h2>
            <p className="mt-2 leading-relaxed text-support">{text}</p>
          </div>
        ))}
      </section>
    </>
  )
}
