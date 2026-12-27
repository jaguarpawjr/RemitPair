# RemitPair product backlog

51 items: 33 P0, 13 P1, 5 P2. Items are listed in **execution order**. Every dependency appears earlier in the list and has the same or higher priority; this was checked by script when the file was produced.

- **P0:** essential for the prototype. **P1:** follows the essential work. **P2:** later.
- **Status** reflects the prototype as of 27 December 2026.
- **DoD-0** is the shared definition of done in [PRD section 7](PRD.md#7-user-stories).
- **B-0, security baseline for every item:** no personal data, no secrets in the code, no cookies or tracking, HTTPS links only.

## Why this order

1. **Terms and evidence first** (A-1 to A-4). Nothing can be compared until routes are verified.
2. **Method before interface** (B-1 to B-8). Recommendations (D-5) are blocked until calculations are validated (B-8).
3. **Design before build** (C-1 to C-5). The mobile layout (C-5) precedes the table build (D-6) and visual QA (E-4).
4. **Independent checks next** (B-9 to A-6). They can change the method, so they come before backend spending.
5. **Backend last** (F-1 onward). It starts with a sourcing and legal decision, not with code.

Worked examples (D-11) are P0 because they are the only place where fees, deductions and missing data can be seen in the interface, so the main tests depend on them.

**Cross-cutting:** accessibility (built into DoD-0, checked in E-3 and E-6), source records (A-3, touched by every data item), and documentation (A-5, repeated at each release).

## Overview

| # | ID | Priority | Item | Depends on | Status |
|---|---|---|---|---|---|
| 1 | [A-1](#a-1) | P0 | Confirm corridor scope | None | Done in prototype |
| 2 | [A-2](#a-2) | P0 | Agree comparison terms | A-1 | Done in prototype |
| 3 | [A-3](#a-3) | P0 | Set up the source register | A-1 | Done in prototype |
| 4 | [A-4](#a-4) | P0 | Verify provider and wallet support | A-1, A-3 | Done in prototype |
| 5 | [B-1](#b-1) | P0 | Define financial calculation rules | A-2 | Done in prototype |
| 6 | [B-2](#b-2) | P0 | Define fee structures | B-1 | Done in prototype |
| 7 | [B-3](#b-3) | P0 | Define the quote data model | B-1, B-2, A-3 | Done in prototype |
| 8 | [B-4](#b-4) | P0 | Choose the reference-rate method | B-1, A-3 | Done in prototype |
| 9 | [B-5](#b-5) | P0 | Define freshness and missing-data rules | B-3, B-4 | Done in prototype |
| 10 | [B-6](#b-6) | P0 | Record provider quotes | A-4, B-3 | Done in prototype |
| 11 | [B-7](#b-7) | P0 | Implement calculation functions | B-1, B-2, B-3 | Done in prototype |
| 12 | [B-8](#b-8) | P0 | Validate financial calculations | B-5, B-6, B-7 | Done in prototype |
| 13 | [C-1](#c-1) | P0 | Set the visual foundation | A-2 | Done in prototype |
| 14 | [C-2](#c-2) | P0 | Design navigation and flow | A-2, C-1 | Done in prototype |
| 15 | [C-3](#c-3) | P0 | Design setup and provider selection | C-2, A-4, B-5 | Done in prototype |
| 16 | [C-4](#c-4) | P0 | Design the comparison and cost breakdown | C-2, B-3, B-5 | Done in prototype |
| 17 | [C-5](#c-5) | P0 | Design the mobile comparison | C-4 | Done in prototype |
| 18 | [D-1](#d-1) | P0 | Set up the application | A-1 | Done in prototype |
| 19 | [D-2](#d-2) | P0 | Implement the data layer | D-1, B-3, B-6 | Done in prototype |
| 20 | [D-3](#d-3) | P0 | Implement transfer configuration | D-1, C-3 | Done in prototype |
| 21 | [D-4](#d-4) | P0 | Implement provider selection | D-2, D-3, C-3 | Done in prototype |
| 22 | [D-5](#d-5) | P0 | Implement evaluation and recommendations | B-8, D-2 | Done in prototype |
| 23 | [D-6](#d-6) | P0 | Implement the comparison table | D-4, D-5, C-4, C-5 | Done in prototype |
| 24 | [D-7](#d-7) | P0 | Implement the cost breakdown | D-5, C-4 | Done in prototype |
| 25 | [D-8](#d-8) | P0 | Show time, sources and freshness | D-6, B-5 | Done in prototype |
| 26 | [D-9](#d-9) | P0 | Add provider links | D-6 | Done in prototype |
| 27 | [D-10](#d-10) | P0 | Build landing and methodology pages | D-3, D-5, C-2 | Done in prototype |
| 28 | [D-11](#d-11) | P0 | Build worked examples | D-6, D-7, D-8 | Done in prototype |
| 29 | [E-1](#e-1) | P0 | Test data and calculation edge cases | D-5, B-8 | Done in prototype |
| 30 | [E-2](#e-2) | P0 | Test main journeys in a browser | D-7, D-8, D-9, D-10, D-11 | Done in prototype |
| 31 | [E-3](#e-3) | P0 | Check accessibility | D-10, D-6, D-11 | Done in prototype |
| 32 | [E-4](#e-4) | P0 | Visual QA in three rounds | E-2, C-5 | Done in prototype |
| 33 | [A-5](#a-5) | P0 | Final documentation check | E-1, E-2, E-3, E-4 | Done in prototype |
| 34 | [B-9](#b-9) | P1 | Independent methodology review | B-8 | Not started |
| 35 | [B-10](#b-10) | P1 | Confirm rates inside provider apps | B-6 | Not started |
| 36 | [B-11](#b-11) | P1 | Find Remitly's US rate threshold | B-6 | Not started |
| 37 | [E-5](#e-5) | P1 | Usability test with senders | E-4 | Not started |
| 38 | [E-6](#e-6) | P1 | Test with screen readers and real phones | E-3, E-4 | Not started |
| 39 | [C-6](#c-6) | P1 | Start from a target payout | B-9, D-7 | Not started |
| 40 | [A-6](#a-6) | P1 | Legal and brand review | A-5 | Not started |
| 41 | [F-1](#f-1) | P1 | Decide how quotes will be obtained | A-6, B-10 | Not started |
| 42 | [F-2](#f-2) | P1 | License a reference-rate feed | B-9, A-6 | Not started |
| 43 | [F-3](#f-3) | P1 | Build quote collection and storage | F-1, F-2 | Not started |
| 44 | [F-4](#f-4) | P1 | Validate incoming quotes | F-3, B-8 | Not started |
| 45 | [F-5](#f-5) | P1 | Schedule refreshes and monitor availability | F-3, F-4 | Not started |
| 46 | [F-6](#f-6) | P1 | Serve quotes to the interface | F-4, F-5 | Not started |
| 47 | [F-7](#f-7) | P2 | Audit trail and corrections | F-6 | Not started |
| 48 | [F-8](#f-8) | P2 | Quote history and typical spreads | F-3, F-4 | Not started |
| 49 | [F-9](#f-9) | P2 | Observed delivery times | F-6, A-6 | Not started |
| 50 | [F-10](#f-10) | P2 | Saved preferences and rate alerts | F-6, A-6 | Not started |
| 51 | [A-7](#a-7) | P2 | Add corridors and payout methods | F-5, F-6 | Not started |

## Workstreams

- **A, Product foundation:** A-1, A-2, A-3, A-4, A-5, A-6, A-7
- **B, Data and financial methodology:** B-1, B-2, B-3, B-4, B-5, B-6, B-7, B-8, B-9, B-10, B-11
- **C, User experience and interface:** C-1, C-2, C-3, C-4, C-5, C-6
- **D, Frontend implementation:** D-1, D-2, D-3, D-4, D-5, D-6, D-7, D-8, D-9, D-10, D-11
- **E, Quality assurance:** E-1, E-2, E-3, E-4, E-5, E-6
- **F, Future backend requirements:** F-1, F-2, F-3, F-4, F-5, F-6, F-7, F-8, F-9, F-10

## Items

### A-1

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Confirm corridor scope** |
| Description | Fix the two corridors, currencies and the single destination. |
| Acceptance criteria | UK to Ghana (GBP) and US to Ghana (USD) are recorded as the only corridors; bank and cash payouts are listed as out of scope. |
| Dependencies | None |
| Data considerations | Currency codes follow ISO 4217. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | PRD section 5 agreed. |
| Status | Done in prototype |

### A-2

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Agree comparison terms** |
| Description | Define budget, amount converted, payout, benchmark, FX spread and effective cost once. |
| Acceptance criteria | Each term has one meaning in PRD, code and interface; no synonyms on screen. |
| Dependencies | A-1 |
| Data considerations | Terms name their unit and currency. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | PRD section 6 and the methodology page match. |
| Status | Done in prototype |

### A-3

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Set up the source register** |
| Description | Define the evidence rules: URL, time, amount, rate, fee, payout, delivery, conditions, gaps. |
| Acceptance criteria | Every observation can be traced; labels for observed, published, derived, illustrative and not verified are defined. |
| Dependencies | A-1 |
| Data considerations | No figure enters the app without a register entry. |
| Security considerations | Collect public pages only. No logins, private APIs or personal details. |
| Definition of done | DATA_SOURCES template complete. |
| Status | Done in prototype |

### A-4

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Verify provider and wallet support** |
| Description | Check four providers against two corridors and three wallets using official pages. |
| Acceptance criteria | Each of the 24 combinations has evidence or is marked unverified; renamed networks are noted. |
| Dependencies | A-1, A-3 |
| Data considerations | Support is stored per provider and wallet, never implied. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | Evidence table complete and reviewed. |
| Status | Done in prototype |

### B-1

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Define financial calculation rules** |
| Description | Specify the formulas for payout, benchmark, effective cost and its parts. |
| Acceptance criteria | Parts add up to the total; the negative case is defined; a worked example is included. |
| Dependencies | A-2 |
| Data considerations | Full precision inside, rounding only for display. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | PRD section 6.2 reviewed. Finance review still open (B-9). |
| Status | Done in prototype |

### B-2

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Define fee structures** |
| Description | Model fixed and percentage fees, added or deducted. |
| Acceptance criteria | Both structures leave the sender spending exactly the budget; unknown is distinct from zero. |
| Dependencies | B-1 |
| Data considerations | Unknown fee is null, never 0. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | Rules documented and typed. |
| Status | Done in prototype |

### B-3

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Define the quote data model** |
| Description | Types for quote, fee, rate bands, limits, delivery, sources and confidence. |
| Acceptance criteria | All fields in brief section 6.1 exist; missing values are explicit; rates are tied to tested amounts. |
| Dependencies | B-1, B-2, A-3 |
| Data considerations | Observation time in UTC, ISO 8601. |
| Security considerations | The model holds no personal data. |
| Definition of done | Types compile in strict mode. |
| Status | Done in prototype |

### B-4

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Choose the reference-rate method** |
| Description | Select a mid-market source and rules for when it may be used. |
| Acceptance criteria | Source named and timestamped; checked against two others; the 60-minute rule is defined. |
| Dependencies | B-1, A-3 |
| Data considerations | Disagreement between sources is recorded. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | DATA_SOURCES section 3 complete. |
| Status | Done in prototype |

### B-5

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Define freshness and missing-data rules** |
| Description | Set the fresh, ageing and stale thresholds and the reason shown for each gap. |
| Acceptance criteria | Thresholds documented as proposals; every gap maps to one message; no gap becomes a number. |
| Dependencies | B-3, B-4 |
| Data considerations | Age comes from the user's clock. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | PRD section 6.3 matches the code. |
| Status | Done in prototype |

### B-6

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Record provider quotes** |
| Description | Observe both corridors for all four providers at several amounts within a short period. |
| Acceptance criteria | At least three providers per corridor; all quotes within 60 minutes; gaps recorded. |
| Dependencies | A-4, B-3 |
| Data considerations | Recorded 27 Dec 2026, 15:08 to 15:10 UTC. |
| Security considerations | Respect site terms; low request volume. |
| Definition of done | Register and data file agree. |
| Status | Done in prototype |

### B-7

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Implement calculation functions** |
| Description | One pure module for amount converted, payout and cost breakdown. |
| Acceptance criteria | No interface code does arithmetic on money; missing reference returns null costs. |
| Dependencies | B-1, B-2, B-3 |
| Data considerations | Inputs come only from structured quotes. |
| Security considerations | Rejects unvalidated input upstream. |
| Definition of done | Unit tests pass (B-8). |
| Status | Done in prototype |

### B-8

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Validate financial calculations** |
| Description | Automated tests for the ten scenarios in the brief and every recorded payout. |
| Acceptance criteria | Ten scenarios covered; recorded payouts match provider calculators to the pesewa; parts sum to the total. |
| Dependencies | B-5, B-6, B-7 |
| Data considerations | Expected values copied from observations, not from the code. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | All tests pass. |
| Status | Done in prototype |

### C-1

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Set the visual foundation** |
| Description | Colours, type, spacing and state rules. |
| Acceptance criteria | Text contrast meets WCAG AA; chart colours pass a colour-vision check; tabular figures in tables. |
| Dependencies | A-2 |
| Data considerations | Not applicable. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | DESIGN_SPECIFICATION sections 4 to 6 complete. |
| Status | Done in prototype |

### C-2

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Design navigation and flow** |
| Description | Landing, setup, results, examples, methodology. |
| Acceptance criteria | Every story maps to a screen; every screen has a way forward and back. |
| Dependencies | A-2, C-1 |
| Data considerations | Not applicable. |
| Security considerations | Say clearly where the user leaves RemitPair. |
| Definition of done | PRD sections 9 and 10 agree. |
| Status | Done in prototype |

### C-3

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Design setup and provider selection** |
| Description | Form, validation, provider list and its unavailable states. |
| Acceptance criteria | All field states designed; two-to-three rule explained; reasons shown for unavailable providers. |
| Dependencies | C-2, A-4, B-5 |
| Data considerations | Shows quote status per provider. |
| Security considerations | Collects no personal data. |
| Definition of done | States listed in the design specification. |
| Status | Done in prototype |

### C-4

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Design the comparison and cost breakdown** |
| Description | Column and row structure, five groups, best-value marks, breakdown. |
| Acceptance criteria | Same row order for all; gaps shown in words; at most one kind of highlight per row. |
| Dependencies | C-2, B-3, B-5 |
| Data considerations | Every value shows its unit. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | Design specification section 7 complete. |
| Status | Done in prototype |

### C-5

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Design the mobile comparison** |
| Description | A layout for small screens, not a shrunken table. |
| Acceptance criteria | Three providers visible at 375 px with no sideways scrolling; names and payouts stay pinned. |
| Dependencies | C-4 |
| Data considerations | Not applicable. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | Reviewed before final visual QA (E-4). |
| Status | Done in prototype |

### D-1

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Set up the application** |
| Description | React, TypeScript, Vite, Tailwind, lint and tests. |
| Acceptance criteria | Type check, lint, test and build commands work from a clean install. |
| Dependencies | A-1 |
| Data considerations | Not applicable. |
| Security considerations | Few dependencies; lock file committed with the code. |
| Definition of done | README instructions work. |
| Status | Done in prototype |

### D-2

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Implement the data layer** |
| Description | Quotes, providers and reference rates behind one repository module. |
| Acceptance criteria | The interface never imports quote files directly. |
| Dependencies | D-1, B-3, B-6 |
| Data considerations | Swapping the source needs changes in one file. |
| Security considerations | No secrets in the bundle. |
| Definition of done | Type check passes. |
| Status | Done in prototype |

### D-3

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Implement transfer configuration** |
| Description | Country, amount, wallet and timeframe, held in the page address. |
| Acceptance criteria | US-01 to US-04 pass; unknown address values fall back safely. |
| Dependencies | D-1, C-3 |
| Data considerations | Amount limited to the tested range, 20 to 2,000. |
| Security considerations | Address values are checked against known lists and rendered as text. |
| Definition of done | DoD-0. |
| Status | Done in prototype |

### D-4

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Implement provider selection** |
| Description | Pick two or three, with status and reasons. |
| Acceptance criteria | US-05 passes. |
| Dependencies | D-2, D-3, C-3 |
| Data considerations | Support comes from the provider catalogue. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | DoD-0. |
| Status | Done in prototype |

### D-5

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Implement evaluation and recommendations** |
| Description | Eligibility, lowest cost, need it today and highest payout. |
| Acceptance criteria | US-12, US-13 and US-16 pass, including ties, close calls, one candidate and none. |
| Dependencies | B-8, D-2 |
| Data considerations | Promotions never affect ranking. |
| Security considerations | No paid placement. |
| Definition of done | Unit tests cover each outcome. |
| Status | Done in prototype |

### D-6

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Implement the comparison table** |
| Description | Side-by-side table with folding groups, differences only, sorting and swapping. |
| Acceptance criteria | US-06 to US-11 pass. |
| Dependencies | D-4, D-5, C-4, C-5 |
| Data considerations | All values derive from evaluated quotes. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | DoD-0. |
| Status | Done in prototype |

### D-7

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Implement the cost breakdown** |
| Description | Step-by-step figures and a plain sentence for each provider. |
| Acceptance criteria | US-09 and US-10 pass; figures equal those in the table. |
| Dependencies | D-5, C-4 |
| Data considerations | Uses the same evaluation as the table. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | DoD-0. |
| Status | Done in prototype |

### D-8

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Show time, sources and freshness** |
| Description | Snapshot notice, labels, source links and past-tense wording. |
| Acceptance criteria | US-14 and US-15 pass. |
| Dependencies | D-6, B-5 |
| Data considerations | Age updates every minute. |
| Security considerations | Links are HTTPS, open separately and pass no referrer. |
| Definition of done | DoD-0. |
| Status | Done in prototype |

### D-9

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Add provider links** |
| Description | Leave for the official site from the results page. |
| Acceptance criteria | Links go to the right corridor page; the page says nothing was sent. |
| Dependencies | D-6 |
| Data considerations | URLs come from the catalogue. |
| Security considerations | No tracking parameters. |
| Definition of done | DoD-0. |
| Status | Done in prototype |

### D-10

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Build landing and methodology pages** |
| Description | Explain the product and publish the method. |
| Acceptance criteria | Headline, form and action visible at 1280 px; formulas and limits published. |
| Dependencies | D-3, D-5, C-2 |
| Data considerations | The demonstration uses recorded quotes and says so. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | DoD-0. |
| Status | Done in prototype |

### D-11

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Build worked examples** |
| Description | Show situations absent from the observed data with fictional providers. |
| Acceptance criteria | Six examples; clearly labelled fictional; no real provider names. |
| Dependencies | D-6, D-7, D-8 |
| Data considerations | Kept in a separate file with a fixed clock. |
| Security considerations | Must not be mistaken for real offers. |
| Definition of done | DoD-0. |
| Status | Done in prototype |

### E-1

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Test data and calculation edge cases** |
| Description | Limits, unknown fees, rate gaps, old quotes, midnight in Ghana. |
| Acceptance criteria | Every problem code is produced by at least one test. |
| Dependencies | D-5, B-8 |
| Data considerations | Uses real and fictional data. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | All tests pass. |
| Status | Done in prototype |

### E-2

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Test main journeys in a browser** |
| Description | Automated checks from landing to provider link, plus bad input. |
| Acceptance criteria | All journeys pass against the production build with no console errors. |
| Dependencies | D-7, D-8, D-9, D-10, D-11 |
| Data considerations | The clock is fixed so results repeat. |
| Security considerations | Malformed addresses are tested. |
| Definition of done | Suite passes in Chrome. |
| Status | Done in prototype |

### E-3

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Check accessibility** |
| Description | Automated scan of all screens plus keyboard checks. |
| Acceptance criteria | No violations reported by axe at four widths; main flow works by keyboard. |
| Dependencies | D-10, D-6, D-11 |
| Data considerations | Not applicable. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | Scan passes. Screen-reader testing is E-6. |
| Status | Done in prototype |

### E-4

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Visual QA in three rounds** |
| Description | Inspect every screen at phone, tablet and desktop sizes, fix, inspect again. |
| Acceptance criteria | No overflow at 320, 375, 768 and 1280 px; issues found are fixed or listed. |
| Dependencies | E-2, C-5 |
| Data considerations | Not applicable. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | Remaining issues listed in the README. |
| Status | Done in prototype |

### A-5

| Field | |
|---|---|
| Priority | P0 |
| Backlog item | **Final documentation check** |
| Description | Make all documents match the built product. |
| Acceptance criteria | File names, rules, thresholds and limits agree across documents and code. |
| Dependencies | E-1, E-2, E-3, E-4 |
| Data considerations | Figures traced to the register. |
| Security considerations | No personal data in documents. |
| Definition of done | Owner sign-off. |
| Status | Done in prototype |

### B-9

| Field | |
|---|---|
| Priority | P1 |
| Backlog item | **Independent methodology review** |
| Description | A finance reviewer checks formulas, reference choice and thresholds. |
| Acceptance criteria | D-03 to D-11 in ASSUMPTIONS are confirmed or changed. |
| Dependencies | B-8 |
| Data considerations | Review covers negative cost and reference disagreement. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | Decisions recorded. |
| Status | Not started |

### B-10

| Field | |
|---|---|
| Priority | P1 |
| Backlog item | **Confirm rates inside provider apps** |
| Description | Compare public calculator rates with logged-in quotes for each wallet and payment method. |
| Acceptance criteria | A-01 to A-03 confirmed or corrected for every provider. |
| Dependencies | B-6 |
| Data considerations | Record payment method and wallet for each quote. |
| Security considerations | Use test-team accounts; never store credentials or personal data in the repository. |
| Definition of done | Register updated. |
| Status | Not started |

### B-11

| Field | |
|---|---|
| Priority | P1 |
| Backlog item | **Find Remitly's US rate threshold** |
| Description | Test amounts from $100 to $199. |
| Acceptance criteria | The gap in rate bands is closed or explained. |
| Dependencies | B-6 |
| Data considerations | Same session as a new reference rate. |
| Security considerations | Public calculator only. |
| Definition of done | Data file, tests and register updated. |
| Status | Not started |

### E-5

| Field | |
|---|---|
| Priority | P1 |
| Backlog item | **Usability test with senders** |
| Description | Moderated sessions with 8 to 10 people who send money to Ghana. |
| Acceptance criteria | Metrics in PRD section 4 are measured; "effective cost" and "better" wording tested. |
| Dependencies | E-4 |
| Data considerations | Notes are anonymised. |
| Security considerations | Consent obtained; recordings deleted after analysis. |
| Definition of done | Findings turned into backlog items. |
| Status | Not started |

### E-6

| Field | |
|---|---|
| Priority | P1 |
| Backlog item | **Test with screen readers and real phones** |
| Description | NVDA, VoiceOver and TalkBack; Safari, Firefox and a low-cost Android phone. |
| Acceptance criteria | Table headers are announced properly; main flow completes on each. |
| Dependencies | E-3, E-4 |
| Data considerations | Not applicable. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | Issues fixed or logged. |
| Status | Not started |

### C-6

| Field | |
|---|---|
| Priority | P1 |
| Backlog item | **Start from a target payout** |
| Description | Let a sender enter the cedis needed and see the budget each provider requires. |
| Acceptance criteria | Results agree with the forward calculation within GHS 0.01. |
| Dependencies | B-9, D-7 |
| Data considerations | Respects rate bands and limits. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | DoD-0 and unit tests. |
| Status | Not started |

### A-6

| Field | |
|---|---|
| Priority | P1 |
| Backlog item | **Legal and brand review** |
| Description | Provider names, data use, regulatory position and the RemitPair name. |
| Acceptance criteria | Written advice on each point before any public launch. |
| Dependencies | A-5 |
| Data considerations | Covers terms of use for quote collection and rate sources. |
| Security considerations | Covers privacy notices. |
| Definition of done | Decisions recorded in ASSUMPTIONS. |
| Status | Not started |

### F-1

| Field | |
|---|---|
| Priority | P1 |
| Backlog item | **Decide how quotes will be obtained** |
| Description | Choose between partner APIs, licensed data and permitted collection. |
| Acceptance criteria | Coverage, cost, reliability and legal position compared; one approach chosen. |
| Dependencies | A-6, B-10 |
| Data considerations | Must supply fee, rate, wallet, method and time. |
| Security considerations | Third-party access agreements reviewed. |
| Definition of done | Decision recorded. |
| Status | Not started |

### F-2

| Field | |
|---|---|
| Priority | P1 |
| Backlog item | **License a reference-rate feed** |
| Description | Replace the recorded Xe rate with a contracted feed and a fallback. |
| Acceptance criteria | Rates arrive at least hourly; an alert fires if sources differ by over 0.5%. |
| Dependencies | B-9, A-6 |
| Data considerations | Store source and time with every rate. |
| Security considerations | Keys held on the server only. |
| Definition of done | Monitored in a test environment. |
| Status | Not started |

### F-3

| Field | |
|---|---|
| Priority | P1 |
| Backlog item | **Build quote collection and storage** |
| Description | A service that collects, validates and stores quotes. |
| Acceptance criteria | Every quote stored unchanged with source and time; failures never overwrite good data. |
| Dependencies | F-1, F-2 |
| Data considerations | Append-only history. |
| Security considerations | Secrets in a managed store; least-privilege access. |
| Definition of done | Runs for two weeks within agreed error rates. |
| Status | Not started |

### F-4

| Field | |
|---|---|
| Priority | P1 |
| Backlog item | **Validate incoming quotes** |
| Description | Automatic checks before a quote is published. |
| Acceptance criteria | Implausible rates are held for review; payouts are recalculated and compared. |
| Dependencies | F-3, B-8 |
| Data considerations | Reuses the calculation module and its tests. |
| Security considerations | Rejects malformed provider data. |
| Definition of done | Test set of bad quotes is fully caught. |
| Status | Not started |

### F-5

| Field | |
|---|---|
| Priority | P1 |
| Backlog item | **Schedule refreshes and monitor availability** |
| Description | Refresh by corridor and detect providers or wallets going offline. |
| Acceptance criteria | Quotes under one hour old at an agreed rate; outages shown to users. |
| Dependencies | F-3, F-4 |
| Data considerations | Uses the freshness rules in B-5. |
| Security considerations | Rate limits respected. |
| Definition of done | Alerts tested. |
| Status | Not started |

### F-6

| Field | |
|---|---|
| Priority | P1 |
| Backlog item | **Serve quotes to the interface** |
| Description | An API behind the existing repository module. |
| Acceptance criteria | The interface changes only in the repository and loading states; stale data is labelled. |
| Dependencies | F-4, F-5 |
| Data considerations | Response carries time, source and confidence. |
| Security considerations | Input validation, rate limiting, HTTPS. |
| Definition of done | Contract tests pass. |
| Status | Not started |

### F-7

| Field | |
|---|---|
| Priority | P2 |
| Backlog item | **Audit trail and corrections** |
| Description | Reproduce what a user was shown, and correct mistakes openly. |
| Acceptance criteria | Any past comparison can be rebuilt; corrections are published. |
| Dependencies | F-6 |
| Data considerations | Retention period defined. |
| Security considerations | Logs hold no personal data. |
| Definition of done | Drill completed. |
| Status | Not started |

### F-8

| Field | |
|---|---|
| Priority | P2 |
| Backlog item | **Quote history and typical spreads** |
| Description | Show whether a provider is usually competitive. |
| Acceptance criteria | At least 30 days of data before display; method published. |
| Dependencies | F-3, F-4 |
| Data considerations | Gaps in history shown. |
| Security considerations | None beyond the baseline (B-0). |
| Definition of done | DoD-0. |
| Status | Not started |

### F-9

| Field | |
|---|---|
| Priority | P2 |
| Backlog item | **Observed delivery times** |
| Description | Collect real arrival times and show them separately from estimates. |
| Acceptance criteria | Sample size and period shown; never mixed with advertised times. |
| Dependencies | F-6, A-6 |
| Data considerations | Consent-based reports or test transfers. |
| Security considerations | Personal data minimised. |
| Definition of done | Privacy review passed. |
| Status | Not started |

### F-10

| Field | |
|---|---|
| Priority | P2 |
| Backlog item | **Saved preferences and rate alerts** |
| Description | Optional saved corridor, wallet and alerts. |
| Acceptance criteria | Works without an account where possible; easy to delete. |
| Dependencies | F-6, A-6 |
| Data considerations | Stores only what the alert needs. |
| Security considerations | Encryption, consent and deletion. |
| Definition of done | Security review passed. |
| Status | Not started |

### A-7

| Field | |
|---|---|
| Priority | P2 |
| Backlog item | **Add corridors and payout methods** |
| Description | Extend to other countries, bank deposit and cash pickup. |
| Acceptance criteria | Each new route passes the same evidence and calculation checks. |
| Dependencies | F-5, F-6 |
| Data considerations | Provider support verified per route. |
| Security considerations | Regulatory check per country. |
| Definition of done | Register and tests extended. |
| Status | Not started |
