import { useMemo, useState } from 'react'
import { Comparison } from '../components/Comparison'
import { Choice, Notice } from '../components/ui'
import { corridorById, walletById } from '../data/catalog'
import { EXAMPLES, EXAMPLE_BUDGET, EXAMPLE_NOW } from '../data/examples'
import { evaluateAll } from '../domain/evaluate'
import type { Timeframe } from '../domain/types'

const TRANSFER = { corridor: corridorById('uk-gh'), wallet: walletById('mtn'), budget: EXAMPLE_BUDGET }

export default function Examples() {
  const [id, setId] = useState(EXAMPLES[0].id)
  const [when, setWhen] = useState<Timeframe>('any')
  const example = EXAMPLES.find((e) => e.id === id)!
  const evals = useMemo(() => evaluateAll(example.entries, TRANSFER, example.reference, EXAMPLE_NOW), [example])

  return (
    <>
      <title>Worked examples | RemitPair</title>
      <div className="wrap pt-8 pb-8 sm:pt-10">
        <h1 className="text-[1.75rem] sm:text-4xl">Worked examples</h1>
        <p className="mt-3 mb-6 max-w-prose leading-relaxed text-support">
          Situations that did not come up in our recorded quotes, such as visible fees and missing information.
        </p>
        <Notice tone="warn" title="Fictional providers, invented figures">
          Examples A, B and C are not real services. Do not use these numbers to choose a provider.
        </Notice>
        <div className="mt-7">
          <Choice
            legend="Example" name="example" value={id}
            options={EXAMPLES.map((e) => ({ value: e.id, label: e.title }))}
            onChange={(next) => { setId(next); setWhen('any') }}
          />
        </div>
        <p className="mt-5 max-w-prose text-lg leading-relaxed font-semibold">{example.lesson}</p>
      </div>
      <Comparison
        key={id} evals={evals} transfer={TRANSFER} reference={example.reference} now={EXAMPLE_NOW}
        when={when} onWhen={setWhen} live={false}
      />
    </>
  )
}
