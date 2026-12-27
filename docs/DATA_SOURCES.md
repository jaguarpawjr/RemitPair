# RemitPair data sources and research register

This register is the evidence behind every provider figure in the prototype. If a figure is not listed here, it must not appear in the app as a provider's figure.

**Research session:** Sunday 27 December 2026, 15:04 to 15:12 UTC.
**Method:** public pages opened without an account, either fetched directly or loaded in a normal desktop Chrome browser. Calculators were operated the way a visitor would operate them. No login, app or private API was used.

> **These are recorded observations, not live prices.** The app never refreshes them. Rates change daily, sometimes hourly.

## 1. What each label means

| Label in the app | Meaning |
|---|---|
| Observed | We read the figure off the provider's public calculator at the recorded time. |
| Published | The provider states it on a public page. We have not tested it. |
| Derived | RemitPair calculated it from observed figures. |
| Illustrative | Invented for a worked example. Attached only to fictional providers. |
| Not verified | We looked and could not confirm it. Shown as such, never filled in. |

## 2. Observed quotes

Amounts typed into the Remitly, Sendwave and Taptap Send calculators: 20, 50, 99, 100, 200, 500, 900, 1,000 and 2,000 in the sending currency. WorldRemit was read at 20, 99, 100, 200, 1,000 and 2,000. Some Sendwave readings ($100, $200 and $900 once each, and £100) caught the payout box part-way through updating; the displayed rate did not change, and the affected readings are not used as payout evidence. All observations were made between 15:08 and 15:10 UTC.

### United Kingdom to Ghana (GBP to GHS)

| Provider | Rate | Fee shown | Payout on £200 | Amounts confirmed | Payout method on screen | Source |
|---|---|---|---|---|---|---|
| Remitly | 15.3300 ("everyday rate") | Zero | GHS 3,066.00 | £20 to £2,000 | Mobile wallet page | [S1] |
| Taptap Send | 15.330 | None | GHS 3,066.00 | £20 to £2,000 | Not selectable | [S7] |
| WorldRemit | 15.311 | 0 GBP | GHS 3,062.20 | £20 to £200 (see note) | Mobile Money, selected | [S5] |
| Sendwave | 15.311 | 0.00 GBP | GHS 3,062.20 | £20 to £2,000 | Not selectable | [S3] |

WorldRemit was tested at £20, £99, £100 and £200 with Mobile Money selected. £1,000 and £2,000 were refused: "Receive amount too high, cannot receive more than 15000 GHS". Amounts between £200 and the refusal point were not tested with Mobile Money selected. The app assumes the £200 rate continues until the wallet limit blocks the transfer (A-07). In the US, $1,000 was accepted and $2,000 refused for the same reason.

### United States to Ghana (USD to GHS)

| Provider | Rate | Fee shown | Payout on $200 | Amounts confirmed | Payout method on screen | Source |
|---|---|---|---|---|---|---|
| Taptap Send | 12.025 | None | GHS 2,405.00 | $20 to $2,000 | Not selectable | [S7] |
| WorldRemit | 12.000 | 0 USD | GHS 2,400.00 | $20 to $1,000 | Mobile Money, selected | [S6] |
| Sendwave | 12.000 | 0.00 USD | GHS 2,400.00 | $20 to $2,000 | Not selectable | [S4] |
| Remitly | 11.8123 | Zero | GHS 2,362.46 | $200 to $2,000 | Mobile wallet page | [S2] |
| Remitly, small amounts | 11.5847 | Zero | n/a | $20 to $99 | Mobile wallet page | [S2] |

**Remitly's US rate depends on the amount.** It was 11.5847 at $20, $50 and $99, and 11.8123 from $200 upward. At $100 the calculator had not finished updating when it was read. The exact switching point is therefore unknown, and the app shows "Unable to calculate" for Remitly between $99 and $200.

## 3. Reference exchange rate

| Source | GBP to GHS | USD to GHS | Timestamp | Used? |
|---|---|---|---|---|
| Xe mid-market [R1] | **15.2675** | **11.9353** | 27 Dec 2026, 15:07 UTC | **Yes** |
| Wise mid-market [R2] | 15.2749 | 11.9410 | 27 Dec 2026, 15:04 UTC | Cross-check |
| Bank of Ghana interbank mid [R3] | 15.2519 | 11.9300 | 24 Dec 2026 | Cross-check |
| Currency-API (daily) | 15.3954 | 12.0243 | 26 Dec 2026 | Rejected |
| ExchangeRate-API (daily) | 15.4484 | 12.0650 | 27 Dec 2026, 00:02 UTC | Rejected |

Xe was chosen because it carries a timestamp within three minutes of the quotes. Wise and the Bank of Ghana agree with it to within about 0.15%. The two free daily feeds sit 0.7% to 1.2% higher and were rejected as outliers.

**This choice matters.** Seven of the eight standard quotes beat the Xe mid-market rate. Against ExchangeRate-API, every one of them would fall below it. The size and even the sign of "effective cost" depend on the reference. The ranking of providers does not. The observation was also made on a Sunday in the Christmas period, when markets were closed.

## 4. Corridor and wallet support

| Provider | UK sends | US sends | MTN Mobile Money | Telecel Cash | AirtelTigo Money | Evidence |
|---|---|---|---|---|---|---|
| Remitly | Yes | Yes | Yes | Yes, listed as "Vodafone Cash/Telecel" | Yes | [S1] [S2] [S8] |
| WorldRemit | Yes | Yes | Yes, personal wallets only | Yes, listed as "Vodafone" | Yes | [S9] [S10] |
| Sendwave | Yes | Yes | Yes | Yes | Yes | [S3] [S4]: page data reads "AirtelTigo, MTN, or Telecel" |
| Taptap Send | Yes | Yes | Yes | Yes | Yes | [S11], updated 14 Dec 2026 |

