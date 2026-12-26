# lnreceipt

Generate a Lightning payment receipt from a BOLT11 or BOLT12 (`lni1…`) invoice and its 32-byte payment preimage. Invoice details and the payment proof are processed locally in the browser. Shared links include both the invoice and preimage, carried in the URL fragment so they are never sent to the server hosting the page.

Invoices may carry a `lightning:` URI prefix, as handed out by many wallets and QR codes.

BOLT12 receipts display the invoice amount, description, creation date, payment hash, and signing public key. The invoice signature is verified using the [BOLT12 specification](https://github.com/lightning/bolts/blob/master/12-offer-encoding.md) before displaying the receipt. Uppercase invoices and `+` continuation separators are supported. Offers (`lno1…`) and invoice requests (`lnr1…`) are not payment invoices; use the resulting `lni1…` invoice. Expired invoices can still be used to verify historical payments.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
npm run test:unit       # single run
npm run test:unit:dev   # watch mode
```

### Run End-to-End Tests with [Playwright](https://playwright.dev/)

```sh
npx playwright install chromium   # first time only
npm run test:e2e                  # headless run (builds and serves the app automatically)
npm run test:e2e:dev              # interactive UI mode
```

### Lint with [ESLint](https://eslint.org/)

```sh
npm run lint
```
