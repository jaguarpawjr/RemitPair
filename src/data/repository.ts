/**
 * The only way the interface reads quotes. A backend would replace the bodies
 * of these functions; nothing else needs to know where quotes come from.
 */
import type { CorridorId, Provider, Quote, ReferenceRate } from '../domain/types'
import { PROVIDERS } from './catalog'
import { OBSERVED_QUOTES, REFERENCE_RATES } from './observedQuotes'

export const listProviders = (): Provider[] => PROVIDERS

export const getQuote = (providerId: string, corridorId: CorridorId): Quote | null =>
  OBSERVED_QUOTES.find((q) => q.providerId === providerId && q.corridorId === corridorId) ?? null

export const getReference = (corridorId: CorridorId): ReferenceRate | null =>
  REFERENCE_RATES.find((r) => r.corridorId === corridorId) ?? null
