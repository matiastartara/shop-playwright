# 🛒 shop-playwright

End-to-end and API test automation with [Playwright](https://playwright.dev/) + TypeScript for the [Practice Software Testing](https://practicesoftwaretesting.com/) demo shop.

## ✨ What's tested

- 🔐 **Login**: successful login (customer and admin), form validation, invalid credentials, logout, protected routes and account lockout after 3 failed attempts.
- 🔎 **Search**: results matching the search term, searches with no results and resetting the search.
- 🔌 **API**: user registration, login, `/users/me` and logout; product listing and search.
- 🎭 **Mocked API**: UI tests with intercepted API responses, independent of the site's live data.

## 🧰 Requirements

- 🟢 [Node.js](https://nodejs.org/) 20 or later (LTS recommended).
- 📦 npm (ships with Node.js).
- 🐙 [Git](https://git-scm.com/).

## 📥 Get the project

```bash
git clone https://github.com/matiastartara/shop-playwright.git
cd shop-playwright
```

## ⚙️ Installation

```bash
npm ci                                       # install dependencies
npx playwright install --with-deps chromium  # download the browser
```

## 🚀 Running the tests

| Command | What it does |
| --- | --- |
| `npm test` | ▶️ Runs all tests headless |
| `npm run test:headed` | 👀 Runs the tests with the browser visible |
| `npm run test:ui` | 🧪 Opens Playwright's UI mode to watch and debug tests step by step |
| `npm run typecheck` | ✅ Checks TypeScript types |

### 🎯 Running a subset

```bash
npx playwright test tests/search.spec.ts       # a single file
npx playwright test -g "logs in successfully"  # tests whose name matches
npx playwright test --debug                    # with the inspector, step by step
```

### 🌍 Environment variables (optional)

| Variable | Default |
| --- | --- |
| `BASE_URL` | `https://practicesoftwaretesting.com/` |
| `API_URL` | `https://api.practicesoftwaretesting.com` |

```bash
BASE_URL=https://my-env.example.com API_URL=https://api.my-env.example.com npm test
```

## 📊 Viewing the report

Every run generates an HTML report in `playwright-report/`. To open it:

```bash
npm run report
```

- 📸 When a test fails, the report includes a **screenshot** and a **video** of the failure.
- 🕵️ On CI, when a failed test is retried, a **trace** is also recorded. Open it from the report to step through the DOM, network requests and console. To record one locally: `npx playwright test --trace on`.

## 🗂️ Project structure

```
shop-playwright/
├── 📁 .github/workflows/
│   └── playwright.yml     # CI: typecheck + tests on every push and PR
├── 📁 data/
│   └── users.ts           # demo accounts and throwaway user generator
├── 📁 pages/              # Page Objects
│   ├── BasePage.ts        # base class: page path, goto() and header
│   ├── HomePage.ts        # product list and search
│   ├── LoginPage.ts       # login form
│   ├── AccountPage.ts     # "My account" page
│   └── 📁 components/
│       └── Header.ts      # shared navigation bar
├── 📁 tests/
│   ├── login.spec.ts      # login tests
│   ├── search.spec.ts     # search tests
│   ├── api.spec.ts        # API tests
│   └── mock.spec.ts       # UI tests with a mocked API
├── 📁 utils/
│   └── api.ts             # API helpers: register a user and get a token
├── playwright.config.ts   # Playwright configuration
└── tsconfig.json          # TypeScript + import aliases (@pages, @data, @utils)
```

## 🤖 Continuous integration

GitHub Actions runs the typecheck and the full test suite on every push and pull request to `main` and `develop`. The HTML report is uploaded as an artifact (`playwright-report`) in the **Actions** tab and kept for 14 days. 📦
