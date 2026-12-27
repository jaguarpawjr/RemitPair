# RemitPair

**Compare the real cost. Know what arrives. Choose with confidence.**

RemitPair compares money-transfer services for people sending money from the United Kingdom or United States to mobile wallets in Ghana. For one budget, it shows what each provider would deliver, what the transfer costs against the mid-market rate, how fast the provider says it is, and where every figure came from.

> **This is a frontend prototype.** It does not send money. Its quotes were recorded from public provider pages on 27 December 2026 and are never refreshed. Do not use it to choose a provider today.

## Run it

Requires Node.js 22 or later.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Type checks and builds to `dist/` |
| `npm run preview` | Serves the build |
| `npm run typecheck`, `npm run lint` | Static checks |
| `npm test` | Unit tests for calculations, rules and recorded data |
| `npm run test:e2e` | Browser checks against the build. Run `npm run build` first. Uses installed Chrome, or Edge with `E2E_CHANNEL=msedge`. Saves screenshots to `e2e/screenshots/` |

**Windows:** if Vitest stops with "Cannot read properties of undefined (reading 'config')", the terminal probably opened the folder with a lowercase drive letter, as Git Bash does. Run `npm test` from PowerShell with an uppercase path, such as `C:\...`.

**Hosting:** the app uses normal page addresses, so the host must serve `index.html` for unknown paths.

## Technology

React, TypeScript, Vite, Tailwind CSS, React Router and the Manrope typeface (self-hosted). Tests use Vitest, Playwright and axe.

## Structure

| Folder | Contents |
|---|---|
| `src/domain/` | Calculations, eligibility, recommendations, freshness, formatting. No interface code |
| `src/data/` | Providers, recorded quotes, fictional examples. `repository.ts` is the only door the interface uses to reach real quotes |
| `src/state/` | Comparison settings, held in the page address |
| `src/components/`, `src/pages/` | Interface |
| `e2e/` | Browser checks |

A backend would replace the functions in `src/data/repository.ts`. They are synchronous today, so loading and error states would also need adding.

## Documentation

| Document | Read it for |
|---|---|
| [Product requirements](docs/PRD.md) | Problem, personas, stories, methodology, risks |
| [Product backlog](docs/PRODUCT_BACKLOG.md) | Prioritised work with dependencies and status |
| [Data sources](docs/DATA_SOURCES.md) | Evidence for every figure, and what could not be verified |
| [Design specification](docs/DESIGN_SPECIFICATION.md) | Visual system, screens, responsive behaviour |
| [Assumptions and decisions](docs/ASSUMPTIONS.md) | Choices made, and which need human review |

## Known limitations

- Rates come from public calculators. Prices after login may differ.
- Three of the four calculators do not confirm the rate for a chosen wallet type and network.
- Remitly's US rate between $99 and $200 is unknown, so it shows "Unable to calculate" there.
- Payment method is not modelled. Card surcharges may apply.
- Delivery times are advertised, not measured.
- Personas and wording have not been tested with users.
- Tested in desktop Chrome at phone, tablet and desktop widths. Not tested in Safari or Firefox, on real phones, or with a screen reader.
