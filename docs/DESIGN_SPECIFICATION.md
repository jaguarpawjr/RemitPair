# RemitPair design specification

## 1. Principles

1. **Lead with what arrives.** The cedi amount is the largest figure for every provider.
2. **One question per row.** Everyone's answer to it sits on the same line.
3. **Say how we know.** Time, source and confidence travel with the numbers.
4. **Colour is a signal.** Most cells are plain. Green marks a best value, amber a caution, red a blocker.
5. **Gaps are information.** "Unable to calculate" always comes with its reason.

## 2. What was borrowed from GSMArena

| GSMArena | RemitPair |
|---|---|
| Items in columns, attributes in rows | The same, with two or three providers |
| Rows grouped by category (Network, Launch, Body) | Overview, Exchange rate, Recipient payout, Delivery, Transparency. Each group folds |
| Swap an item from its own column header | Each header has a selector to change that provider in place |
| Differences found by scanning | A "Show only differences" switch, and one mark on the best value |
| Dense specification text | Short values first; long text moves to conditions rows |

Its branding, colours and layout were not used.

## 3. Signature element: the mid-market line

Observed payouts differ by 0.1% to 2%, so ordinary bars look identical. RemitPair instead draws a centre line for the mid-market rate and plots each provider's distance from it. Right means the recipient gets more than mid-market, left means less. It appears on the landing page and on the results page. Every row also prints its value, so it never relies on colour or position alone.

## 4. Colour

| Token | Hex | Use |
|---|---|---|
| Navy | `#0B1F3A` | Text, header band, primary buttons |
| Emerald | `#047857` | Best values, better than mid-market |
| Emerald tint | `#E4F4EC` | Background of the best cell |
| Muted blue | `#4A6485` | Supporting text |
| Chart blue | `#2F5FA8` | Less than mid-market on the mid-market line. Chosen over muted blue, which was too close to emerald in a colour-vision check |
| Bright emerald | `#34D399` | Logo only, on navy |
| Blue tint | `#E9EFF6` | Neutral information |
| Amber | `#8A5300` on `#FFF1D3` | Ageing quotes, cautions |
| Red | `#B42318` on `#FDEAE7` | Stale quotes, blocked offers, errors |
| Page grey | `#F3F5F8` | Page background |
| Line | `#D8DFE8` | Dividers |
| White | `#FFFFFF` | Working surfaces |

States always carry words as well as colour. No gradients, no glass effects, no drop shadows except on pop-up explanations.

## 5. Typography

Manrope throughout, self-hosted. Figures use tabular numerals so digits align.

| Role | Size | Weight |
|---|---|---|
| Landing headline | 40 to 60 px | 700 |
| Page title | 28 to 36 px | 700 |
| Payout in a column header | 20 to 28 px | 700 |
| Section heading | 20 to 24 px | 700 |
| Table value | 15 px | 600 |
| Body and labels | 15 to 16 px | 400 to 500 |
| Metadata | 13 to 14 px | 500 |

## 6. Components

| Component | States |
|---|---|
| Button | Primary, outlined (provider links), disabled |
| Field, select | Default, focus, invalid with message |
| Choice group (wallet, timeframe, priority) | Selected, unselected, focus |
| Provider option | Selectable, selected, limit reached, unavailable with reason |
| Badge | Neutral, good, caution, problem |
| Info tip | Opens on click or keyboard, closes on Escape |
| Notice | Information, caution, problem |
| Comparison table | Expanded and folded groups, differences only, best-value mark |
| Mid-market line | With values, missing reference |
| Cost breakdown | Complete, unable to calculate |
| Recommendation | Winner, tie, close call, one candidate, none |

## 7. Screens

| Route | Purpose |
|---|---|
| `/` | Explains the product. Form with countries, amount and wallet. Mid-market line for the chosen corridor |
| `/setup` | Transfer details including timeframe, then provider selection |
| `/results` | Recommendations, mid-market line, comparison table, cost breakdown, provider links |
| `/examples` | The same comparison components on fictional data |
| `/methodology` | Formulas, rules, sources and limitations |

Results page, desktop:

```
+--------------------------------------------------------------+
| £200 to MTN Mobile Money, Ghana                 Change details|
| Snapshot notice                                               |
| What matters most?  [Lowest cost] [Need it today]             |
| Answer in a sentence, with reasons and exclusions             |
| Mid-market line                                               |
+---------------+----------------+--------------+---------------+
|               | Taptap Send  v | WorldRemit v | Remitly     v |  sticky
|               | GHS 2,405.00   | GHS 2,400.00 | GHS 2,362.46  |
+---------------+----------------+--------------+---------------+
| Exchange rate                                              -  |
| Provider rate |        12.0250 |      12.0000 |       11.8123 |
+---------------+----------------+--------------+---------------+
```

## 8. Responsive behaviour

| Width | Comparison table |
|---|---|
| 1024 px and up | Label column plus two or three provider columns |
| 640 to 1023 px | Same structure, narrower label column |
| Below 640 px | The label moves above its row so all providers stay visible side by side, with no horizontal scrolling. Long text rows stack, each entry prefixed with the provider name. The header with names and payouts stays pinned |

A horizontally scrolling table was considered and rejected: with a pinned label column, only one provider would fit on a 375 px screen, which defeats a comparison.

## 9. Interaction

- Changing amount, wallet, provider, priority or sort recalculates at once and updates the address.
- Links to providers open in a new tab, name the provider, and state that nothing is sent from RemitPair.
- Motion is limited to the mid-market markers moving when values change, and is off when the system asks for reduced motion.

## 10. Accessibility

Target: WCAG 2.2 AA. Table roles with row and column headers, visible focus, errors tied to fields, result changes announced politely, touch targets of at least 44 px for main controls, and no meaning carried by colour alone.
