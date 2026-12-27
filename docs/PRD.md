# RemitPair product requirements

| | |
|---|---|
| Version | 1.0, prototype |
| Date | 27 December 2026 |
| Status | Ready for product and engineering review |
| Related | [Backlog](PRODUCT_BACKLOG.md), [Data sources](DATA_SOURCES.md), [Design](DESIGN_SPECIFICATION.md), [Assumptions](ASSUMPTIONS.md) |

## 1. Executive summary

RemitPair compares money-transfer services for people sending money to mobile wallets in Ghana. For one budget, it shows what each provider would deliver in cedis, what the transfer really costs against the mid-market exchange rate, how quickly the provider says it arrives, and how old and how reliable each figure is.

It serves people in the United Kingdom and United States who support family in Ghana.

**Value proposition:** Compare the real cost. Know what arrives. Choose with confidence.

The prototype is a frontend with recorded data. It demonstrates choosing a transfer, picking two or three providers, comparing them side by side, understanding the cost, and leaving for the provider's own site. It does not move money and does not show live prices.

### What the research changed

Quotes recorded on 27 December 2026 challenged the starting assumptions:

- **Every provider we checked showed a zero fee**, in both corridors. Comparing fees alone would tell a sender nothing. All the difference was in the exchange rate.
- **On $200, the best and worst payouts were GHS 42.54 apart** (GHS 2,405.00 against GHS 2,362.46), with no fee visible on either.
- **On £200, the gap was only GHS 3.80, with two providers tied.** The product must be able to say "it hardly matters today".
- **Most rates were better than the mid-market rate we used.** "Effective cost" can be negative, and the design has to explain it.
- **Limits matter.** Sending £1,000 to one wallet exceeds the published limit at two of the four providers.

## 2. Problem statement

A sender with £200 wants to know one thing: how many cedis will arrive? Today that is hard to answer.

- **Hidden exchange-rate cost.** A provider can charge no fee and earn from a weaker rate. The cost is real but is never labelled as one.
- **Different fee structures.** Some fees are added on top, others are taken out of the amount sent. "£200 with a £2 fee" can describe two different transfers.
- **Uneven wallet support.** Providers differ in the wallets they reach, the names they use (Vodafone Cash is now Telecel Cash) and the limits they apply.
- **Uncertain delivery.** "Within minutes" can depend on paying by card. The same provider may take days for a bank payment.
- **Offers that do not line up.** Different amounts, first-transfer discounts and different moments in time make screenshots incomparable.

**Consequence.** For someone sending every month, a 1.8% difference on $200 is about GHS 510 a year that never reaches the family (GHS 42.54 × 12, assuming the observed gap persisted). Misleading information is worse than none: a sender who relies on a wrong delivery time may miss a hospital payment or a school deadline.

## 3. Personas

These are proto-personas based on the brief and desk research. They have not been validated with interviews.

### Abena, 38, care worker in Birmingham

Sends £150 to £250 to her mother in Kumasi, on MTN Mobile Money, just after payday each month.

- **Goals:** get the most cedis for a fixed amount; tell her mother exactly what to expect.
- **Behaviour:** uses one app out of habit; hears about others in a WhatsApp group; checks on her phone on the bus.
- **Frustrations:** "zero fees" everywhere, yet the amount that arrives keeps changing; first-transfer offers that vanish the next month.
- **Needs:** one figure per provider for the same £200, an honest "it's a tie" when it is one, and a plain explanation of the rate.

### Kwame, 45, warehouse supervisor in Columbus, Ohio

Sends irregularly, often in response to a call. Today his sister in Takoradi needs about $300 on Telecel Cash for a clinic deposit.

- **Goals:** money in the wallet before the clinic closes; no surprises.
- **Behaviour:** decides in minutes; will pay a little more for certainty; pays by debit card.
- **Frustrations:** "usually minutes" with no upper limit; finding out about wallet limits after paying.
- **Needs:** providers with a stated maximum time filtered first, cost second; a clear warning when a time is unconfirmed; proof that Telecel Cash is supported.

## 4. Goals and success metrics

All targets are **proposed** and have no baseline yet.

### Prototype usability (moderated test, 8 to 10 participants)

| Metric | Proposed target |
|---|---|
| Completes a comparison without help | 90% |
| Time from landing to naming a suitable provider | Under 2 minutes |
| Correctly states what the recipient would get | 90% |
| Can explain why a zero-fee transfer may still cost something | 75% |
| Knows the prices are recorded, not live | 100%; any miss is a design defect |
| Knows RemitPair did not send any money | 100% |

