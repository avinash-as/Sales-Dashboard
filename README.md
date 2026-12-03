# Cloud Hospital India — Sales Dashboard

Interactive admin dashboard for November 2026 sales (synthetic commercial data only — no patient or clinical data).
React 18 + Vite, functional components with hooks, CSS Modules, Airbnb ESLint config. One runtime dependency beyond React: `prop-types` (required by the Airbnb `react/prop-types` rule).

## Setup

Node.js 20 or 22 and npm.

```bash
npm install
npm run api      # terminal 1 – local API on http://127.0.0.1:4174
npm run dev      # terminal 2 – Vite dev server (proxies /api to the API)
npm run lint     # Airbnb lint (must exit 0)
npm run build    # production build
npm run preview  # serve the build (keep the API running)
```

## Features

- 4 summary cards (Paid revenue, Transactions, Paid, Pending) computed by `/api/summary` over **all** records — never affected by table filters.
- Transactions table showing every field (ID, service, channel, date, status, amount).
- Case-insensitive search by ID or service; Status filter (All/Paid/Pending/Refunded); Channel filter (All/Online/Partner/Desk); filters combine as an intersection.
- Sort by Date (chronological) and Amount (numeric), ascending/descending; ties break by ID for a stable order.
- Pagination, 10 rows per page; any search/filter/sort change returns to page 1.
- Loading, empty, error and Retry states, independently for the summary and the transactions endpoints.
- Sidebar navigation (Sales overview / Transactions) jumps to the sections; on narrow screens it becomes a horizontal tab bar.
- Responsive: 4 cards ≥1100px, 2 cards on tablet/mobile (1 below 340px), stacked table rows below 640px, no page-level horizontal overflow.

## Component architecture

```
src/
  App.jsx                      composes the page, owns scenario + nav state, calls useApi twice
  hooks/
    useApi.js                  fetch + status machine + abort + retry
    useTransactionView.js      search/filter/sort/page state and derived rows
  utils/
    transactions.js            pure filter / sort / paginate functions, option lists, PAGE_SIZE
    format.js                  ₹ and count formatting
    scenario.js                ?scenario= helpers (development test switch)
  components/
    Header, Sidebar            76px header, ~220px sidebar
    SummaryGrid, SummaryCard   metric grid (switches loading / error / cards)
    TransactionsPanel          switches loading / error / (filters + table + pagination + empty)
    TransactionFilters, FilterField   search + 2 selects (+ mobile-only sort select)
    TransactionTable, SortHeader      semantic table, aria-sort sort buttons
    Pagination
    LoadingState, EmptyState, ErrorState, StatusBox   shared feedback UI
    DevScenarioSwitch          development-only scenario dropdown
```

Each component has its own `*.module.css`; `App.module.css` holds only global resets and layout.
Filtering, sorting and paging logic lives in pure functions (`utils/transactions.js`) so it is independent of React.

## API integration

- Relative paths only (`/api/summary`, `/api/transactions`) through the Vite proxy (`vite.config.js`, dev and preview).
- `useApi(path, scenario)` returns `{ status: 'loading' | 'success' | 'error', data, error, retry }`.
- The two endpoints are requested in parallel and tracked independently, so one failing does not blank the other.
- Non-2xx responses (e.g. the 503 `error` scenario) become an error state with the HTTP status in the message.
- **Test scenarios:** append `?scenario=normal|slow|empty|error` to the page URL (e.g. `http://localhost:5173/?scenario=slow`); it is forwarded to both API calls. Under `npm run dev` a "Dev test scenario" dropdown also appears (guarded by `import.meta.env.DEV`, so it is absent from production builds).

## Loading, empty and error handling

- **Loading:** spinner + text in a `role="status"` region (summary and table separately).
- **Empty:** cards show zeros; the table area shows "No transactions found" (message differs for "API returned nothing" vs "filters match nothing").
- **Error:** `role="alert"` message with a **Retry** button that re-runs only the failed request. No crash, no uncaught exception.
- **Stale requests:** every request has an `AbortController`; changing scenario, retrying or unmounting aborts the previous request and `AbortError` is ignored, so an old response can never overwrite newer state.

## Accessibility

Labelled search and selects (`<label htmlFor>`), real `<table>` with caption, `scope` and `aria-sort`, sort controls are `<button>`s, visible `:focus-visible` outlines, "N transactions found" announced via `aria-live="polite"`, errors via `role="alert"`, decorative logo has empty `alt`, `prefers-reduced-motion` respected.

## Performance decisions

- Filter → sort → paginate chained in `useMemo`, each stage depending only on its own inputs (changing page does not re-filter or re-sort).
- Only 10 rows are in the DOM at any time.
- Client-side filtering is appropriate here: the API returns the full 120-row set in one call, so there are no per-keystroke requests (and no debounce needed).
- No UI/state/data libraries: production bundle ≈156 kB JS (≈50 kB gzip) + 7.5 kB CSS.
- Pure CSS layout (grid/flex, media queries); no layout JavaScript.

## Design notes / assumptions

- Palette, header height, sidebar width, radius and spacing follow `API_AND_DESIGN_SPEC.md`; the supplied `logo.svg` is used in the header and as the favicon.
- The reference table merges "Date / Status" into one column; this build uses separate Channel, Date and Status columns so every field is visible and Date is independently sortable.
- Default sort is Date ascending (matches the reference order).
- Currency uses `en-US` digit grouping to match the reference (`₹121,950`).

## Verification

See `Completed_TEST_MATRIX.csv` and `COMPLETION_NOTE.txt` in the submission folder. States were exercised with the scenario URLs (slow/empty/error) and Playwright (Chromium) at 1440 / 768 / 390 px.

---
# Fresh Commit
This commit represents the current state of the Cloud Hospital Dashboard project after all fixes and Vercel configuration.