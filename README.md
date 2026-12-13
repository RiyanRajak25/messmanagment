<div align="center">

<a href="#five-rbac-command-consoles">
  <img src="./assets/readme/hero.png" width="100%" alt="HIMRASAD — Institutional Mess and Ration Supply Command hero banner with live Station HQ and Central Depot UI screenshots" />
</a>

<br />

<img src="./assets/readme/typing-tagline.gif" width="88%" alt="5 RBAC Portals | Derived Stock Ledger | Seasonal ARIMA Forecast" />

<br />
<br />

<img src="./assets/readme/badges.svg" width="82%" alt="React 18.3, TypeScript 5.5, Vite 5.4, MSW v2.4, and Vitest 38 Passing" />

<br />

**[Consoles](#five-rbac-command-consoles)** · **[Architecture](#derived-stock-ledger--closed-loop-flow)** · **[Seed Telemetry](#ration-scale-catalog--monthly-grant-caps)** · **[Ledger Math](#zero-override-balance-math--test-gate)** · **[Quick Start](#run-locally-switch-roles--explore-demo)** · **[Brand Guide](./BRAND_README.md)**

</div>

<img src="./assets/readme/wave-divider.gif" width="100%" alt="HIMRASAD Himalayan contour wave divider" />

**HIMRASAD** (`messmunch`) is a role-partitioned institutional mess and ration supply management command built with React, TypeScript, Tailwind CSS, Recharts, and Mock Service Worker (MSW). Every stock balance is mathematically computed from append-only receipts, mess issues, consumption draws, and audited write-offs across **3 dining messes (980 capacity)**, **31 scaled commodities**, and **5 certified vendors**.

<br />

<p align="center">
  <img src="./assets/readme/bento-capabilities.svg" width="100%" alt="HIMRASAD six operational guarantees across RBAC, ledger derivation, wizards, ARIMA forecasting, security controls, and MSW sandbox" />
</p>

> [!NOTE]
> **Frontend Simulation Boundary:** By default in `vite dev`, requests to `/api/*` are intercepted by **Mock Service Worker (MSW)** (`src/mocks/handlers.ts`) with simulated latency (`150–350 ms`) and persisted in `localStorage` via `StorageEngine` (`messmunch_db_v1`). The sample quick-role switcher and client-side route guards demonstrate RBAC flows and **do not constitute production backend authentication**. See [`src/config/runtime.ts`](./src/config/runtime.ts) and [`SYSTEM_MANUAL.md`](./SYSTEM_MANUAL.md).

---

<a id="five-rbac-command-consoles"></a>
<p align="center">
  <img src="./assets/readme/section-01.svg" width="100%" alt="01 · Portal Walkthrough — Five RBAC Command Consoles" />
</p>

<p align="center">
  <img src="./assets/readme/showcase-wall.png" width="100%" alt="Captured HIMRASAD screens showing Login, ARIMA Forecast, Stock Transaction Ledger, Daily Meal Draw, Accounts Desk, and Contractor Portal" />
</p>

| Appointment / Role Key | Demo Persona (`/login`) | Service Email | Route Scope | Core Capabilities |
| :--- | :--- | :--- | :--- | :--- |
| **Station Administrator** (`administrator`) | Rajesh Verma | `admin@messmunch.edu` | `/admin/*` | Mess capacity directory, 5 suppliers, 31-SKU catalog, personnel, audit log, Seasonal ARIMA forecast |
| **Central Store Keeper** (`store_keeper`) | Ramesh Patel | `storekeeper@messmunch.edu` | `/store/*` | Raise PO indents, receive consignments with over-delivery checks, issue to messes, adjustments, permanent ledger |
| **Mess Manager** (`mess_manager`) | Pooja Singh | `falcon.manager@messmunch.edu` | `/mess/*` | Daily diner muster & ration draw (row-scoped to assigned mess), unit pantry stock, daily menu, feedback |
| **Finance Officer** (`finance_staff`) | Amit Sharma | `finance@messmunch.edu` | `/finance/*` | Sanctioned monthly grant caps, PO financial reconciliation, supplier payouts, fiscal audit trail |
| **Provisions Supplier** (`vendor`) | Kisan Agro Products Ltd. | `vendor@kisanagro.in` | `/vendor/*` | Awarded indents, dispatch & gate-pass readiness, SLA delivery scorecard |

Additional standalone UI routes documented directly in [`src/App.tsx`](./src/App.tsx): **`/brand`** ([Living Brand Spec](./BRAND_README.md) with interactive `AltitudeGauge` & WCAG contrast matrix) and **`/design-system`** (UI primitive showcase inside `AppShell`).

---

<a id="derived-stock-ledger--closed-loop-flow"></a>
<p align="center">
  <img src="./assets/readme/section-02.svg" width="100%" alt="02 · Architecture — Derived Stock Ledger & Closed-Loop Flow" />
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/arch-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/arch-light.svg" />
    <img src="./assets/readme/arch-dark.svg" width="100%" alt="HIMRASAD system architecture from 5 RBAC portals through AuthContext, Security Suite, and MSW Worker to StorageEngine derived ledger" />
  </picture>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/supply-flow-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/supply-flow-light.svg" />
    <img src="./assets/readme/supply-flow-dark.svg" width="100%" alt="Seven-step closed-loop supply chain from Raise Indent and Supplier Dispatch through Receipt, Issue to Mess, Meal Draw, Finance Audit, and Demand Forecast" />
  </picture>
</p>

<details>
<summary>Inspect repository module layout &amp; route tree</summary>

```text
mess management/
├── public/brand/              # Canonical vector crest, dark/light lockups, tokens, and valley assets
├── src/
│   ├── api/client.ts          # Typed fetch wrapper targeting configured /api base URL
│   ├── components/            # AltitudeGauge, PantryJar, ExpiryMeter, PortionStepper, CommandPalette, shell/*
│   ├── config/runtime.ts      # VITE_API_BASE_URL & VITE_USE_MOCK_API runtime switch
│   ├── context/AuthContext.tsx# 8h demo JWT expiry, 15m inactivity auto-lockout, quick role switcher
│   ├── mocks/
│   │   ├── handlers.ts        # MSW v2 REST handlers with 150–350 ms simulated latency
│   │   ├── seedData.ts        # 3 messes, 6 users, 5 vendors, 31 items, 4 POs, 29 ledger txs, 3 budgets
│   │   └── storage.ts         # StorageEngine localStorage persistence & derived balance evaluators
│   ├── pages/                 # Login, BrandPage (/brand), DesignSystem (/design-system), Forbidden, NotFound
│   ├── roles/                 # admin/*, storekeeper/*, messmanager/*, finance/*, vendor/*
│   ├── utils/security.ts      # sanitizeInput, sanitizePayload, maskSensitive, SecurityRateLimiter, CSRF & audit logs
│   └── test/                  # 7 Vitest suites (38 tests covering auth, roles, storage, security, runtime)
├── BRAND_README.md            # Token colors, WCAG AAA contrast rules, and logo swap guide
├── DEMO_SCRIPT.md             # 6-step closed-loop station walkthrough script
└── SYSTEM_MANUAL.md           # Role capability reference & RBAC control guide
```

</details>

---

<a id="ration-scale-catalog--monthly-grant-caps"></a>
<p align="center">
  <img src="./assets/readme/section-03.svg" width="100%" alt="03 · Seed Telemetry — Ration Scale Catalog & Monthly Grant Caps" />
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/metrics-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/metrics-light.svg" />
    <img src="./assets/readme/metrics-dark.svg" width="100%" alt="Charts of 31 seeded ration SKUs across 7 categories and INR 7.80L monthly budgets across Falcon, Eagle, and Staff messes" />
  </picture>
</p>

<br />

<p align="center">
  <img src="./assets/readme/tech-stack.svg" width="100%" alt="Verified application stack featuring React 18, TypeScript, Vite 5, Tailwind CSS, Framer Motion, MSW v2, React Router, React Query, React Hook Form, Zod, Vitest, and Lucide Icons" />
</p>

---

<a id="zero-override-balance-math--test-gate"></a>
<p align="center">
  <img src="./assets/readme/section-04.svg" width="100%" alt="04 · Invariant & Verification — Zero-Override Balance Math & Test Gate" />
</p>

Stock figures across HIMRASAD cannot be edited by overwriting a raw count column. Balances are derived in [`StorageEngine`](./src/mocks/storage.ts#L131-L230) directly from the immutable transaction stream:

```text
Central Store Balance(item) = Σ Receipts(destination = "central_store") − Σ Outflows(source = "central_store")
Mess Pantry Balance(m, item) = Σ Issues(destination = "mess", mess_id = m) − Σ MealDraws(mess_id = m, item)
```

<p align="center">
  <img src="./assets/readme/ledger-math.png" width="94%" alt="TypeScript implementation of StorageEngine.getCentralStock deriving quantity_on_hand, days_of_stock_left, threshold alerts, and 72-hour shelf-life expiry warnings" />
</p>

### Client Security & Integrity Controls ([`src/utils/security.ts`](./src/utils/security.ts))

- **Input & Payload Hygiene:** `sanitizeInput` strips angle brackets and inline JS vectors before persistence; `sanitizePayload` walks request bodies recursively.
- **Brute-Force Sentinel & Idle Timeout:** `SecurityRateLimiter` locks after **5 failed attempts** for **60 seconds**, while [`AuthContext`](./src/context/AuthContext.tsx) triggers auto-logout after **15 minutes** of inactivity alongside an **8-hour** demo token expiry.
- **Boundary Validation & Masking:** `isStrictPositiveNumber`, `isNonNegativeInteger`, `maskSensitive`, and append-only security logs (`himrasad_security_audit_logs`).

### Automated Vitest & Production Build Gate

<p align="center">
  <img src="./assets/readme/smoke-demo.gif" width="94%" alt="Terminal recording running npm test (7 files, 38 passed) and npm run build (TypeScript + Vite production bundle)" />
</p>

---

<a id="run-locally-switch-roles--explore-demo"></a>
<p align="center">
  <img src="./assets/readme/section-05.svg" width="100%" alt="05 · Quick Start — Run Locally, Switch Roles & Explore Demo" />
</p>

### Local Development

```bash
git clone https://github.com/RiyanRajak25/messmanagment.git
cd messmanagment
npm install
npm run dev
```

Vite launches at **[http://localhost:3000](http://localhost:3000)** (configured in [`vite.config.ts`](./vite.config.ts)) and activates MSW automatically on `/login`. Follow [`DEMO_SCRIPT.md`](./DEMO_SCRIPT.md) to step through the full 6-stage requisition-to-forecast walkthrough using the quick-role buttons on `/login` or the top bar switcher.

### Verification Commands & Environment Flags

| Command / Variable | Purpose | Value / Observed Scope |
| :--- | :--- | :--- |
| `npm run dev` | Start local Vite dev server with MSW mock API enabled | `http://localhost:3000` (`vite.config.ts`) |
| `npm test` | Run Vitest unit & integration suite (`vitest run --pool=forks`) | `7` test files, `38` tests passing |
| `npm run build` | Type-check (`tsc`) and build production bundle (`vite build`) | Outputs static bundle in `dist/` |
| `npm run preview` | Serve compiled `dist/` bundle locally | Vite preview server |
| `VITE_USE_MOCK_API` | Toggle browser MSW worker on/off (`src/config/runtime.ts`) | Default `true` in `DEV`, `false` in production build |
| `VITE_API_BASE_URL` | Override API base path consumed by `src/api/client.ts` | Default `"/api"` |

---

### Companion Documentation & Design Standards

- **[`BRAND_README.md`](./BRAND_README.md)** — Himalayan Olive/Gold/Snow token matrix, WCAG AAA contrast rules, and brand asset replacement guide
- **[`DESIGN.md`](./DESIGN.md)** — UI component layout conventions, typography scale, and status badges
- **[`DEMO_SCRIPT.md`](./DEMO_SCRIPT.md)** — Guided 5-minute operational walkthrough across all 5 user roles
- **[`SYSTEM_MANUAL.md`](./SYSTEM_MANUAL.md)** — Full RBAC permission matrix and operational security reference
- **[`CREDITS.md`](./CREDITS.md)** — Photography and icon attribution