### Data quality (measurable now)

| Metric | Proposed target |
|---|---|
| Quotes with a fee and a rate, or an explicit gap | 100% |
| Quotes with an observation time and at least one source link | 100% |
| Displayed payouts that match the provider's calculator to the pesewa | 100% of recorded observations |

### Production business metrics (later)

Comparison completion rate, repeat use at 30 and 90 days, share of quotes under one hour old, click-through to providers, difference between quoted and actual payout, user-reported errors per 1,000 comparisons.

## 5. Scope

**In scope:** corridor, amount, wallet and timeframe selection; choice of two or three providers; side-by-side comparison; effective cost; exchange-rate, payout and delivery comparison; quote freshness; source transparency; lowest-cost, same-day and highest-payout indicators; links to providers.

**Out of scope:** sending or collecting money; wallet or bank integration; accounts and authentication; backend services; live provider prices; automated financial advice; bank deposit and cash pickup; other countries.

## 6. Comparison methodology

This section is the reference for all calculations. The code in `src/domain/calc.ts` implements it.

### 6.1 One budget for everyone

The amount entered (**B**) is the total the sender will spend, fee included. For every provider we work out the amount actually converted (**A**).

| Fee structure | Amount converted | What the sender types at the provider |
|---|---|---|
| Added on top: fixed fee F, percentage p | A = (B − F) ÷ (1 + p) | A |
| Deducted from the amount: F, p | A = B − F − (B × p) | B |

Both leave the sender with a total outlay of B. With a fixed fee the two give the same A. They differ in what the sender must type, and with percentage fees they differ in amount. Mixing them up would misstate the payout.

### 6.2 Formulas

With provider rate **r**, reference rate **m**, and any deduction on the receiving side **D** in cedis:

- Recipient payout = A × r − D
- Benchmark payout = B × m
- **Effective cost** = Benchmark payout − Recipient payout
- **Effective cost %** = Effective cost ÷ Benchmark payout × 100

Effective cost splits into parts that add up exactly, so nothing is counted twice:

- Transfer fee, in cedis = (B − A) × m
- Exchange-rate cost = A × (m − r)
- Receiving deduction = D

FX spread % = (m − r) ÷ m × 100. A negative result means the provider's rate beats the reference, shown as "better than mid-market".

**Example, $200 with Remitly:** benchmark 200 × 11.9353 = GHS 2,387.06. Payout 200 × 11.8123 = GHS 2,362.46. Effective cost GHS 24.60, or 1.03%, all of it exchange rate.

### 6.3 When we decline to calculate

| Situation | Result |
|---|---|
| Fee, fee structure or receiving deductions unknown | No payout, no cost, no ranking |
| No rate for this amount | No payout. The reason is shown |
| No reference rate, or more than 60 minutes from the quote | Payout shown. FX spread and effective cost show "Unable to calculate" |
| Payout above the published wallet limit | Payout shown for information, excluded from recommendations |
| Wallet not supported | Excluded |
| Quote more than 60 minutes older than the newest selected | Shown, excluded from recommendations |

### 6.4 Delivery

Advertised estimates, observed times and guarantees are separate types. All current data is advertised. An offer counts as arriving today only if the provider publishes a maximum time and that time ends before midnight in Ghana.

### 6.5 Recommendations

| Recommendation | Rule |
|---|---|
| Lowest effective cost | Lowest effective cost among eligible quotes. At least two are needed |
| Need it today | Keep eligible quotes that count as arriving today, then take the highest payout. One is enough, and it is described as the only one |
| Highest payout | Highest payout among eligible quotes. At least two are needed. Works without a reference rate |

For one shared budget and reference rate, lowest cost and highest payout always name the same provider. Both are shown because the second still works when no reference rate exists. Equal results are reported as ties. Gaps under 0.25% are called close.

## 7. User stories

**Definition of done for every story (DoD-0):** acceptance criteria pass; works with keyboard and at 375, 768 and 1280 px; type check, lint and tests pass; wording matches this document. Extra conditions are listed per story.

### US-01 Choose the sending country
As a sender, I want to choose where I am sending from, so that I see the right currency and providers.
- Offers the United Kingdom and the United States only.
- Changing country changes the currency symbol, quotes and reference rate everywhere.
- **Done when:** DoD-0, and no figure from the other corridor remains on screen.

