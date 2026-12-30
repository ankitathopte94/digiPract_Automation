# digiPract_Automation
Avsario_Digi_Pract_Automation

## Authenticated tests

Tests that need to sign in can use the `authenticatedPage` fixture exported from
`fixtures/auth.ts`. The fixture signs in before the test runs and gets its
credentials from `DIGIPRACT_USERNAME` and `DIGIPRACT_PASSWORD`, so credentials
do not need to be written in individual test files.

Create `.env/.envdev` using `.env/.envdev.example` as a template, then run the
tests. `DIGIPRACT_BASE_URL` is optional and defaults to the dev application URL.

```env
DIGIPRACT_USERNAME=your-username
DIGIPRACT_PASSWORD=your-password
DIGIPRACT_BASE_URL=https://dev-tasks.digipract.com
```

```powershell
npm test
npm run typecheck
npm run allure:generate
```

Playwright runs Chromium headlessly by default; CI always uses headless mode.
For local headed runs, use `npm run test:headed`.
Screenshots, videos, and traces are retained for failed tests. The Playwright
HTML report is written to `playwright-report/`; the Allure results are written
to `allure-results/` and the generated Allure HTML report is written to
`allure-report/`. Open the generated report locally with `npm run allure:open`.
Each test run starts with fresh Allure results. Both reports show passed, failed,
and skipped tests.

The `.env/.envdev` credentials file is ignored by Git. In GitHub Actions,
configure repository secrets named `DIGIPRACT_USERNAME` and
`DIGIPRACT_PASSWORD`. Optionally configure the `DIGIPRACT_BASE_URL` Actions
variable to select another application environment. Tests that do not need an
authenticated session can continue to use Playwright's standard `page` fixture
by importing `test` from `@playwright/test`.

The `Client Types` sheet in `testdata/client-data.xlsx` provides the supported
client types. The `Clients` sheet provides the name and trade-name template.
The create-client test reads both sheets and generates unique values in memory;
it does not modify the workbook. The first client type is used unless a test
explicitly selects another type from the sheet.
