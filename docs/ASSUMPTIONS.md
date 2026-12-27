# RemitPair assumptions and decisions

"Review" means a person should confirm the entry before RemitPair is shown to real senders.

## Decisions

| ID | Decision | Why | Review |
|---|---|---|---|
| D-01 | The amount a user enters is their **total budget**, including any fee. | It is the only basis on which providers with different fee structures can be compared fairly. | Yes: test that users read it this way |
| D-02 | Providers are ranked by **recipient payout** for the same budget. | It is directly observed. Effective cost gives the same order but also depends on the reference rate. | No |
| D-03 | Effective cost may be **negative**, worded as "better than mid-market". | Most observed rates beat the Xe rate. Clamping to zero would hide a real result. | Yes: finance reviewer |
| D-04 | Xe mid-market is the reference rate. | Its timestamp is closest to the quotes and two other sources agree. | Yes: licensing for production use |
| D-05 | FX figures appear only if the quote and reference are within **60 minutes** of each other. | Older pairs measure market movement, not provider margin. | Yes |
| D-06 | Quotes compete only if observed within **60 minutes** of the newest quote selected. | Stops an old, better-looking rate from winning. | Yes |
| D-07 | Freshness: up to 1 hour is fresh, up to 24 hours is ageing, beyond that is stale. | Proposed values. The cedi moved about 0.4% a day over the last 30 days (Xe volatility). | Yes |
| D-08 | When a whole snapshot is stale, results stay visible but are worded in the **past tense** with a warning. | The prototype cannot refresh. Hiding everything would prevent review; present tense would mislead. | Yes |
| D-09 | "Arrives today" needs a published **maximum** time that ends before midnight in Ghana (GMT). | "Usually within minutes" is not a maximum. | Yes |
| D-10 | New-customer discounts are shown but never included in the ranking. | They apply once and to some users only. | No |
| D-11 | A gap under **0.25%** of the payout is called a close call. | It is smaller than a typical day's rate movement. | Yes |
| D-12 | Equal payouts are reported as a tie. No hidden tie-breaker. | Remitly and Taptap Send tied in the UK corridor. | No |
| D-13 | A published wallet limit makes an offer ineligible for that amount. | A payout that cannot be delivered is not an offer. | No |
| D-14 | Fee-structure and missing-data cases are shown with fictional providers on a separate page. | Every observed fee was zero. Inventing one for a real provider would be false. | No |
| D-15 | Provider names are plain text with a neutral monogram. | No permission to use logos. | Yes: brand and legal |
| D-16 | Comparison settings live in the page address. Nothing is stored. | A comparison can be reloaded and shared, with no personal data involved. | No |
| D-17 | React, TypeScript, Vite and Tailwind CSS. | The repository was empty and the brief names this stack. | No |

## Assumptions

| ID | Assumption | Risk if wrong | Review |
|---|---|---|---|
| A-01 | Public calculator rates match what a returning customer is offered. | Rankings could change after login. | **Yes, high priority** |
| A-02 | The observed rate applies to mobile wallets for Remitly, Sendwave and Taptap Send. Only WorldRemit lets a visitor select the payout method. | Payouts could be wrong. | **Yes, high priority** |
| A-03 | The same rate applies to all three wallets. | Payouts could differ by network. | Yes |
| A-04 | Between two tested amounts with the same rate, that rate applies. | A hidden tier could exist. | Yes |
| A-05 | WorldRemit's "Vodafone" means Telecel Cash. | The route could be unsupported. | Yes |
| A-06 | Fees shown as zero are zero for ordinary payment methods. Credit cards may cost more. | Cost understated. | Yes |
| A-07 | WorldRemit's rate holds beyond the largest tested amount (£200, $1,000) until the wallet limit applies. | Payout wrong for larger amounts. | Yes |
| A-08 | The cash-out charge levied by the wallet operator is outside the comparison, because it does not depend on the provider. | Recipient's cash in hand is lower than the payout. | Yes |

## Open questions

1. Will any provider supply quotes under an agreement? This decides the production architecture.
2. Would affiliate links be used? If so, they need disclosure and must not affect ranking.
3. Does presenting ranked offers need regulatory approval in the UK or US? Needs legal advice.
4. Should Sendwave and WorldRemit be shown as one group?
5. Should senders be able to enter a target payout ("they need GHS 3,000") instead of a budget?
6. Is the name RemitPair available as a trade mark and domain? Not checked.