### US-02 Confirm Ghana as the destination
As a sender, I want to see that the money goes to Ghana, so that I know the comparison applies to me.
- Ghana and GHS are shown. The control states it is the only destination for now and does not pretend to be a choice.
- **Done when:** DoD-0.

### US-03 Enter an amount
As a sender, I want to enter what I will spend in total, so that the comparison fits my budget.
- Accepts 20 to 2,000 in the sending currency, with up to two decimals.
- Empty, non-numeric or out-of-range entries show a message beside the field and block progress.
- States that the figure includes any fee.
- **Done when:** DoD-0, and validation is unit tested.

### US-04 Choose the receiving wallet
As a sender, I want to pick my recipient's network, so that I only see services that reach it.
- Offers MTN Mobile Money, Telecel Cash and AirtelTigo Money.
- Unsupported providers are shown as unavailable, with the reason.
- **Done when:** DoD-0, and support matches the evidence table in DATA_SOURCES.

### US-05 Choose two or three providers
As a sender, I want to pick which services to compare, so that the comparison stays readable.
- Fewer than two blocks progress with an explanation. A fourth cannot be added until one is removed.
- **Done when:** DoD-0, and an address naming invalid providers is handled safely.

### US-06 See providers side by side
As a sender, I want attributes in rows and providers in columns, so that I can scan for differences.
- Five foldable groups. Names and payouts stay visible while scrolling.
- A provider can be swapped or removed from its column header, and a third added.
- **Done when:** DoD-0, and the table exposes row and column headers to assistive technology.

### US-07 Compare fees
As a sender, I want to see each fee and how it is charged, so that "zero fee" is put in context.
- Shows the fee, whether it is added or deducted, and what to type at the provider.
- **Done when:** DoD-0, and both structures are unit tested.

### US-08 Compare exchange rates
As a sender, I want each rate next to the mid-market rate, so that I can judge it.
- Rates show four decimals with the pair stated. The reference shows its source and time.
- **Done when:** DoD-0.

### US-09 Understand the FX spread
As a sender, I want the spread explained simply, so that I understand a cost nobody labels.
- Shown as a percentage and in cedis, with an explanation one click away.
- A rate above mid-market reads "better than mid-market", never as a minus sign alone.
- **Done when:** DoD-0, and the negative case is unit tested.

### US-10 See the recipient payout
As a sender, I want the cedi amount that arrives, so that I can tell my family.
- The most prominent figure per provider, to the pesewa.
- Matches the provider's own calculator for every recorded observation.
- **Done when:** DoD-0, and an automated test checks each recorded payout.

### US-11 Compare delivery times
As a sender, I want to see how fast each service says it is, so that I can plan.
- Every time is labelled as an estimate, with its conditions.
- **Done when:** DoD-0, and nothing on screen calls an estimate guaranteed.

### US-12 Find the lowest cost
As a sender, I want to know which option costs least and why, so that I can decide quickly.
- States the criterion, the margin over the next option, and who was excluded and why.
- Handles ties, close calls and insufficient data.
- **Done when:** DoD-0, and each outcome is unit tested.

### US-13 Find a same-day option
As a sender in a hurry, I want options that should arrive today, so that I do not gamble on time.
- Only published maximum times qualify. "Unconfirmed" providers are named with the reason.
- **Done when:** DoD-0, including a test close to midnight.

### US-14 See when a quote was recorded
As a sender, I want to know how old each quote is, so that I do not rely on yesterday's rate.
- Date, time, age and a fresh, ageing or stale label, using the thresholds in ASSUMPTIONS D-07.
- When all quotes are stale, a warning appears and recommendations use the past tense.
- **Done when:** DoD-0, and all thresholds are unit tested.

### US-15 See sources and conditions
As a cautious sender, I want to see where figures come from, so that I can check them.
- At least one link per provider, a confidence level, promotions and conditions.
- **Done when:** DoD-0, and links match DATA_SOURCES.

### US-16 Understand missing information
As a sender, I want gaps shown honestly, so that I am not misled.
- "Unable to calculate", "Not published" or "Unconfirmed" with a reason. Never a zero, dash or guess.
- With no reliable answer, the page says so and suggests what to do.
- **Done when:** DoD-0, and shown in the worked examples.

## 8. Non-functional requirements

