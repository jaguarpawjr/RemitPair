import type { Corridor, CorridorId, Provider, Wallet, WalletId } from '../domain/types'

export const CORRIDORS: Corridor[] = [
  { id: 'uk-gh', countryCode: 'uk', country: 'United Kingdom', countryInText: 'the United Kingdom', currency: 'GBP', symbol: '£' },
  { id: 'us-gh', countryCode: 'us', country: 'United States', countryInText: 'the United States', currency: 'USD', symbol: '$' },
]

export const WALLETS: Wallet[] = [
  { id: 'mtn', name: 'MTN Mobile Money' },
  { id: 'telecel', name: 'Telecel Cash' },
  { id: 'airteltigo', name: 'AirtelTigo Money' },
]

/** Evidence for every entry: docs/DATA_SOURCES.md section 4. */
export const PROVIDERS: Provider[] = [
  {
    id: 'taptap-send',
    name: 'Taptap Send',
    wallets: { mtn: { supported: true }, telecel: { supported: true }, airteltigo: { supported: true } },
    links: {
      'uk-gh': 'https://www.taptapsend.com/en/send-money-to/ghana',
      'us-gh': 'https://www.taptapsend.com/en/send-money-to/ghana',
    },
  },
  {
    id: 'worldremit',
    name: 'WorldRemit',
    wallets: {
      mtn: { supported: true, note: 'Personal wallets only, not MTN business wallets.' },
      telecel: { supported: true, note: 'WorldRemit still lists this wallet as Vodafone.' },
      airteltigo: { supported: true },
    },
    links: { 'uk-gh': 'https://www.worldremit.com/en-gb/ghana', 'us-gh': 'https://www.worldremit.com/en-us/ghana' },
    ownershipNote: 'Same group as Sendwave (Zepz).',
  },
  {
    id: 'remitly',
    name: 'Remitly',
    wallets: {
      mtn: { supported: true },
      telecel: { supported: true, note: 'Remitly lists this wallet as Vodafone Cash/Telecel.' },
      airteltigo: { supported: true },
    },
    links: {
      'uk-gh': 'https://www.remitly.com/gb/en/money-transfer/send-money-to-ghana',
      'us-gh': 'https://www.remitly.com/us/en/money-transfer/send-money-to-ghana',
    },
  },
  {
    id: 'sendwave',
    name: 'Sendwave',
    wallets: { mtn: { supported: true }, telecel: { supported: true }, airteltigo: { supported: true } },
    links: {
      'uk-gh': 'https://www.sendwave.com/en-gb/countries/ghana/gb',
      'us-gh': 'https://www.sendwave.com/en-us/countries/ghana/us',
    },
    ownershipNote: 'Same group as WorldRemit (Zepz).',
  },
]

export const corridorById = (id: CorridorId) => CORRIDORS.find((c) => c.id === id)!
export const walletById = (id: WalletId) => WALLETS.find((w) => w.id === id)!
