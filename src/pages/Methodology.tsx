import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink } from '../components/ui'
import { CORRIDORS } from '../data/catalog'
import { getQuote, getReference, listProviders } from '../data/repository'
import { dateTime, rate } from '../domain/format'

function Part({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-x-12 gap-y-3 border-t border-line py-8 lg:grid-cols-[16rem_1fr]">
      <h2 className="text-xl">{title}</h2>
      <div className="max-w-prose space-y-3 leading-relaxed">{children}</div>
    </section>
  )
}

const TERMS: [string, string][] = [
  ['Recipient gets', 'Amount converted × provider rate, minus any deduction on the receiving side'],
  ['Total at mid-market', 'Your total spend × mid-market rate'],
  ['Total effective cost', 'Total at mid-market − what the recipient gets'],
  ['Cost of the fee', 'Fee × mid-market rate'],
  ['Cost of the exchange rate', 'Amount converted × (mid-market rate − provider rate)'],
]

export default function Methodology() {
  return (
    <div className="wrap py-8 sm:py-12">
      <title>How we compare | RemitPair</title>
      <h1 className="text-[1.75rem] sm:text-4xl">How we compare</h1>
      <p className="mt-3 mb-10 max-w-prose text-lg leading-relaxed text-support">
        Every provider gets the same total to work with. We look at what arrives.
      </p>

      <Part title="The calculation">
        <p>The amount you enter is everything you will spend. If a fee is added on top, less is converted so that your total stays the same. If a fee is deducted, it comes out before conversion.</p>
        <dl className="divide-y divide-line border-y border-line">
          {TERMS.map(([term, text]) => (
            <div key={term} className="py-3 sm:grid sm:grid-cols-[13rem_1fr] sm:gap-4">
              <dt className="font-bold">{term}</dt><dd className="text-support">{text}</dd>
            </div>
          ))}
        </dl>
        <p>The fee and exchange-rate costs add up to the total, so nothing is counted twice. A cost can be negative. That means more arrives than the mid-market rate would give, and we show it as “better”.</p>
        <p><Link to="/examples" className="link">See worked examples</Link></p>
      </Part>

      <Part title="Recommendations">
        <p><strong>Lowest cost</strong> picks the lowest effective cost. It needs at least two quotes with full information.</p>
        <p><strong>Need it today</strong> keeps only providers that publish a maximum time ending before midnight in Ghana, then picks the highest payout.</p>
        <p>Offers above a published wallet limit, with an unknown fee, or with a much older quote are shown but never recommended. New-customer discounts are never counted. Nobody pays to be listed or ranked.</p>
      </Part>

      <Part title="Freshness">
        <p>A quote is fresh for one hour, ageing up to 24 hours, and stale after that. We compare quotes only if they were recorded within 60 minutes of each other. These limits are our own proposal and still need review.</p>
      </Part>

      <Part title="Where the figures come from">
        <p>We read rates from each provider’s public calculator, without an account. We did not send any money.</p>
        {CORRIDORS.map((c) => {
          const ref = getReference(c.id)
          return (
            <div key={c.id}>
              <h3 className="mt-5 mb-1 text-base">{c.country} to Ghana</h3>
              <ul className="space-y-1">
                {ref && <li><ExternalLink href={ref.source.url}>{ref.source.label}</ExternalLink>: {rate(ref.rate)}, {dateTime(ref.observedAt)}</li>}
                {listProviders().map((p) => {
                  const q = getQuote(p.id, c.id)
                  return q && <li key={p.id}><ExternalLink href={q.sources[0].url}>{q.sources[0].label}</ExternalLink>: {q.rateBands.map((b) => rate(b.rate)).join(' or ')}, {dateTime(q.observedAt)}</li>
                })}
              </ul>
            </div>
          )
        })}
      </Part>

      <Part title="What we could not confirm">
        <ul className="list-disc space-y-2 pl-5">
          <li>Whether the rate inside each app, after you log in, matches the public one.</li>
          <li>Whether the rate changes with how you pay. Card payments may cost more.</li>
          <li>Whether Remitly, Sendwave and Taptap Send use the same rate for all three wallets.</li>
          <li>Remitly’s US rate between $99 and $200, where it changes.</li>
          <li>How long transfers really take. Delivery times are the providers’ own estimates.</li>
          <li>The true size of the gap to mid-market. Published cedi rates differed by up to 1.2% between sources. This does not affect who pays out most.</li>
        </ul>
      </Part>
    </div>
  )
}