| Area | Requirement |
|---|---|
| Accuracy | All figures come from one calculation module. Full precision inside, rounded only for display. Cost parts add up to the total within GHS 0.01 |
| Transparency | No figure without a source, time and confidence level |
| Usability | Plain English; financial terms explained where they appear |
| Accessibility | WCAG 2.2 AA. No serious or critical issues in an automated scan of every screen, plus keyboard checks |
| Responsiveness | No horizontal page scrolling from 320 px |
| Performance | Proposed: under 150 KB of compressed JavaScript; recalculation feels instant |
| Maintainability | Data, calculations and interface kept separate. The interface reads quotes through one repository module |
| Freshness | Age calculated from the user's clock, never hard-coded |
| Security and privacy | No accounts, cookies, analytics or personal data. Address parameters are validated. Provider links use HTTPS and pass no referrer |
| Missing data | Handled by type. A missing value cannot reach a calculation as zero |

## 9. User flow

1. Open RemitPair and choose the sending country. Ghana is confirmed as the destination.
2. Enter the total amount and choose the wallet.
3. Select **Compare transfers**. Review details, set the timeframe, choose two or three providers.
4. Select **See comparison**.
5. Read the recommendation for the chosen priority, and the reasons.
6. Scan the table; swap a provider or show only differences.
7. Open the cost breakdown for any provider.
8. Follow a link to the provider's own site. The page states that nothing has been sent.

**Alternative paths:** invalid amount stays on the form; unsupported wallet disables the provider; amount above a limit keeps the provider visible but ineligible; a results address with missing details offers a way back to setup.

## 10. Screens

| Screen | Must contain |
|---|---|
| Landing | Headline, form with countries, amount and wallet, main action, one demonstration of the idea |
| Transfer details | All inputs including timeframe, validation |
| Provider selection | Name, corridor, wallet availability, quote status, reason if unavailable |
| Comparison results | Snapshot notice, priority choice, recommendations, comparison table |
| Cost breakdown | Budget, fee, amount converted, both rates, FX cost, payout, total, plain-language summary |
| Methodology | Formulas, freshness rules, sources, limitations |
| Empty and unavailable | Too few providers, no reliable recommendation, unknown page |
| Mobile comparison | See Design specification, section 8 |

## 11. Data assumptions

| Type | What falls under it |
|---|---|
| Provider-published | Wallet support, limits, delivery wording, promotions |
| Observed | Rates and fees from public calculators; the Xe reference rate |
| Derived | Payouts for amounts between tested points, FX spread, effective cost, age |
| Illustrative | Everything on the Worked examples page |
| Not verified | In-app prices, payment-method effects, quote expiry, actual delivery times |

The most important assumption is that public calculator rates match what a returning customer gets for a mobile wallet (A-01, A-02).

## 12. Risks

| # | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R1 | Wrong exchange rate recorded | Medium | High | Source and time on each quote; automated check against observed payouts; second-person review in production |
| R2 | Hidden fees, such as card surcharges | Medium | High | Say the payment method is not specified; ask users to confirm the final amount at the provider |
| R3 | Outdated quotes | **Certain in the prototype** | High | Snapshot notice, freshness labels, past-tense wording, no "live" language |
| R4 | Wallet route not supported | Low | High | Evidence per wallet; support is modelled as data, not assumed |
| R5 | Delivery estimate read as a promise | Medium | High | "Estimate" on every time; unconfirmed providers excluded from same-day |
| R6 | Promotional price distorts ranking | High | Medium | Promotions shown separately and never ranked |
| R7 | Quotes taken under different conditions | Medium | High | 60-minute comparability rule; same budget; conditions listed |
| R8 | Calculation error | Low | High | One module, unit tests for every scenario, parts must add up |
| R9 | User misreads effective cost, especially when negative | Medium | Medium | Plain-language sentence; usability test before launch |
| R10 | Someone loses money by trusting a comparison | Low | High | Conservative exclusions, clear limits, "check before you send" at the exit point |
| R11 | Reference rate sources disagree | **Observed** | Medium | Name the source; rank on payout, which does not depend on it |
| R12 | Provider objects to use of its data or name | Medium | Medium | No logos, links to sources, legal review before launch |

## 13. Prototype acceptance

The prototype is accepted when all 16 stories meet their criteria, the ten financial scenarios in the brief are covered by automated tests, every observed figure traces to the data register, and known limitations are listed in the README.