- Vodafone Cash was renamed Telecel Cash. Treating the "Vodafone" label as Telecel Cash is our reading, not WorldRemit's statement (A-05).
- Sendwave's wallet list is in the data delivered with its public page, not in the visible copy. It is weaker evidence than a help article.
- Support is what the provider publishes. No transfer was sent to test it.

## 5. Wallet limits

| Provider | Wallet | Published limit | How the app treats it |
|---|---|---|---|
| WorldRemit | MTN | GHS 15,000 per transfer | Blocks above the limit |
| WorldRemit | Telecel (as Vodafone) | GHS 4,800 per transfer | Blocks above the limit |
| WorldRemit | AirtelTigo | GHS 2,000 (Airtel numbers), GHS 4,800 (Tigo numbers) | Warns above 2,000, blocks above 4,800 |
| Taptap Send | All three | GHS 15,000 per transfer | Blocks above the limit |
| Sendwave | MTN | Wallet may hold only GHS 10,000 | Warns above 10,000 |
| Remitly | All three | None found | Shows "Not published" |

WorldRemit's calculator uses a general GHS 15,000 cap, higher than its own per-network figures. The app uses the stricter figure. Taptap Send's website calculator still shows a payout above its own published limit.

## 6. Delivery claims

| Provider | Published wording | Longest time we can rely on | Counts as "today"? |
|---|---|---|---|
| Taptap Send | Mobile wallet: "Under 5 minutes", 24/7 [S11] | 5 minutes | Yes |
| WorldRemit | Calculator: "Within 1 hour" with Mobile Money selected [S5] [S6]. Its mobile money page says "Instant" [S9] | 1 hour (the more cautious claim) | Yes |
| Remitly | "Most transfers arrive within minutes" [S12]. A blog article says bank-funded transfers take three to five days [S13] | None, depends on payment method | Unconfirmed |
| Sendwave | "Within minutes to 3-5 days", depending on country and method [S14] | None for Ghana wallets | Unconfirmed |

All are advertised estimates. Remitly's "delivery time guaranteed" promise is a refund of fees if a transfer is late. With a zero fee, that refund may be worth nothing, so the app does not describe delivery as guaranteed.

## 7. Promotions and conditions

- **Remitly UK:** £10 off a first transfer of £50 or more. **Remitly US:** $15 off a first transfer of $100 or more. New customers only. Shown as a note and **excluded from the comparison**.
- **WorldRemit:** cannot credit MTN *business* wallets.
- **Sendwave:** debit cards only; says it "may charge a small transfer fee" depending on currency, amount and payment method. None appeared in our observations.
- **Common ownership:** Sendwave's site states it is operated by Zepz, and its UK footer names WorldRemit Ltd. Their rates were identical in both corridors. Comparing only these two is not a comparison of independent competitors.

## 8. What could not be verified

1. The price shown inside each provider's app, after login, for a specific payment method.
2. Whether Remitly's everyday rate applies to card payment, bank payment, or both.
3. Remitly's switching point between $99 and $200.
4. Quote expiry. No provider displayed one.
5. Actual delivery times. No transfers were sent.
6. Whether any provider varies its public rate by visitor location.
7. WorldRemit's mobile money rate between £200 and £1,000, and between $200 and $1,000 or above $1,000.
8. Remitly's wallet limits, and Sendwave's limits other than MTN.

## 9. Illustrative data

The "Worked examples" page uses fictional providers called Example A, B and C with an invented reference rate. They exist to show situations that did not occur in the observed data: a visible fee, a deducted fee, stale quotes, missing fees. They are never mixed with real providers.

## 10. Source list

Accessed 27 December 2026.

| Ref | URL |
|---|---|
| S1 | https://www.remitly.com/gb/en/providers-ghana/send-money-to-mtn-mobile-money |
| S2 | https://www.remitly.com/us/en/providers-ghana/send-money-to-mtn-mobile-money |
| S3 | https://www.sendwave.com/en-gb/countries/ghana/gb |
| S4 | https://www.sendwave.com/en-us/countries/ghana/us |
| S5 | https://www.worldremit.com/en-gb/ghana |
| S6 | https://www.worldremit.com/en-us/ghana |
| S7 | https://www.taptapsend.com/en/send-money-to/ghana |
| S8 | https://www.remitly.com/gb/en/money-transfer/send-money-to-ghana (US equivalent under /us/en/) and the AirtelTigo pages under /providers-ghana/ |
| S9 | https://www.worldremit.com/en-gb/ghana/mobile-money |
| S10 | https://www.worldremit.com/en-us/ghana/mobile-money |
| S11 | https://support.taptapsend.com/en/receiving-countries/how-can-i-send-money-to-ghana |
| S12 | https://www.remitly.com/gh/en/receive-money |
| S13 | https://www.remitly.com/blog/money-transfer/how-to-send-safely-mtn-mobile-money-accounts-ghana/ |
| S14 | https://www.sendwave.com/en/support |
| R1 | https://www.xe.com/currencyconverter/convert/?Amount=1&From=GBP&To=GHS and https://www.xe.com/currencyconverter/convert/?Amount=1&From=USD&To=GHS |
| R2 | https://wise.com/gb/currency-converter/gbp-to-ghs-rate and Wise's public comparison endpoint |
| R3 | https://www.bog.gov.gh/treasury-and-the-markets/daily-interbank-fx-rates/ |
