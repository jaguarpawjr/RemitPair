import { useCallback, useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CORRIDORS, WALLETS } from '../data/catalog'
import { listProviders } from '../data/repository'
import { parseAmount } from '../domain/transfer'
import type { Timeframe } from '../domain/types'

export const MAX_PROVIDERS = 3
export const MIN_PROVIDERS = 2

interface Patch {
  from?: string
  amount?: string
  wallet?: string
  when?: Timeframe
  providers?: string[]
}

/** The whole comparison lives in the page address. Unknown values fall back to defaults. */
export function useTransfer() {
  const [params, setParams] = useSearchParams()

  const state = useMemo(() => {
    const corridor = CORRIDORS.find((c) => c.countryCode === params.get('from')) ?? CORRIDORS[0]
    const wallet = WALLETS.find((w) => w.id === params.get('wallet')) ?? WALLETS[0]
    const amountText = (params.get('amount') ?? '200').slice(0, 12)
    const when: Timeframe = params.get('when') === 'today' ? 'today' : 'any'
    const known = new Set(listProviders().map((p) => p.id))
    const providerIds = [...new Set((params.get('providers') ?? '').split(','))]
      .filter((id) => known.has(id))
      .slice(0, MAX_PROVIDERS)
    return { corridor, wallet, amountText, amount: parseAmount(amountText, corridor.currency), when, providerIds }
  }, [params])

  const update = useCallback(
    (patch: Patch) =>
      setParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          for (const [key, value] of Object.entries(patch)) {
            if (value !== undefined) next.set(key, Array.isArray(value) ? value.join(',') : value)
          }
          return next
        },
        { replace: true, preventScrollReset: true },
      ),
    [setParams],
  )

  return { ...state, update, search: `?${params.toString()}` }
}

/** Current time, refreshed each minute so that quote ages stay correct. */
export function useNow(): number {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 60_000)
    return () => clearInterval(id)
  }, [])
  return now
}
