# GreenShield – QA Automation Engineer III – Technical Interview
## Cypress Test Suite — SauceDemo

---

## Project structure

```
├── cypress/
│   ├── e2e/
│   │   ├── tc1_add_products_and_complete_order.cy.js
│   │   │── tc2_product_sort.cy.js
│   │   │── tc3_login_edge_cases.cy.js
│   ├── fixtures/
│   │   ├── products.json          # Product catalog metadata
│   │   └── users.json             # Login credentials and checkout info
│   ├── pages/                     # Page-Object Model layer
│   │   ├── LoginPage.js
│   │   ├── InventoryPage.js       # Product listing + sort
│   │   ├── ProductDetailPage.js
│   │   ├── CartPage.js
│   │   └── CheckoutPage.js
│   └── support/
│       ├── commands.js            # cy.loginBySession() custom command
│       └── e2e.js
├── cypress.config.js
└── package.json
```

---

## Setup

```bash
npm install
```

---

## Running tests

| Command | What it does |
|---|---|
| `npm run test:tc1` | Run Test Case 1 only |
| `npm run test:tc2` | Run Test Case 2 only |
| `npm run test:tc3` | Run Test Case 3 only |
| `npm run test:all` | Run both specs headlessly |
| `npm run cy:open`  | Open Cypress Test Runner (interactive) |

---

## Design decisions

### Selector strategy
All selectors use `data-test` attributes wherever the application provides them.
These attributes are the most stable option because they survive CSS/layout
refactors and are explicitly maintained by the dev team for automation.
Class-based selectors are used only where no `data-test` hook exists (e.g.,
`.shopping_cart_link`).

### Page Object Model
Each page of the application is represented by a dedicated class in
`cypress/pages/`. Each class:
- owns its own `SELECTORS` constant map — a single place to update if an
  attribute changes.
- exposes action methods (e.g. `addToCartBySlug`, `proceedToCheckout`) and
  assertion helpers (`assertCartItemCount`, `assertProductInCart`).
- is exported as a singleton instance — no `new` in test files.

This keeps test files readable (they describe *what* happens) and isolates
DOM details to page objects (which describe *how* to interact).

### Programmatic login via `cy.session()`
The custom `cy.loginBySession()` command wraps `cy.session()` with
`cacheAcrossSpecs: true`, which caches the authenticated state across
all specs in a run. Session setup uses direct cookie injection instead
of UI-based login due to intermittent SPA routing issues in Saucedemo,
where cy.visit() and UI login flows occasionally fail to trigger the
load event, leading to flaky test execution. UI-based login is still
validated separately in TC3 to ensure authentication coverage.

### TC1 — single combined test for steps 3–7
Steps 3–7 represent a single user journey with shared mutable state (cart
contents). Splitting them into independent tests would require re-adding
items in every `beforeEach`, which adds noise and slows the suite. The
combined test makes the user journey explicit. The trade-off (slightly larger
test) is acceptable and was a deliberate choice.

### TC2 — catalog-driven assertions
Expected sort orders are computed in-test from a `CATALOG` constant rather
than hard-coded arrays. This means a future product addition would cause the
test to fail (surfacing a real regression) rather than silently pass against
a stale snapshot. The catalog values were sourced from the live site.

### TC3 — login edge cases
TC3 validates the login form in isolation, covering invalid credentials,
empty field validation, and long input handling. Each test runs against
a clean state via `cy.clearCookies()`, `cy.clearLocalStorage()`, and
`cy.clearAllSessionStorage()`.

Between tests, `window.location.replace('/')` is used instead of
`cy.visit('/')` to avoid intermittent SPA load event timeouts that occur
after failed login attempts. An initial `cy.visit()` is performed once
in `before()` to load the SPA shell, after which in-page navigation is
sufficient for test isolation.
