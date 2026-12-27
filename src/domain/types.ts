export type CorridorId = 'uk-gh' | 'us-gh'
export type WalletId = 'mtn' | 'telecel' | 'airteltigo'
export type SendCurrency = 'GBP' | 'USD'
export type Timeframe = 'any' | 'today'

export interface Corridor {
  id: CorridorId
  countryCode: 'uk' | 'us'
  country: string
  /** Country name as it reads mid-sentence. */
  countryInText: string
  currency: SendCurrency
  symbol: string
}

export interface Wallet {
  id: WalletId
  name: string
}

export interface Source {
  label: string
  url: string
}

/** How far a figure can be trusted. See docs/DATA_SOURCES.md section 1. */
export type Confidence = 'observed' | 'illustrative'

/**
 * How a provider collects its fee.
 * - added: charged on top of the amount converted
 * - deducted: taken out of the amount before conversion
 */
export type FeeStructure = 'added' | 'deducted'

export interface Fee {
  structure: FeeStructure
  fixed: number
  /** 0.015 means 1.5% */
  percent: number
}

/** A rate and the range of sending amounts it was confirmed for. */
export interface RateBand {
  min: number
  max: number
  rate: number
}

export interface PayoutLimit {
  /** Offers above this payout are not eligible. */
  blockAbove?: number
  /** Offers above this payout get a warning. */
  warnAbove?: number
  note: string
}

export interface Delivery {
  kind: 'advertised' | 'observed' | 'guaranteed'
  text: string
  /** Longest published time, or null when the provider does not commit to one. */
  maxMinutes: number | null
  conditions: string
}

export interface Quote {
  providerId: string
  corridorId: CorridorId
  /** null means the fee or its structure is unknown. Never use zero for unknown. */
  fee: Fee | null
  rateBands: RateBand[]
  /** Deducted on the receiving side, in GHS. null means unknown. */
  payoutDeduction: number | null
  limits: Partial<Record<WalletId, PayoutLimit>>
  delivery: Delivery
  paymentMethod: string | null
  observedAt: string
  expiresAt: string | null
  promotion: string | null
  conditions: string[]
  sources: Source[]
  confidence: Confidence
  confidenceNote: string
}

export interface Provider {
  id: string
  name: string
  wallets: Record<WalletId, { supported: boolean; note?: string }>
  /** Official page per corridor. Fictional providers have none. */
  links?: Record<CorridorId, string>
  ownershipNote?: string
}

export interface ReferenceRate {
  corridorId: CorridorId
  rate: number
  observedAt: string
  source: Source
}

export interface Transfer {
  corridor: Corridor
  wallet: Wallet
  /** Everything the sender will spend, fee included. */
  budget: number
}
